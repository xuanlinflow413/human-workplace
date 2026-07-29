export const CHECKOUT_RETURN_EVENT = "Checkout Return" as const;
export const CHECKOUT_ATTEMPT_TTL_MS = 30 * 60 * 1000;

const checkoutAttemptKey = "kindreply_checkout_attempt";
const checkoutAttemptCounterKey = "kindreply_checkout_attempt_counter";
const checkoutObservedReturnKey = "kindreply_checkout_observed_return";
const checkoutReturnPrefix = "kindreply_checkout_return_";
const checkoutSuccessPrefix = "kindreply_checkout_success_";
const checkoutActivationPrefix = "kindreply_checkout_activation_";

const planNames = {
  plan_kindreply_jobpack: ["Job Pack", "Reply Pack"],
  plan_kindreply_pro: ["KindReply Pro"],
} as const;

export type CheckoutPlanId = keyof typeof planNames;
export type VerificationKind = "credits" | "subscription" | "credits_and_subscription";

export type SubscriptionSnapshot = {
  status: string;
  plan_id: string;
  current_period_end: number | string;
};

export type EntitlementBaseline = {
  credits: number;
  subscription: SubscriptionSnapshot | null;
  identity: TrustedIdentity;
};

export type EntitlementSnapshot = EntitlementBaseline & {
  authenticated: true;
};

export type CheckoutAttempt = {
  sequence: number;
  created_at: number;
  plan_id: CheckoutPlanId;
  plan_name: string;
  before: EntitlementBaseline;
};

export type VerifiedActivation = {
  verification_kind: VerificationKind;
  credits_added?: number;
};

export type CheckoutReturnSignal = Partial<Pick<CheckoutAttempt, "plan_id" | "plan_name">>;
export type ClientIdentity = { id?: string | null; email?: string | null };
export type TrustedIdentity = { id?: string; email?: string };

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type FetchLike = (input: string, init?: RequestInit) => Promise<Pick<Response, "ok" | "json">>;

function safeJsonParse(value: string | null): unknown {
  if (!value) return undefined;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizePlan(planId: unknown, planName?: unknown) {
  if (typeof planId !== "string" || !(planId in planNames)) return null;
  const normalizedPlanId = planId as CheckoutPlanId;
  const allowedNames = planNames[normalizedPlanId] as readonly string[];
  const normalizedPlanName = typeof planName === "string" && allowedNames.includes(planName)
    ? planName
    : allowedNames[0];
  return { plan_id: normalizedPlanId, plan_name: normalizedPlanName };
}

export function sanitizeSubscriptionSnapshot(value: unknown): SubscriptionSnapshot | null | undefined {
  if (value === null) return null;
  if (!isRecord(value)) return undefined;
  if (typeof value.status !== "string" || typeof value.plan_id !== "string") return undefined;
  if (typeof value.current_period_end !== "number" && typeof value.current_period_end !== "string") return undefined;
  return {
    status: value.status,
    plan_id: value.plan_id,
    current_period_end: value.current_period_end,
  };
}

function normalizeIdentity(value: unknown): TrustedIdentity | null {
  if (!isRecord(value)) return null;
  const id = typeof value.id === "string" && value.id.trim() ? value.id : undefined;
  const email = typeof value.email === "string" && value.email.trim()
    ? value.email.trim().toLowerCase()
    : undefined;
  return id || email ? { ...(id ? { id } : {}), ...(email ? { email } : {}) } : null;
}

function identitiesMatch(expected: TrustedIdentity, current: TrustedIdentity) {
  if (expected.id && current.id && expected.id !== current.id) return false;
  if (expected.email && current.email && expected.email !== current.email) return false;
  return Boolean((expected.id && current.id) || (expected.email && current.email));
}

export async function fetchTrustedEntitlementSnapshot({
  apiBase,
  token,
  currentIdentity,
  fetcher = fetch,
}: {
  apiBase: string;
  token: string;
  currentIdentity: ClientIdentity;
  fetcher?: FetchLike;
}): Promise<EntitlementSnapshot | null> {
  const expectedIdentity = normalizeIdentity(currentIdentity);
  if (!token || !expectedIdentity) return null;
  try {
    const response = await fetcher(`${apiBase}/api/auth/session`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) return null;
    const data = await response.json() as unknown;
    if (!isRecord(data) || data.authenticated !== true) return null;
    const sessionIdentity = normalizeIdentity(data.user);
    if (sessionIdentity && !identitiesMatch(expectedIdentity, sessionIdentity)) return null;
    if (typeof data.credits !== "number" || !Number.isSafeInteger(data.credits) || data.credits < 0) return null;
    if (!("subscription" in data)) return null;
    const subscription = sanitizeSubscriptionSnapshot(data.subscription);
    if (subscription === undefined) return null;
    return {
      authenticated: true,
      credits: data.credits,
      subscription,
      identity: sessionIdentity || expectedIdentity,
    };
  } catch {
    return null;
  }
}

export function discardPendingCheckoutAttempt(storage: StorageLike) {
  storage.removeItem(checkoutAttemptKey);
  storage.removeItem(checkoutObservedReturnKey);
}

export function persistCheckoutAttempt(
  storage: StorageLike,
  baseline: EntitlementSnapshot,
  planId: unknown,
  planName: unknown,
  now = Date.now(),
) {
  const plan = normalizePlan(planId, planName);
  if (!plan || baseline.authenticated !== true) return null;
  const previousSequence = Number(storage.getItem(checkoutAttemptCounterKey) || "0");
  const sequence = Number.isSafeInteger(previousSequence) && previousSequence >= 0 ? previousSequence + 1 : 1;
  const attempt: CheckoutAttempt = {
    sequence,
    created_at: now,
    ...plan,
    before: {
      credits: baseline.credits,
      subscription: baseline.subscription,
      identity: baseline.identity,
    },
  };
  storage.setItem(checkoutAttemptCounterKey, String(sequence));
  storage.setItem(checkoutAttemptKey, JSON.stringify(attempt));
  return attempt;
}

export async function createVerifiedCheckoutRedirect({
  storage,
  getBaseline,
  createSession,
  planId,
  planName,
  navigate,
  now = Date.now,
}: {
  storage: StorageLike;
  getBaseline: () => Promise<EntitlementSnapshot | null>;
  createSession: () => Promise<string>;
  planId: unknown;
  planName: unknown;
  navigate: (checkoutUrl: string) => void;
  now?: () => number;
}) {
  discardPendingCheckoutAttempt(storage);
  const baseline = await getBaseline();
  if (!baseline) throw new Error("Unable to obtain a trusted entitlement baseline");
  const checkoutUrl = await createSession();
  const attempt = persistCheckoutAttempt(storage, baseline, planId, planName, now());
  if (!attempt) throw new Error("Unable to persist checkout verification");
  navigate(checkoutUrl);
  return attempt;
}

export function parseCheckoutReturn(search: string): CheckoutReturnSignal | null {
  const params = new URLSearchParams(search);
  if (params.get("checkout") !== "success") return null;
  const plan = normalizePlan(params.get("plan") || params.get("plan_id"));
  return plan || {};
}

function parseCheckoutAttempt(value: unknown, now: number): CheckoutAttempt | null {
  if (
    !isRecord(value)
    || !Number.isSafeInteger(value.sequence)
    || (value.sequence as number) < 1
    || !Number.isSafeInteger(value.created_at)
    || (value.created_at as number) > now
    || now - (value.created_at as number) > CHECKOUT_ATTEMPT_TTL_MS
  ) return null;
  const plan = normalizePlan(value.plan_id, value.plan_name);
  if (!plan || !isRecord(value.before) || typeof value.before.credits !== "number") return null;
  const subscription = sanitizeSubscriptionSnapshot(value.before.subscription);
  const identity = normalizeIdentity(value.before.identity);
  if (!Number.isSafeInteger(value.before.credits) || value.before.credits < 0 || subscription === undefined || !identity) return null;
  return {
    sequence: value.sequence as number,
    created_at: value.created_at as number,
    ...plan,
    before: { credits: value.before.credits, subscription, identity },
  };
}

function readCheckoutAttempt(storage: StorageLike, now: number): CheckoutAttempt | null {
  const attempt = parseCheckoutAttempt(safeJsonParse(storage.getItem(checkoutAttemptKey)), now);
  const currentSequence = Number(storage.getItem(checkoutAttemptCounterKey));
  if (!attempt || !Number.isSafeInteger(currentSequence) || currentSequence !== attempt.sequence) {
    discardPendingCheckoutAttempt(storage);
    return null;
  }
  return attempt;
}

function checkoutAttemptsMatch(first: CheckoutAttempt, second: CheckoutAttempt) {
  return JSON.stringify(first) === JSON.stringify(second);
}

function persistObservedCheckoutReturn(storage: StorageLike, attempt: CheckoutAttempt, observedAt: number) {
  storage.setItem(checkoutObservedReturnKey, JSON.stringify({
    sequence: attempt.sequence,
    observed_at: observedAt,
    attempt,
  }));
}

function hasObservedCheckoutReturn(storage: StorageLike, attempt: CheckoutAttempt, now: number) {
  const marker = safeJsonParse(storage.getItem(checkoutObservedReturnKey));
  if (
    !isRecord(marker)
    || marker.sequence !== attempt.sequence
    || !Number.isSafeInteger(marker.observed_at)
    || (marker.observed_at as number) < attempt.created_at
    || (marker.observed_at as number) > now
  ) {
    storage.removeItem(checkoutObservedReturnKey);
    return false;
  }
  const markedAttempt = parseCheckoutAttempt(marker.attempt, now);
  if (!markedAttempt || !checkoutAttemptsMatch(markedAttempt, attempt)) {
    storage.removeItem(checkoutObservedReturnKey);
    return false;
  }
  return true;
}

export function claimCheckoutReturn(storage: StorageLike, signal: ReturnType<typeof parseCheckoutReturn>, now = Date.now()) {
  const attempt = readCheckoutAttempt(storage, now);
  if (!signal) {
    if (!attempt || !hasObservedCheckoutReturn(storage, attempt, now)) return null;
    return { attempt, shouldEmit: false, plan: attempt };
  }
  const matchedAttempt = attempt && (!signal.plan_id || signal.plan_id === attempt.plan_id)
    ? attempt
    : null;
  if (matchedAttempt) persistObservedCheckoutReturn(storage, matchedAttempt, now);
  const dedupeId = matchedAttempt ? String(matchedAttempt.sequence) : `unmatched_${signal.plan_id || "unknown"}`;
  const eventKey = `${checkoutReturnPrefix}${dedupeId}`;
  const shouldEmit = storage.getItem(eventKey) !== "1";
  if (shouldEmit) storage.setItem(eventKey, "1");
  return { attempt: matchedAttempt, shouldEmit, plan: matchedAttempt || signal };
}

export function isVerifiedCheckoutComplete(storage: StorageLike, attempt: CheckoutAttempt) {
  return storage.getItem(`${checkoutSuccessPrefix}${attempt.sequence}`) === "1"
    && storage.getItem(`${checkoutActivationPrefix}${attempt.sequence}`) === "1";
}

export function claimVerifiedCheckoutEvents(storage: StorageLike, attempt: CheckoutAttempt) {
  const successKey = `${checkoutSuccessPrefix}${attempt.sequence}`;
  const activationKey = `${checkoutActivationPrefix}${attempt.sequence}`;
  const checkoutSuccess = storage.getItem(successKey) !== "1";
  const entitlementActivated = storage.getItem(activationKey) !== "1";
  if (checkoutSuccess) storage.setItem(successKey, "1");
  if (entitlementActivated) storage.setItem(activationKey, "1");
  return { checkoutSuccess, entitlementActivated };
}

function provesSubscriptionActivation(
  before: SubscriptionSnapshot | null,
  after: SubscriptionSnapshot | null,
) {
  if (!after || after.status !== "active") return false;
  if (!before || before.status !== "active") return true;
  return before.plan_id !== after.plan_id || before.current_period_end !== after.current_period_end;
}

export function detectVerifiedActivation(
  before: EntitlementBaseline,
  after: EntitlementSnapshot | null,
): VerifiedActivation | null {
  if (!after || after.authenticated !== true || !identitiesMatch(before.identity, after.identity)) return null;
  const creditsAdded = after.credits - before.credits;
  const creditsActivated = creditsAdded > 0;
  const subscriptionActivated = provesSubscriptionActivation(before.subscription, after.subscription);
  if (!creditsActivated && !subscriptionActivated) return null;
  return {
    verification_kind: creditsActivated && subscriptionActivated
      ? "credits_and_subscription"
      : creditsActivated
        ? "credits"
        : "subscription",
    ...(creditsActivated ? { credits_added: creditsAdded } : {}),
  };
}

export async function pollForVerifiedActivation({
  before,
  intervals,
  poll,
  wait,
}: {
  before: EntitlementBaseline;
  intervals: readonly number[];
  poll: () => Promise<EntitlementSnapshot | null>;
  wait: (delayMs: number) => Promise<boolean>;
}) {
  let previousDelay = 0;
  for (const delay of intervals) {
    if (!await wait(Math.max(0, delay - previousDelay))) return null;
    previousDelay = delay;
    const activation = detectVerifiedActivation(before, await poll().catch(() => null));
    if (activation) return activation;
  }
  return null;
}

export function buildCheckoutEventProps(input: Record<string, unknown>) {
  const plan = normalizePlan(input.plan_id, input.plan_name);
  const verificationKind = input.verification_kind;
  const creditsAdded = input.credits_added;
  const props: Record<string, string | number> = {};
  if (plan) Object.assign(props, plan);
  if (verificationKind === "credits" || verificationKind === "subscription" || verificationKind === "credits_and_subscription") {
    props.verification_kind = verificationKind;
  }
  if (typeof creditsAdded === "number" && Number.isFinite(creditsAdded) && creditsAdded > 0) {
    props.credits_added = creditsAdded;
  }
  return props;
}
