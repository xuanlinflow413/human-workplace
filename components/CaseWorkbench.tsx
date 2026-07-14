"use client";

import { useCallback, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  ClipboardCheck,
  Coins,
  Copy,
  Loader2,
  LogIn,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useAnalytics } from "@/lib/analytics";
import { buildCopySuccessProps, buildGenerateSuccessProps, copyWithFallback, createSuccessSignal } from "@/lib/replyFunnel";
import BuyCreditsModal from "./BuyCreditsModal";

const API_BASE = "https://api.kindreply.co";

type Scenario = "complaint" | "refund" | "negative_review";
type Result = {
  risk: { level: "low" | "medium" | "high"; reasons: string[]; escalateToHuman: boolean };
  recommendation: { action: string; rationale: string; guardrails: string[] };
  privateReply: string;
  publicReply: string;
};

type Props = { defaultScenario?: Scenario };

const fieldClass = "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-stone-300";
const scenarios = [
  { value: "complaint", label: "Complaint" },
  { value: "refund", label: "Refund request" },
  { value: "negative_review", label: "Negative review" },
] as const;

export default function CaseWorkbench({ defaultScenario = "complaint" }: Props) {
  const [scenario, setScenario] = useState<Scenario>(defaultScenario);
  const [channel, setChannel] = useState(defaultScenario === "negative_review" ? "review_platform" : "email");
  const [message, setMessage] = useState("");
  const [orderAmount, setOrderAmount] = useState("");
  const [refundPolicy, setRefundPolicy] = useState("");
  const [availableResolution, setAvailableResolution] = useState("");
  const [tone, setTone] = useState("professional");
  const [language, setLanguage] = useState("English");
  const [revisionRequest, setRevisionRequest] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<"private" | "public" | null>(null);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const { user, getLoginUrl, isPro, subscription, creditsBalance, refreshCredits } = useAuth();
  const { trackGenerateClicked, trackRegenerateClicked, trackBuyCreditsClicked, trackGenerateSuccess, trackCopySuccess } = useAnalytics();
  const copySuccessKey = useRef<string | null>(null);

  const generate = useCallback(async (revision = false) => {
    if (!message.trim()) return;
    if (!user) {
      window.location.href = getLoginUrl();
      return;
    }
    if ((creditsBalance ?? 0) <= 0) {
      trackBuyCreditsClicked("case_workbench_insufficient_credits", "one_time");
      setShowBuyModal(true);
      return;
    }

    setLoading(true);
    setError("");
    const generateSuccessSignal = createSuccessSignal(() => undefined);
    if (revision) {
      trackRegenerateClicked("case_workbench");
    } else {
      trackGenerateClicked("case_workbench", true);
    }

    try {
      const response = await fetch(`${API_BASE}/case-workbench`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario,
          channel,
          message,
          orderAmount,
          refundPolicy,
          availableResolution,
          tone,
          language,
          revisionRequest: revision ? revisionRequest : "",
          previousResult: revision ? result : undefined,
          userId: user.id,
        }),
      });
      const data = await response.json() as { result?: Result; error?: string; message?: string };
      if (!response.ok || !data.result) {
        if (response.status === 402) setShowBuyModal(true);
        throw new Error(data.message || data.error || "Generation failed.");
      }
      setResult(data.result);
      setRevisionRequest("");
      const props = buildGenerateSuccessProps({
        tool: "case_workbench",
        scenario,
        channel,
        tone,
        language,
        risk: data.result.risk.level,
        outputType: "private_and_public",
      });
      if (props && generateSuccessSignal.commit()) trackGenerateSuccess(props);
      copySuccessKey.current = null;
      await refreshCredits();
      localStorage.setItem("kindreply_refresh_credits", Date.now().toString());
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [availableResolution, channel, creditsBalance, getLoginUrl, language, message, orderAmount, refundPolicy, refreshCredits, result, revisionRequest, scenario, tone, trackBuyCreditsClicked, trackGenerateClicked, trackGenerateSuccess, trackRegenerateClicked, user]);

  const copyReply = async (kind: "private" | "public") => {
    if (!result) return;
    const text = kind === "private" ? result.privateReply : result.publicReply;
    try {
      await copyWithFallback(
        () => navigator.clipboard.writeText(text),
        () => {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          document.body.appendChild(textarea);
          textarea.select();
          const copied = document.execCommand("copy");
          document.body.removeChild(textarea);
          return copied;
        },
      );
      setCopied(kind);
      const props = buildCopySuccessProps({
        tool: "case_workbench",
        scenario,
        channel,
        language,
        outputType: kind === "private" ? "private_reply" : "public_reply",
      });
      const copyKey = `${kind}:${text}`;
      if (props && copySuccessKey.current !== copyKey) {
        copySuccessKey.current = copyKey;
        trackCopySuccess(props);
      }
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const clear = () => {
    setMessage("");
    setOrderAmount("");
    setRefundPolicy("");
    setAvailableResolution("");
    setRevisionRequest("");
    setResult(null);
    setError("");
  };

  const riskStyle = result?.risk.level === "high"
    ? "border-red-200 bg-red-50 text-red-800"
    : result?.risk.level === "medium"
      ? "border-amber-200 bg-amber-50 text-amber-800"
      : "border-emerald-200 bg-emerald-50 text-emerald-800";

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-muted-foreground">
          {user ? <span>Signed in as <strong className="font-medium text-foreground">{user.email}</strong></span> : <span>Sign in to analyze a case.</span>}
        </div>
        <div className="flex items-center gap-2">
          {user && creditsBalance !== null && <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700"><Coins className="h-3.5 w-3.5" />{creditsBalance} credits</span>}
          <button
            type="button"
            onClick={() => user ? setShowBuyModal(true) : window.location.href = getLoginUrl()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-foreground/90"
          >
            {user ? <Coins className="h-3.5 w-3.5" /> : <LogIn className="h-3.5 w-3.5" />}
            {user ? "Buy credits" : "Sign in"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-foreground">Scenario
          <select value={scenario} onChange={(event) => setScenario(event.target.value as Scenario)} className={`${fieldClass} mt-2`}>
            {scenarios.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-foreground">Channel
          <select value={channel} onChange={(event) => setChannel(event.target.value)} className={`${fieldClass} mt-2`}>
            <option value="email">Email</option><option value="chat">Private chat</option><option value="review_platform">Review platform</option><option value="social_media">Social media</option>
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-foreground">Customer message <span className="text-red-600">*</span>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Paste the complaint, refund request, or review exactly as received..." className={`${fieldClass} mt-2 min-h-[150px] resize-y`} />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-foreground">Order amount <span className="font-normal text-muted-foreground">(optional)</span>
          <input value={orderAmount} onChange={(event) => setOrderAmount(event.target.value)} placeholder="e.g. USD 79.00" className={`${fieldClass} mt-2`} />
        </label>
        <label className="text-sm font-medium text-foreground">Maximum resolution available <span className="font-normal text-muted-foreground">(optional)</span>
          <input value={availableResolution} onChange={(event) => setAvailableResolution(event.target.value)} placeholder="e.g. replacement or up to 20% credit" className={`${fieldClass} mt-2`} />
        </label>
      </div>

      <label className="block text-sm font-medium text-foreground">Refund or support policy <span className="font-normal text-muted-foreground">(optional)</span>
        <textarea value={refundPolicy} onChange={(event) => setRefundPolicy(event.target.value)} placeholder="Paste only the policy terms that apply. Leave blank if they still need confirmation." className={`${fieldClass} mt-2 min-h-[90px] resize-y`} />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-foreground">Tone
          <select value={tone} onChange={(event) => setTone(event.target.value)} className={`${fieldClass} mt-2`}><option value="professional">Professional</option><option value="warm">Warm</option><option value="firm">Firm</option><option value="concise">Concise</option></select>
        </label>
        <label className="text-sm font-medium text-foreground">Reply language
          <select value={language} onChange={(event) => setLanguage(event.target.value)} className={`${fieldClass} mt-2`}><option>English</option><option>Spanish</option><option>French</option><option>German</option><option>Chinese</option><option>Japanese</option></select>
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => generate(false)} disabled={!message.trim() || loading} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Analyze and draft
        </button>
        <button type="button" onClick={clear} disabled={loading} title="Clear case" className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium hover:bg-muted disabled:opacity-50"><Trash2 className="h-4 w-4" />Clear</button>
      </div>

      {error && <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{error}</div>}

      {result && (
        <div ref={outputRef} className="space-y-4 border-t border-border pt-5">
          <div className={`rounded-lg border p-4 ${riskStyle}`}>
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="flex items-center gap-2 font-semibold"><ShieldAlert className="h-4 w-4" />{result.risk.level[0].toUpperCase() + result.risk.level.slice(1)} risk</h3>{result.risk.escalateToHuman && <span className="rounded bg-white/70 px-2 py-1 text-xs font-semibold">Human review required</span>}</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{result.risk.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
          </div>

          <section className="rounded-lg border border-border bg-muted/20 p-4"><h3 className="flex items-center gap-2 font-semibold"><ClipboardCheck className="h-4 w-4 text-stone-500" />Recommended resolution</h3><p className="mt-2 text-sm leading-6 text-foreground">{result.recommendation.action}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{result.recommendation.rationale}</p><div className="mt-3"><p className="text-xs font-semibold uppercase text-muted-foreground">Verify before acting</p><ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{result.recommendation.guardrails.map((item) => <li key={item}>{item}</li>)}</ul></div></section>

          {(["private", "public"] as const).map((kind) => {
            const text = kind === "private" ? result.privateReply : result.publicReply;
            return <section key={kind} className="rounded-lg border border-border p-4"><div className="flex items-center justify-between gap-3"><h3 className="font-semibold">{kind === "private" ? "Private reply" : "Public response"}</h3><button type="button" onClick={() => copyReply(kind)} title={`Copy ${kind} reply`} className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border hover:bg-muted">{copied === kind ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}</button></div><div className="mt-3 whitespace-pre-wrap rounded-md bg-muted/30 p-3 text-sm leading-6">{text}</div></section>;
          })}

          <section className="rounded-lg border border-border p-4"><label className="text-sm font-medium">Request a revision<input value={revisionRequest} onChange={(event) => setRevisionRequest(event.target.value)} placeholder="e.g. make both replies shorter and keep the policy boundary firm" className={`${fieldClass} mt-2`} /></label><button type="button" onClick={() => generate(true)} disabled={!revisionRequest.trim() || loading} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />Revise with 1 credit</button></section>
        </div>
      )}

      <p className="text-xs leading-5 text-muted-foreground">Uses 1 KindReply credit per generation. KindReply provides recommendations and drafts only. It does not issue refunds, update orders, or send messages.</p>

      {showBuyModal && user && <BuyCreditsModal userEmail={user.email} userId={user.id} onClose={() => setShowBuyModal(false)} isPro={isPro} subscription={subscription} defaultTab="credits" onPaymentSuccess={refreshCredits} />}
    </div>
  );
}
