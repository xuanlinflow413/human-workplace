export const REPLY_FUNNEL_EVENTS = {
  generateSuccess: "Generate Success",
  copySuccess: "Copy Success",
} as const;

const tools = ["support_reply", "case_workbench"] as const;
const scenarios = ["complaint", "refund", "negative_review"] as const;
const channels = ["email", "chat", "review_platform", "social_media"] as const;
const tones = ["warm", "professional", "firm", "supportive", "concise"] as const;
const languages = ["English", "Spanish", "French", "German", "Chinese", "Japanese"] as const;
const risks = ["low", "medium", "high"] as const;
const outputTypes = ["reply", "private_and_public", "private_reply", "public_reply"] as const;

type Tool = (typeof tools)[number];
type Scenario = (typeof scenarios)[number];
type Channel = (typeof channels)[number];
type Tone = (typeof tones)[number];
type Language = (typeof languages)[number];
type Risk = (typeof risks)[number];
type OutputType = (typeof outputTypes)[number];

type GenerateSuccessInput = {
  tool: unknown;
  tone: unknown;
  outputType: unknown;
  scenario?: unknown;
  channel?: unknown;
  language?: unknown;
  risk?: unknown;
  [key: string]: unknown;
};

type CopySuccessInput = {
  tool: unknown;
  outputType: unknown;
  scenario?: unknown;
  channel?: unknown;
  language?: unknown;
};

export type ReplyFunnelProps = Record<string, string | boolean>;

function enumValue<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  return typeof value === "string" && allowed.includes(value as T) ? value as T : undefined;
}

export function buildGenerateSuccessProps(input: GenerateSuccessInput): ReplyFunnelProps | null {
  const tool = enumValue(input.tool, tools);
  const tone = enumValue(input.tone, tones);
  const outputType = enumValue(input.outputType, outputTypes);
  if (!tool || !tone || !outputType) return null;

  const props: ReplyFunnelProps = {
    route: "customer_support",
    tool,
    tone,
    result: "success",
    output_type: outputType,
  };

  const scenario = enumValue(input.scenario, scenarios);
  const channel = enumValue(input.channel, channels);
  const language = enumValue(input.language, languages);
  const risk = enumValue(input.risk, risks);
  if (scenario) props.scenario = scenario;
  if (channel) props.channel = channel;
  if (language) props.language = language;
  if (risk) props.risk = risk;

  return props;
}

export function buildCopySuccessProps(input: CopySuccessInput): ReplyFunnelProps | null {
  const tool = enumValue(input.tool, tools);
  const outputType = enumValue(input.outputType, outputTypes);
  if (!tool || !outputType) return null;

  const props: ReplyFunnelProps = {
    route: "customer_support",
    tool,
    result: "success",
    output_type: outputType,
  };

  const scenario = enumValue(input.scenario, scenarios);
  const channel = enumValue(input.channel, channels);
  const language = enumValue(input.language, languages);
  if (scenario) props.scenario = scenario;
  if (channel) props.channel = channel;
  if (language) props.language = language;

  return props;
}

export function createSuccessSignal(onSuccess: () => void) {
  let fired = false;

  return {
    commit() {
      if (fired) return false;
      fired = true;
      onSuccess();
      return true;
    },
    hasFired() {
      return fired;
    },
  };
}

export async function commitAfterSuccess(
  operation: () => Promise<void>,
  signal: ReturnType<typeof createSuccessSignal>,
) {
  await operation();
  return signal.commit();
}

export async function copyWithFallback(
  primary: () => Promise<void>,
  fallback: () => boolean,
) {
  try {
    await primary();
  } catch {
    if (!fallback()) throw new Error("Copy failed");
  }
}

export type { CopySuccessInput, GenerateSuccessInput, Tool, Scenario, Channel, Tone, Language, Risk, OutputType };
