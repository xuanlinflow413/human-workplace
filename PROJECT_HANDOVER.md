# KindReply 项目接管说明

> 审计时间：2026-07-22 07:33 UTC  
> 审计性质：只读接管盘点；除本文件外未修改项目文件，未运行构建、测试、提交、推送或部署，未写入 D1，未调用真实 AI，未创建测试订单或测试用户。  
> 生产站：<https://kindreply.co/>  
> 生产 API：<https://api.kindreply.co/>

## 1. 执行摘要

KindReply 当前不是单一仓库，而是三层组合：

1. **静态前端**：`xuanlinflow413/human-workplace`，Next.js 16 App Router，静态导出后手工部署到 Cloudflare Pages 项目 `human-workplace`。
2. **产品 API**：`xuanlinflow413/kindreply-api`，Hono + Cloudflare Workers，生产 Worker 名为 `kindreply-api`，自定义域名为 `api.kindreply.co`。
3. **共享认证/计费层**：Worker `bestmcp-billing` + D1 `bestmcp-billing-db`，通过 `BILLING_WORKER` Service Binding 与 `BILLING_DB` 绑定接入。它不是 KindReply 的独占基础设施，任何改动都可能影响同一计费平台上的其他产品。

生产首页、定价页、核心回复工具页、动态 workplace 页面、sitemap 和 API 健康检查在本次只读 HTTP smoke 中均返回 200。`www.kindreply.co` 返回 301 到裸域。

最重要的接管风险：

- **生产前端不是可由 commit 单独重现的干净构建**：最新 Pages production deployment 标记 `commit_dirty: true`；虽然记录的 commit 是 `418e0be`，但部署包含未提交状态。
- **当前前端工作区仍有 4 个已修改文件和 1 个未跟踪脚本**，不能直接 reset、切分支或覆盖部署。
- **AI 与 checkout 路由依赖客户端提供的 user ID/email，而没有在这些请求上验证最终用户 bearer token/session**。CORS 不是服务端鉴权；知道 UUID 的非浏览器调用者理论上可代用户消耗 credits。这是接手后最高优先级的安全问题。
- **生产域名实际挂在 Pages 项目 `human-workplace`，不是旧项目 `kindreply`**。部署错项目会得到可访问的 pages.dev URL，但不会更新正式站。
- **Worker 部署记录与 Git commit 没有机器可验证的关联**：Cloudflare 将来源显示为 `Unknown`，最新 Worker version 的时间也不能可靠映射到当前 backend HEAD。

## 2. Canonical 资产与责任边界

### 2.1 前端

| 项目 | 当前事实 |
|---|---|
| 本地路径 | `/root/human-workplace` |
| Git remote | `https://github.com/xuanlinflow413/human-workplace.git` |
| 当前分支 | `task/t_4878d28a-kindreply-funnel` |
| 当前 HEAD | `418e0bea81a6edeb9ee93e090cc7b71303aa8dbd` |
| `origin/main` | `418e0bea81a6edeb9ee93e090cc7b71303aa8dbd` |
| ahead/behind (`origin/main...HEAD`) | `0 / 0` |
| 本地 `main` | `4e73843ec83b9d18f6ec945338d43595e7d63749`，比 `origin/main` 少 1 个 commit |
| Cloudflare Pages 项目 | `human-workplace` |
| Pages 生产分支标签 | `main`（项目是 ad-hoc/manual source，不是 Git Provider 自动构建） |
| 正式域名 | `kindreply.co`, `www.kindreply.co` |

`task/t_4878d28a-kindreply-funnel`、`origin/main` 与 `origin/task/t_4878d28a-kindreply-funnel` 当前指向同一 commit。不要因为分支名带 `task/` 就误判它比生产源码新；真正的差异在未提交工作区。

### 2.2 后端

| 项目 | 当前事实 |
|---|---|
| 本地路径 | `/root/kindreply-api` |
| Git remote | `https://github.com/xuanlinflow413/kindreply-api.git` |
| 分支 | `main` |
| HEAD / `origin/main` | `23af57a700f3f4636f9adbb562d61462fa8f5818` |
| 状态 | clean，ahead/behind `0 / 0` |
| Cloudflare Worker | `kindreply-api` |
| 自定义域名 | `api.kindreply.co` |
| 最新已部署 Worker version | `1c57ceae-fdbe-40bd-b5b7-c5dcfa65157b` |
| 最新 Worker version 时间 | `2026-07-11T03:36:39.548Z` |

Backend HEAD 含两个 commit：

- `45e25e1` — `Add KindReply case workbench API`
- `23af57a` — `test: cover case workbench credit failure paths`

测试 commit 只增加测试，不需要单独生产部署；但 Cloudflare Worker version 的 Source 为 `Unknown`，所以不能仅凭时间/commit 假设线上代码与某个 Git commit 完全一致。

### 2.3 共享认证/计费基础设施

| 资源 | 当前事实 |
|---|---|
| Service Binding | `BILLING_WORKER` → `bestmcp-billing` |
| D1 binding | `BILLING_DB` |
| D1 database | `bestmcp-billing-db` |
| D1 ID | `3d8b896a-742f-4760-974b-2a15a706236e` |
| D1 区域 | `WNAM` |
| D1 当前规模 | 18 tables，700416 bytes |
| 过去 24h（审计时） | 3 read queries、0 write queries、12 rows read、0 rows written |

生产绑定以 Worker version `1c57ceae-fdbe-40bd-b5b7-c5dcfa65157b` 中 `BILLING_DB` 的 binding ID 为准；不能仅按同名 D1 资源选择数据库。D1 指标只代表审计瞬间，不应作为长期容量或活跃度结论。严禁把 `bestmcp-billing-db` 当 KindReply 独占数据库重建或迁移。

## 3. Git、dirty tree 与 worktree 状态

### 3.1 当前未提交变更

审计时 `git status --short --branch`：

- `M components/CoverLetterTool.tsx`
- `M components/SalaryNegotiationTool.tsx`
- `M components/WorkplaceSeoPage.tsx`
- `M package.json`
- `?? scripts/check-mobile-workbench.mjs`

已跟踪 diff 为 4 insertions / 3 deletions：

- `CoverLetterTool.tsx`：React callback 依赖从 `user?.id` 改为 `user`。
- `SalaryNegotiationTool.tsx`：同类 callback 依赖修正。
- `WorkplaceSeoPage.tsx`：hero section 增加 `data-testid="workplace-seo-hero"`。
- `package.json`：增加 `check:mobile-workbench` script。
- 未跟踪 `scripts/check-mobile-workbench.mjs`：静态服务 + headless Chrome/CDP，在 390px viewport 检查 3 个 workbench 页面、CTA 边界、横向溢出和核心控件。

`git diff --check` 在本次审计中无输出。上述变更不是本次接管任务创建的，也没有被本次任务提交或删除。

### 3.2 现有 worktree

- `/root/human-workplace`：当前活动 worktree，HEAD `418e0be`。
- `/root/worktrees/kindreply-support-a11y-20260718`：分支 `codex/kindreply-support-a11y-20260718`，同样在 `418e0be`。
- `/tmp/human-workplace-analytics-deploy`：detached `4f52afa`，prunable，gitdir 已不存在。
- `/tmp/human-workplace-seo-deploy`：detached `206917c`，prunable，gitdir 已不存在。

两个 `/tmp` 记录是 stale worktree metadata。可在确认没有需要恢复的临时源后清理，但不要在接管第一步就执行 `git worktree prune`。

## 4. 前端架构

### 4.1 技术栈

- Next.js `16.2.6`
- React / React DOM `19.2.4`
- TypeScript `^5`
- Tailwind CSS `^4`
- Lucide React
- `next-plausible` 已安装；实际脚本由自定义 `PlausibleProvider` 注入
- Node `v22.22.2`、npm `10.9.7`（审计主机）

`next.config.ts` 的关键约束：

- `output: "export"`
- `images.unoptimized: true`
- `trailingSlash: true`

因此前端没有可在生产执行的 Next server/API runtime；`app/robots.txt/route.ts` 与 `app/sitemap.ts` 都在构建期静态化。浏览器直接跨域调用 `https://api.kindreply.co`。

### 4.2 路由规模与内容来源

源码中共有：

- 66 个 `app/**/page.tsx`
- 1 个 `app/**/route.ts`：`/robots.txt`
- `app/sitemap.ts`：静态 sitemap 生成器
- `data/replies.ts`：23 条动态 workplace reply 数据，5 个分类
- `data/supportReplyPages.ts`：19 个支持/回复 SEO page 配置
- `data/emailWriterPages.ts`：11 个 email writer page 配置
- `data/demoLetters.ts`：cover-letter 示例数据

主要路由组：

- 核心：`/`, `/pricing/`, `/about/`, `/privacy/`, `/terms/`, `/type-and-release/`
- AI 回复工具：`/tools/email-reply-generator/`, `/tools/customer-service-reply-generator/`
- Case Workbench 场景：`/refund-response-generator/`, `/reply-to-negative-review/`, `/customer-complaint-reply/`
- 困难消息/模板：`/reply-to-rude-email/`, `/templates/*`, `/salary-negotiation-reply/`, `/resignation-reply/`, `/manager-feedback-reply/`, `/difficult-coworker-reply/`
- Email writer SEO：`/ai-email-writer/`, `/professional-email-generator/`, `/cold-email-writer/`, `/follow-up-email-writer/`, `/job-application-email-writer/`, `/polite-email-rewriter/`, `/resignation-email-writer/`, `/burnout-email-reply/`, `/difficult-conversation-email/`, `/polite-professional-email-replies/`, `/workplace-email-templates/` 等
- Persona/行业页：`/for-customer-support/`, `/for-hr-teams/`, `/for-founder-comms/`, `/for-freelancers/`, `/for-small-business/`, `/agentic-commerce-customer-service/`
- Workplace 内容库：`/workplace/`, `/workplace/categories/`, `/workplace/[slug]/`
- 旧/扩展职业工具：cover letter、salary negotiation、job search、resume、resignation 等页面；还存在 `/ai-prd-generator/`

项目品牌已偏向 “difficult-message reply generator”，但仓库仍保留 cover letter、salary、job-search、AI PRD 等较早范围。新增功能前应先决定产品边界，避免继续扩大混合定位。

### 4.3 核心前端组件

- `components/Header.tsx`：导航、Google 登录入口、用户/Pro/credits 状态、购买入口。
- `components/SupportReplyTool.tsx`：普通 reply 生成器；调用 `POST /support-reply`，成功后刷新 credits，记录生成/复制事件。
- `components/CaseWorkbench.tsx`：投诉、退款、差评分析；调用 `POST /case-workbench`，显示 risk、recommended action、private reply、public reply，并支持 1-credit revision。
- `components/PricingClient.tsx`：Reply Pack 与 Pro checkout。
- `components/BuyCreditsModal.tsx`：工具内部购买入口。
- `components/WorkplaceSeoPage.tsx`：支持 SEO landing + tool slot；部分场景切换到 Case Workbench。
- `lib/AuthContext.tsx`：浏览器端 auth/subscription/credits 状态与支付后轮询。
- `lib/checkout.ts`：checkout API 客户端。
- `lib/analytics.ts`, `lib/replyFunnel.ts`：Plausible 事件与 privacy allowlist。

## 5. API、AI 与数据流

### 5.1 Worker 路由

`kindreply-api` 当前定义：

- `GET /`：健康检查
- `GET /api/auth/google`：代理到 Billing Worker
- `GET /api/auth/google/callback`：代理到 Billing Worker
- `GET /api/auth/session`：代理到 Billing Worker
- `POST /api/auth/exchange`：消费一次性 `handoff_*` token
- `GET /api/credits`：代理 credits 查询
- `POST /api/credits/consume`：代理 credits 扣减
- `GET /credits`：legacy credits 路径
- `GET /api/billing/plans`
- `POST /api/billing/checkout`
- `POST /api/billing/portal`
- `POST /checkout`：前端目前使用的 legacy checkout 路径
- `POST /create-portal-session`：legacy portal 路径
- `POST /cover-letter`
- `POST /salary-negotiation`
- `POST /support-reply`
- `POST /case-workbench`

### 5.2 AI 与 credit 生命周期

AI 路由的共同路径：

1. 校验输入。
2. 通过 `resolveUserId` 接受 UUID，或到共享 `BILLING_DB.users` 按 email 查 UUID。
3. 通过 `BILLING_WORKER` 调用 `/api/credits/consume`，每次成本 `1` credit。
4. 调用 OpenRouter，并按模型列表 fallback。
5. 生成失败时按 `reference_id` 调 `/api/credits/refund`。
6. 成功时返回内容、`model_used`、`credits_used` 与 balance。

模型列表：

- Cover letter：`google/gemini-2.5-flash` → `openai/gpt-4o-mini` → `anthropic/claude-3.5-haiku`
- Salary/support/case：`openai/gpt-4o-mini` → `google/gemini-2.5-flash` → `anthropic/claude-3.5-haiku`

Case Workbench 额外约束：

- 输出必须是固定 JSON shape。
- `risk.level` 为 `low | medium | high`。
- legal threat、chargeback、fraud、safety、harassment、self-harm、weapon 等关键词在代码层强制升级为 `high` 且 `escalateToHuman: true`。
- 模型失败或结构化解析失败后退款。
- private/public reply 都只是草稿，源码 prompt 要求人审后发送。

### 5.3 认证流程

1. 前端跳转 `GET https://api.kindreply.co/api/auth/google?returnUrl=...`。
2. KindReply Worker 代理到 `bestmcp-billing` Google OAuth。
3. 回跳到前端时 URL 带一次性 `auth_token=handoff_*`。
4. `AuthContext` 删除 URL token，再调用 `POST /api/auth/exchange`。
5. 返回的 user 和 token 写入 localStorage。
6. 前端尝试用 bearer token 查询 `/api/auth/session`，用 user ID 查询 credits；但 `proxyToBilling` 会把下游 `Authorization` 替换成内部 `BILLING_API_KEY`，而该 fetch 也没有显式 `credentials: "include"`，因此 user session/subscription 的真实归属校验需要单独修复和验证。

localStorage key：

- `kindreply_user`
- `kindreply_token`
- `kindreply_subscription`
- `kindreply_credits`
- `kindreply_refresh_credits`
- `kindreply_checkout_success_tracked_*`（sessionStorage）
- `kindreply_emails`（仅本机 email capture）

注意：实际 AI 生成请求只发送 body 中的 `userId`，没有发送 `Authorization`；checkout 主要发送 `X-User-ID`。同时 auth/session proxy 不保留客户端 bearer token。这使登录 token 没有真正保护这些计费操作，也使 subscription session 的行为缺少可靠的端到端证据。

### 5.4 定价与 entitlement

源码中的两个 plan：

| Plan ID | 展示名 | 价格 | 展示 entitlement |
|---|---|---:|---|
| `plan_kindreply_jobpack` | Reply Pack | `$4.99` one-time | 10 credits |
| `plan_kindreply_pro` | KindReply Pro | `$9.99/month` | 300 credits/month |

前端 checkout 成功后根据 `?checkout=success&plan=...` 记录 analytics；credits 最终一致性依赖 Billing webhook 和 0/2/5/10/15/20 秒轮询。前端的 “checkout success” 不等于 entitlement 已在 D1 落账。

`EmailCapture` 不连接后端：它只把 email 存入当前浏览器 `kindreply_emails`，但 UI 仍显示 “You are on the list. Check your inbox soon.”。这既不是实际订阅，也不支持跨设备或邮件发送。

## 6. Analytics 与 SEO

### 6.1 Plausible

前端加载：

- `data-domain="kindreply.co"`
- `https://plausible.io/js/script.outbound-links.js`

事件：

- `CTA Click`
- `Login Start`
- `Checkout Start`
- `Checkout Success`
- `Entitlement Activated`
- `Generate Click`
- `Regenerate Click`
- `Generate Success`
- `Copy Success`

`Generate Success` / `Copy Success` 使用闭合 enum allowlist，只发 route、tool、scenario、channel、tone、language、risk、result、output_type 等有限属性，不发送用户 message、policy、order amount 或自由文本。源码有 7 个 Node test 覆盖 allowlist、unknown enum、去重与 clipboard fallback；本次只读审计没有复跑测试。

### 6.2 SEO

- Root metadata、Open Graph、Twitter、JSON-LD（WebSite/Breadcrumb/FAQ）在 `app/layout.tsx`。
- 各 landing page 大多有 page-level canonical 和 metadata。
- `app/sitemap.ts` 组合显式静态路由与 23 个 `/workplace/[slug]/` 动态路由。
- `/robots.txt` 与 `/sitemap.xml` 生产均为 200。
- 生产 `robots.txt` 被 Cloudflare Managed Content Signals 前置扩展，包含 `search=yes, ai-train=no, use=reference` 以及多个 AI crawler 的 disallow；它不等于仓库中 15 行 route 的原始输出。
- DNS 根域 Google verification TXT 与 `app/layout.tsx` 中的 Google verification token 不是同一个值；两者可能分别来自不同验证流程，但接手时应在 Search Console 核对并清理过期配置。

### 6.3 响应头

`public/_headers` 为 Pages 配置：

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- Permissions Policy 禁用 camera/microphone/geolocation
- CSP 允许 `api.kindreply.co`、Plausible 与 Cloudflare Insights
- 静态 `_next` 资源 1 年 immutable

当前 CSP 仍含 `'unsafe-inline'` 与 `'unsafe-eval'`。鉴于 auth token 存 localStorage，任何 XSS 的影响面较高。

## 7. Cloudflare 实况

### 7.1 Account 与 DNS

- Account ID：`ad5e835e43eba8b930880bb779562157`
- Zone：`kindreply.co`，active
- `kindreply.co` CNAME → `human-workplace.pages.dev`，proxied
- `www.kindreply.co` CNAME → `human-workplace.pages.dev`，proxied
- `api.kindreply.co` 是 `kindreply-api` Worker 的 production custom domain

### 7.2 Pages

正式站的真实 Pages 项目：`human-workplace`。

- Subdomain：`human-workplace.pages.dev`
- Domains：`human-workplace.pages.dev`, `kindreply.co`, `www.kindreply.co`
- Git Provider：无；source 为 manual/ad-hoc
- 最新 production deployment：`5d6b3ef2-da11-45be-8830-6215cc665f5f`
- URL：`https://5d6b3ef2.human-workplace.pages.dev`
- Created：`2026-07-18T17:41:19.669823Z`
- Status：success
- 记录 branch：`main`
- 记录 commit：`418e0bea81a6edeb9ee93e090cc7b71303aa8dbd`
- `commit_dirty: true`
- aliases：`https://kindreply.co`, `https://www.kindreply.co`

另有一个旧 Pages 项目 `kindreply`，只有 `kindreply.pages.dev`，没有正式域名。它的最新列表项仍是旧 source `ad1600b`，不应作为正式站部署目标。

Pages production bindings：

- env name：`OPENROUTER_API_KEY`
- 无 D1/KV/R2/Service Binding
- preview 无 bindings

当前前端是纯静态导出，源码没有读取 `OPENROUTER_API_KEY`。该 Pages 环境变量属于可疑遗留配置；确认没有旧构建流程依赖后，应由 Owner 在 Cloudflare 中移除，而不是复制到新环境。

### 7.3 Worker

生产 Worker settings：

- compatibility date：`2025-06-01`
- flag：`nodejs_compat`
- plain vars：`API_URL`, `APP_URL`, `FRONTEND_URL`, `GOOGLE_OAUTH_REDIRECT_URI`
- secrets：`BILLING_API_KEY`, `OPENROUTER_API_KEY`
- D1：`BILLING_DB`
- Service Binding：`BILLING_WORKER` → `bestmcp-billing`

`Env` TypeScript interface 还声明 `BILLING_WORKER_URL`、`CORS_ORIGIN`，但当前 production settings 没有对应 binding，且观察到的代码路径没有依赖它们；这是配置漂移，不要在没有用途说明时补值。

CORS allowlist：

- `https://kindreply.co`
- `http://localhost:3000`
- `http://localhost:3001`
- 任意以 `.kindreply.pages.dev` 结尾的 origin

生产对 `https://kindreply.co` 的 `/case-workbench` OPTIONS 返回 204，并带预期 CORS headers。

### 7.4 只读 HTTP smoke

以下 URL 在审计时返回 200：

- `/`
- `/pricing/`
- `/tools/email-reply-generator/`
- `/tools/customer-service-reply-generator/`
- `/refund-response-generator/`
- `/reply-to-negative-review/`
- `/customer-complaint-reply/`
- `/workplace/how-to-resign-gracefully/`
- `/sitemap.xml`
- `https://api.kindreply.co/` → `{"ok":true,"service":"kindreply-api"}`

`https://www.kindreply.co/` 返回 301 到 `https://kindreply.co/`。

本次没有 POST 到生产业务路由，没有测试真实登录、checkout、credit consume/refund 或 AI generation。

## 8. Kanban 历史核对

返修于 `2026-07-22 07:44 UTC` 逐卡调用 `kanban_show` 复核 active board `default`。以下 7 张卡均以 live state、summary、comments、parents/children 为准，而不是按标题或旧文档推断。7 张卡的 `tenant` 均为 `null`；live read 没有返回可验证的 `project_id`，因此 project 归属统一标为“待确认”。7 张卡的 `parents` 与 `children` 数组均为空：它们在业务叙事上存在前后续/升级关系，但 active board 没有正式依赖边。

| Task | Live 状态 | Tenant / Project ID | 角色、summary/comments 与依赖结论 |
|---|---|---|---|
| `t_5e2234a3` | `done` | `null` / 待确认 | 标题“修复并发布 KindReply 工作台页移动端 CTA 裁切”。dev 评论记录 frontend 样式修复、lint/typecheck/build、Pages deployment `4478e362...`，以及三个生产路由在 390px 下无溢出；最终总控 summary 接受该修复。它不是 support funnel 卡；无 parent/child。 |
| `t_4878d28a` | `done` | `null` / 待确认 | 标题“KindReply：补齐生成/复制成功漏斗并完成生产验收”。metadata 记录 6 个 changed files、`npm run test:reply-funnel` 7/7、typecheck、lint、build 93 页及 390px 检查；commit `418e0bea...`，Pages deployment `af88d9fb...`，已部署；无 parent/child。 |
| `t_53f7e894` | `done` | `null` / 待确认 | 标题“KindReply：fast-forward 同步漏斗 commit 到 main 并回读生产”。以普通非 force fast-forward 将 `418e0bea...` 同步到 GitHub `main`；未重新部署，canonical/immutable 工具路由回读为 200；无 parent/child，因此只可称业务后续，不能称正式子卡。 |
| `t_9c235b44` | `done` | `null` / 待确认 | 标题“[阻塞升级] 补齐 KindReply 工作台 credit 失败路径测试”。它是原卡 `t_f2dd01bf` 的 review-required 升级卡；summary 记录新增 backend `src/case-workbench.test.ts`、9 tests 和 typecheck 历史通过，当时请求 review。它不是移动端视觉卡；无 parent/child。 |
| `t_d31c0867` | `done` | `null` / 待确认 | 标题“[阻塞升级] 补齐 KindReply 工作台页移动端视觉回归检查”。原卡 `t_752851b5` 因两次 PID 消失、当时没有交付而升级；summary 记录 worker crash 与 dirty paths，并不表示当时已经自动恢复或完成视觉验收；无 parent/child。 |
| `t_f63cacdd` | `done` | `null` / 待确认 | 同一原卡 `t_752851b5` 的后续升级；AUTO_RECOVERY 后再次发生协议违规。升级 summary 在该历史时点记录原卡仍 blocked、没有 390px 可验收输出；这不等于最终现状。无 parent/child。 |
| `t_a2bf29cf` | `done` | `null` / 待确认 | 标题“KindReply：准备10–20个电商卖家访谈目标与访谈包”。content 交付 12 个候选、24 个来源、首批 10 个、4 套邀请和 5 个问题，`no_outreach=true`；无 parent/child。 |

补充引用（不属于上述 7 张代表卡）：

| Task | Active board 结果 | 仅作补充引用的原因 |
|---|---|---|
| `t_f2dd01bf` | `done` | Case Workbench 离线 credit 失败路径测试卡；两条评论记录 dev 交付与总控 review，9 项测试及 `tsc --noEmit` 历史通过，commit `23af57a` 已推 backend `main`，未部署测试-only commit。无 parent/child。 |
| `t_752851b5` | `done` | 早期多次 crash/协议违规后被标记 `superseded-by-followup`；live child 为 `t_419b1d87`。其升级卡只记录各自历史时点，不代表最终闭环状态。 |
| `t_419b1d87` | `done` | parent=`t_752851b5`。最终 `npm run check:mobile-workbench` 历史 exit 0；三个路由在 390px 下均为 `scrollWidth=clientWidth=390`，CTA bounds `[16,374]`，Workbench 控件存在；没有部署、登录、AI 或 credit 副作用。 |
| `t_01926703` | `not found` | active board `default` 查无此卡；旧文档的 `ready`、父卡及部署叙述均不可保留为 live fact。 |
| `t_024576e1` | `not found` | active board `default` 查无此卡；只能保留为外部/旧 board 引用，归属待确认。 |
| `t_b7fdff45` | `not found` | active board `default` 查无此卡；只能保留为外部/旧 board 引用，归属待确认。 |

当前接管卡 `t_fbe1ab33` 已由 live read 复核为 `done`、`tenant=kindreply`，未返回可验证的 `project_id`；summary 指向本文件并声明只读审计完成。它是本次交接文档的直接来源卡，不应混入上述 `tenant=null` 的历史卡范围。长期维护时只在明确指定的 KindReply tenant/board 范围内创建新卡；任何 not-found ID 必须回到原 board/归档查证，禁止猜测重建或为了“修状态”重复部署。

## 9. 配置名称清单（仅名称，不含值）

返修重新按“前端源码可选名、Pages、Worker plain vars、Worker secrets、bindings、interface-only”六类计数：分类出现 12 次，跨分类去重后为 **11 个唯一名称**。重复项只有 `OPENROUTER_API_KEY`（同时出现在 Pages production 与 Worker secrets）。以下只记录名称，不记录、读取或推断任何值。

### 9.1 前端源码与未跟踪检查脚本（1）

- 没有生产 `process.env.*` 依赖。
- 未跟踪 mobile check 脚本支持可选 `CHROME_PATH`。
- API base 均硬编码为 `https://api.kindreply.co`。

### 9.2 Pages production（1）

- `OPENROUTER_API_KEY`（疑似遗留；静态前端源码未使用）

### 9.3 `kindreply-api` Worker

Plain vars（4）：

- `APP_URL`
- `FRONTEND_URL`
- `API_URL`
- `GOOGLE_OAUTH_REDIRECT_URI`

Secrets（2）：

- `BILLING_API_KEY`
- `OPENROUTER_API_KEY`

Bindings（2）：

- `BILLING_WORKER`
- `BILLING_DB`

Interface-only / 当前生产未绑定（2）：

- `BILLING_WORKER_URL`
- `CORS_ORIGIN`

去重后的 11 个唯一名称为：`CHROME_PATH`、`OPENROUTER_API_KEY`、`APP_URL`、`FRONTEND_URL`、`API_URL`、`GOOGLE_OAUTH_REDIRECT_URI`、`BILLING_API_KEY`、`BILLING_WORKER`、`BILLING_DB`、`BILLING_WORKER_URL`、`CORS_ORIGIN`。

不得把 secret 值写入本文件、Git、Kanban 评论、命令历史或聊天。

## 10. 测试与运维命令

### 10.1 前端已有 scripts

- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm run start`
- `npm run test:reply-funnel`
- `npm run check:mobile-workbench`（来自当前未提交变更；它会先 build）

标准恢复验证顺序建议：

1. `npm ci`
2. `npm run lint`
3. `npm run test:reply-funnel`
4. `npm run build`
5. 仅在确认保留未提交 mobile 脚本后运行 `npm run check:mobile-workbench`
6. 对静态 `out/` 做本地 smoke，再申请 Owner Review

本次接管审计按任务限制没有执行上述构建/测试。

### 10.2 后端

已知项目 scripts：

- `npm run dev` → `wrangler dev`
- `npm run deploy` → `wrangler deploy`

历史验收命令：

- `npx --yes tsx --test src/case-workbench.test.ts`（9 tests）
- `npx tsc --noEmit`

接手后应在 staging/mock 环境复跑，不要把“历史通过”视为当前环境实时通过。

## 11. 风险登记

### P0 — 立即保护

1. **用户级鉴权缺口**：AI 路由接受 body `userId`，checkout/credits 接受 `X-User-ID`，`resolveUserId` 对格式正确 UUID 直接信任；请求没有验证该 ID 与 bearer token/session 的归属。`proxyToBilling` 还会用内部 service secret 替换客户端 bearer token。CORS 不能阻止 curl/server-to-server 滥用。应先让 Worker 验证 token/session，再允许 consume/checkout/credits 查询。
2. **生产前端 dirty deployment**：最新 production deployment `commit_dirty: true`，不能从 `418e0be` 单独重建。任何 clean checkout 直接部署都可能回退线上未提交内容。
3. **共享 billing blast radius**：`bestmcp-billing` / `bestmcp-billing-db` 非 KindReply 独占。禁止无备份、无 schema review、无 Owner approval 的 D1 migration、delete 或重新绑定。

### P1 — 高优先级

1. Worker production version Source 为 `Unknown`，缺少 Git SHA/tag 可追溯性。
2. 正式 Pages 项目名与仓库/旧项目名不一致，存在误部署到 `kindreply` 的操作风险。
3. Pages 上仍保存静态前端不使用的 `OPENROUTER_API_KEY` 配置名，应审查并最小化。
4. auth token/user profile/credits 存 localStorage；结合 CSP 的 `unsafe-inline`/`unsafe-eval`，XSS 后果严重。
5. Email capture 只写 localStorage，却宣称已进入邮件列表并会收到邮件，属于产品行为与文案不一致。
6. 当前 frontend dirty tree 的归属和是否已包含在线上 dirty deployment 中无法仅由 Git/Pages metadata 证明。

### P2 — 中优先级

1. 本地 `main` 落后于 `origin/main`，多个 stale worktree 记录未清理。
2. API base 在多个客户端文件重复硬编码，环境切换困难。
3. `BILLING_WORKER_URL`、`CORS_ORIGIN` 在类型中存在但生产未绑定，配置文档漂移。
4. Google verification 的 DNS 与 layout 值不一致，需要 Search Console owner 核对。
5. 生产 robots 同时受源码和 Cloudflare Managed Content Signals 控制；只改仓库不能完整决定最终内容。
6. 仓库混合 reply、career、cover-letter、AI PRD 等多条产品线，SEO 与产品定位可能继续稀释。
7. 当前关键 failure-path 测试集中在 Case Workbench；共享 billing webhook、checkout 最终一致性和用户鉴权缺少同仓端到端证据。

## 12. 安全接手步骤

### 阶段 A：先保护现状

1. 不 reset `/root/human-workplace`。
2. 保存 `git status`、`git diff`、当前 branch/HEAD、worktree 列表与 Pages deployment ID。
3. 从 `origin/main@418e0be` 创建只读保护分支/标签；未提交变更另行 review 后再决定是否提交到独立分支。
4. 记录最新 Pages deployment `5d6b3ef2...` 和 Worker version `1c57ceae...` 作为回滚锚点。
5. 确认正式部署目标始终是 Pages `human-workplace`，Worker `kindreply-api`。

### 阶段 B：恢复可重现性

1. Review 当前 4 个 modified + 1 个 untracked 文件，确认 owner 与用途。
2. 在独立 worktree 做 clean build，对比生产关键页面和资产。
3. 将部署命令固定带 Git SHA、dirty=false 检查和输出目录校验。
4. Worker 部署前把 Git SHA 写入 deployment message/tag 或健康检查版本字段。
5. 清理旧 Pages `kindreply` 项目前，先确认没有仍被引用的 preview URL；清理需要 Owner approval。

### 阶段 C：先修鉴权，再扩功能

1. 在 `kindreply-api` 加统一 user-auth middleware。
2. 从已验证 token/session 推导 user ID，不再信任 body/header 中的裸 ID。
3. 对 `/credits`、`/checkout`、AI generate、refund/consume 全部实施同一身份模型。
4. 增加跨用户滥用测试、过期/伪造 token 测试和 replay 测试。
5. 在 staging Worker + 独立测试 billing 数据上验证；不得用共享 production D1 做开发测试。

### 阶段 D：上线前 gates

1. 前端 lint、reply funnel test、build、mobile check 全通过。
2. Backend route tests、`tsc --noEmit` 与鉴权测试通过。
3. Owner Review 确认 diff、bindings 名称、正式项目名、回滚版本。
4. 先 deploy preview/staging，回读 HTML/API/CORS/analytics。
5. 得到用户明确生产批准后再 deploy production。
6. 发布后只做非破坏性 smoke；真实 OAuth、checkout、webhook、credits、AI 测试必须使用明确授权的测试账号和受控金额。

## 13. 只读复核证据

本次实际执行并获得输出的操作类型：

- Git status/remotes/HEAD/ahead-behind/log/diff/worktree list（frontend + backend）
- Cloudflare `wrangler whoami`
- Pages project/deployment list 与 Pages REST metadata
- Worker deployments/versions/settings/secret names/custom domain
- D1 list/info（未 query 业务表、未写入）
- DNS/zone/Worker domain 只读 API
- HTTP GET/HEAD-style smoke 与 CORS OPTIONS
- Kanban `show` live read
- 源码/配置只读检查

未执行：

- `npm run lint`
- `npm run build`
- 任意测试命令
- `wrangler deploy` / Pages deploy
- Git commit/push/reset/checkout/prune
- D1 query/migration/export/write
- 真实 OAuth、checkout、portal、credit consume/refund、AI generation

### 13.1 返修 Controller 复核（`2026-07-22 07:44 UTC`）

Controller 在不执行 build/test/deploy、不中断 dirty tree、也不读取任何 secret 值的前提下，独立复核并确认：

- frontend `HEAD == origin/main == 418e0bea81a6edeb9ee93e090cc7b71303aa8dbd`；backend `HEAD == origin/main == 23af57a700f3f4636f9adbb562d61462fa8f5818`。
- Cloudflare Pages 正式项目为 `human-workplace`；最新 production deployment 为 `5d6b3ef2-da11-45be-8830-6215cc665f5f`，`commit_dirty=true`。
- Worker 为 `kindreply-api`；最新 version 为 `1c57ceae-fdbe-40bd-b5b7-c5dcfa65157b`。
- Worker version `1c57ceae-fdbe-40bd-b5b7-c5dcfa65157b` 的 `BILLING_DB` D1 binding ID 为 `3d8b896a-742f-4760-974b-2a15a706236e`；据此确认生产绑定数据库为 `bestmcp-billing-db`，只读 `wrangler d1 info` 返回 18 tables、700416 bytes。生产数据库必须通过 Worker version binding ID 确认，不能只按同名 D1 选择；未查询或写入业务表。
- 生产 HTTP：核心前端入口、`/sitemap.xml` 与 API root 均为 200；`www` 到 apex 为 301。
- active board `default` 的 7 张指定历史卡均为 `done` 且 `tenant=null`；`project_id` 未由 live read 返回。补充引用 `t_f2dd01bf` 为 `done`，`t_01926703`、`t_024576e1`、`t_b7fdff45` 为 `not found`。当前接管卡 `t_fbe1ab33` 为 `done`、`tenant=kindreply`。

## 14. 下一位维护者的首个决策清单

1. 移动端视觉回归已由 `t_419b1d87` 的历史检查闭环；当前风险仅是对应改动仍在 dirty tree，尚未形成可重现的 clean commit / production provenance。需决定这些变更是否保留及由谁 review。
2. 是否立即冻结 AI/checkout 新功能，先修 user-auth middleware？
3. 旧 Pages `kindreply` 项目是否仍有外部链接依赖，何时归档？
4. Pages production 的 `OPENROUTER_API_KEY` 是否可安全删除？
5. `bestmcp-billing` 的 canonical repo、schema、webhook runbook、备份与 owner 在哪里？
6. Plausible 与 Google Search Console 的账号 owner、验证 token 和 retention 设置是什么？
7. active board `default` 上 `t_01926703`、`t_024576e1`、`t_b7fdff45` 均为 `not found`；如这些引用仍有业务价值，应先定位原 board/归档并确认 tenant/project_id，禁止按旧文档猜测状态或重建卡。KindReply 的新维护卡必须明确放入 `tenant=kindreply` 的隔离范围。
8. EmailCapture 是要接真实 ESP，还是删除误导性的订阅承诺？

在以上问题未确认前，最安全的状态是：**保留线上、保护 dirty tree、只做 staging 鉴权修复，不进行生产重部署。**
