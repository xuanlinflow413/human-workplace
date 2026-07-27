import http from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const VIEWPORT_WIDTH = 390;
const VIEWPORT_HEIGHT = 1000;
const ROUTES = [
  "/refund-response-generator/",
  "/reply-to-negative-review/",
  "/customer-complaint-reply/",
];

const CHECK_SELECTORS = {
  title: "#support-reply-tool h2",
  scenario: "select",
  message: "textarea[placeholder^='Paste the complaint']",
  analyze: "button",
};

if (!existsSync(OUT_DIR)) {
  throw new Error("Missing out/ directory. Run `npm run build` before this check.");
}

function contentType(filePath) {
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
  if (filePath.endsWith(".js")) return "text/javascript; charset=utf-8";
  if (filePath.endsWith(".json")) return "application/json; charset=utf-8";
  if (filePath.endsWith(".svg")) return "image/svg+xml";
  if (filePath.endsWith(".ico")) return "image/x-icon";
  if (filePath.endsWith(".png")) return "image/png";
  if (filePath.endsWith(".jpg") || filePath.endsWith(".jpeg")) return "image/jpeg";
  return "application/octet-stream";
}

async function resolveStaticPath(urlPath) {
  const decodedPath = decodeURIComponent(urlPath.split("?")[0]);
  const safePath = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, "");
  const directPath = path.join(OUT_DIR, safePath);
  const candidates = [
    directPath,
    path.join(directPath, "index.html"),
    path.join(OUT_DIR, `${safePath}.html`),
  ];

  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile() && candidate.startsWith(OUT_DIR)) return candidate;
    } catch {}
  }
  return null;
}

function startStaticServer() {
  const server = http.createServer(async (req, res) => {
    const filePath = await resolveStaticPath(req.url || "/");
    if (!filePath) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "content-type": contentType(filePath) });
    createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Could not bind static server."));
        return;
      }
      resolve({ server, origin: `http://127.0.0.1:${address.port}` });
    });
  });
}

function launchChrome() {
  const executable = process.env.CHROME_PATH || "/usr/bin/google-chrome";
  const chrome = spawn(executable, [
    "--headless=new",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--no-sandbox",
    "--remote-debugging-port=0",
    "--user-data-dir=/tmp/kindreply-mobile-check-profile",
    "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });

  return new Promise((resolve, reject) => {
    let stderr = "";
    const timeout = setTimeout(() => {
      chrome.kill("SIGTERM");
      reject(new Error(`Timed out waiting for Chrome DevTools endpoint. stderr:\n${stderr}`));
    }, 15000);

    chrome.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timeout);
        resolve({ chrome, browserWsUrl: match[1], stderr });
      }
    });

    chrome.once("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });

    chrome.once("exit", (code) => {
      if (!stderr.includes("DevTools listening on")) {
        clearTimeout(timeout);
        reject(new Error(`Chrome exited before DevTools was ready with code ${code}. stderr:\n${stderr}`));
      }
    });
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
      this.ws.addEventListener("message", (event) => {
        const payload = JSON.parse(event.data.toString());
        if (payload.id && this.pending.has(payload.id)) {
          const { resolve: done, reject: fail } = this.pending.get(payload.id);
          this.pending.delete(payload.id);
          if (payload.error) fail(new Error(`${payload.error.message}: ${payload.error.data || ""}`));
          else done(payload.result);
        }
      });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }

  close() {
    this.ws?.close();
  }
}

async function createPage(browserWsUrl) {
  const browser = new CdpClient(browserWsUrl);
  await browser.connect();
  const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
  const browserEndpoint = new URL(browserWsUrl);
  let targetInfo;
  for (let attempt = 0; attempt < 30 && !targetInfo; attempt += 1) {
    const targetsResponse = await fetch(`http://${browserEndpoint.hostname}:${browserEndpoint.port}/json/list`);
    if (!targetsResponse.ok) {
      throw new Error(`Could not inspect Chrome targets: HTTP ${targetsResponse.status}`);
    }
    const targets = await targetsResponse.json();
    targetInfo = targets.find((target) => target.id === targetId && target.webSocketDebuggerUrl);
    if (!targetInfo) await new Promise((resolve) => setTimeout(resolve, 100));
  }
  if (!targetInfo) {
    throw new Error(`Chrome target ${targetId} did not expose a WebSocket debugger URL`);
  }
  browser.close();

  const page = new CdpClient(targetInfo.webSocketDebuggerUrl);
  await page.connect();
  await page.send("Page.enable");
  await page.send("Runtime.enable");
  await page.send("Emulation.setDeviceMetricsOverride", {
    width: VIEWPORT_WIDTH,
    height: VIEWPORT_HEIGHT,
    deviceScaleFactor: 2,
    mobile: true,
  });
  return page;
}

async function waitForReady(page) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const result = await page.send("Runtime.evaluate", {
      expression: "document.readyState",
      returnByValue: true,
    });
    if (result.result.value === "complete") return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Timed out waiting for document.readyState=complete");
}

async function inspectRoute(page, origin, route) {
  await page.send("Page.navigate", { url: `${origin}${route}` });
  await waitForReady(page);
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { result } = await page.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const viewportWidth = document.documentElement.clientWidth;
      const scrollWidth = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      const ctaLinks = [...document.querySelectorAll('[data-testid="workplace-seo-hero"] a')].map((link) => {
        const rect = link.getBoundingClientRect();
        return {
          text: link.textContent.trim().replace(/\\s+/g, ' '),
          left: rect.left,
          right: rect.right,
          top: rect.top,
          bottom: rect.bottom,
          width: rect.width,
          fitsViewport: rect.left >= 0 && rect.right <= viewportWidth,
        };
      });
      const title = document.querySelector(${JSON.stringify(CHECK_SELECTORS.title)});
      const selects = [...document.querySelectorAll(${JSON.stringify(CHECK_SELECTORS.scenario)})].map((el) => el.closest('label')?.textContent?.trim().replace(/\\s+/g, ' ') || el.value);
      const message = document.querySelector(${JSON.stringify(CHECK_SELECTORS.message)});
      const buttons = [...document.querySelectorAll(${JSON.stringify(CHECK_SELECTORS.analyze)})].map((el) => el.textContent.trim().replace(/\\s+/g, ' '));
      return {
        route: location.pathname,
        viewportWidth,
        scrollWidth,
        noHorizontalOverflow: scrollWidth <= viewportWidth,
        ctaLinks,
        hasWorkbenchTitle: Boolean(title),
        workbenchTitle: title?.textContent?.trim().replace(/\\s+/g, ' ') || '',
        hasScenarioControl: selects.some((text) => text.includes('Scenario')),
        hasChannelControl: selects.some((text) => text.includes('Channel')),
        hasMessageControl: Boolean(message),
        hasAnalyzeButton: buttons.some((text) => text.includes('Analyze and draft')),
        hasClearButton: buttons.some((text) => text.includes('Clear')),
      };
    })()`,
  });

  return result.value;
}

function assertRoute(report) {
  const failures = [];
  if (!report.noHorizontalOverflow) failures.push(`horizontal overflow: scrollWidth ${report.scrollWidth} > viewport ${report.viewportWidth}`);
  if (report.ctaLinks.length < 2) failures.push(`expected at least 2 hero CTA links, found ${report.ctaLinks.length}`);
  for (const cta of report.ctaLinks) {
    if (!cta.fitsViewport) failures.push(`CTA "${cta.text}" outside viewport: left=${cta.left}, right=${cta.right}`);
    if (cta.width <= 0 || cta.bottom <= cta.top) failures.push(`CTA "${cta.text}" has invalid bounds`);
  }
  if (!report.hasWorkbenchTitle) failures.push("missing workbench title");
  if (!report.hasScenarioControl) failures.push("missing Scenario select");
  if (!report.hasChannelControl) failures.push("missing Channel select");
  if (!report.hasMessageControl) failures.push("missing Customer message textarea");
  if (!report.hasAnalyzeButton) failures.push("missing Analyze and draft button");
  if (!report.hasClearButton) failures.push("missing Clear button");
  return failures;
}

let server;
let chrome;
try {
  const startedServer = await startStaticServer();
  server = startedServer.server;
  const { origin } = startedServer;
  const launchedChrome = await launchChrome();
  chrome = launchedChrome.chrome;
  const page = await createPage(launchedChrome.browserWsUrl);

  const reports = [];
  const failures = [];
  for (const route of ROUTES) {
    const report = await inspectRoute(page, origin, route);
    reports.push(report);
    const routeFailures = assertRoute(report);
    if (routeFailures.length) failures.push({ route, failures: routeFailures, report });
  }

  page.close();

  console.log(`Checked ${ROUTES.length} KindReply workbench routes at ${VIEWPORT_WIDTH}px viewport.`);
  for (const report of reports) {
    const ctaSummary = report.ctaLinks.map((cta) => `"${cta.text}" [${Math.round(cta.left)}, ${Math.round(cta.right)}]`).join("; ");
    console.log(`${report.route}: scrollWidth=${report.scrollWidth}, clientWidth=${report.viewportWidth}, title="${report.workbenchTitle}", CTAs=${ctaSummary}`);
  }

  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  }
} finally {
  chrome?.kill("SIGTERM");
  server?.close();
}
