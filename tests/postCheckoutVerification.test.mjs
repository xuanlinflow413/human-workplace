import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import {
  CHECKOUT_ATTEMPT_TTL_MS,
  buildCheckoutEventProps,
  claimCheckoutReturn,
  claimVerifiedCheckoutEvents,
  createVerifiedCheckoutRedirect,
  detectVerifiedActivation,
  fetchTrustedEntitlementSnapshot,
  isVerifiedCheckoutComplete,
  parseCheckoutReturn,
  pollForVerifiedActivation,
} from "../lib/postCheckoutVerification.ts";

function createStorage(entries = {}) {
  const values = new Map(Object.entries(entries));
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
    entries() {
      return Object.fromEntries(values);
    },
  };
}

async function readSourceTree(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const sources = [];
  for (const entry of entries) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) sources.push(...await readSourceTree(filename));
    else if (/\.[cm]?[jt]sx?$/.test(entry.name)) sources.push([filename, await readFile(filename, "utf8")]);
  }
  return sources;
}

const identity = { id: "user-123", email: "person@example.com" };
const trustedBefore = {
  authenticated: true,
  credits: 4,
  subscription: null,
  identity,
};
const immediateWait = async () => true;

function jsonResponse(body, ok = true) {
  return { ok, json: async () => body };
}

test("HTTP 200 authenticated:false is never trusted", async () => {
  const snapshot = await fetchTrustedEntitlementSnapshot({
    apiBase: "https://api.kindreply.test",
    token: "token-value",
    currentIdentity: identity,
    fetcher: async () => jsonResponse({
      authenticated: false,
      user: identity,
      credits: 4,
      subscription: null,
    }),
  });
  assert.equal(snapshot, null);
});

test("parseable null subscription alone is not authentication", async () => {
  const unauthenticated = await fetchTrustedEntitlementSnapshot({
    apiBase: "https://api.kindreply.test",
    token: "token-value",
    currentIdentity: identity,
    fetcher: async () => jsonResponse({ user: identity, credits: 4, subscription: null }),
  });
  const authenticated = await fetchTrustedEntitlementSnapshot({
    apiBase: "https://api.kindreply.test",
    token: "token-value",
    currentIdentity: identity,
    fetcher: async () => jsonResponse({ authenticated: true, user: identity, credits: 4, subscription: null }),
  });
  assert.equal(unauthenticated, null);
  assert.deepEqual(authenticated, trustedBefore);
});

test("trusted snapshots reject a server identity mismatch", async () => {
  const snapshot = await fetchTrustedEntitlementSnapshot({
    apiBase: "https://api.kindreply.test",
    token: "token-value",
    currentIdentity: identity,
    fetcher: async () => jsonResponse({
      authenticated: true,
      user: { id: "other-user", email: "other@example.com" },
      credits: 4,
      subscription: null,
    }),
  });
  assert.equal(snapshot, null);
});

test("fresh server baseline ignores stale or tampered local entitlement state", async () => {
  const localStorage = createStorage({
    kindreply_credits: "999999",
    kindreply_subscription: JSON.stringify({
      status: "active",
      plan_id: "attacker-plan",
      current_period_end: 9999999999,
    }),
  });
  const sessionStorage = createStorage();
  const order = [];
  let request;
  const snapshot = await fetchTrustedEntitlementSnapshot({
    apiBase: "https://api.kindreply.test",
    token: "token-value",
    currentIdentity: identity,
    fetcher: async (input, init) => {
      request = { input, init };
      return jsonResponse({ authenticated: true, user: identity, credits: 4, subscription: null });
    },
  });

  await createVerifiedCheckoutRedirect({
    storage: sessionStorage,
    getBaseline: async () => {
      order.push("server-baseline");
      return snapshot;
    },
    createSession: async () => {
      order.push("session-created");
      return "https://checkout.example/opaque";
    },
    navigate: () => order.push("redirect"),
    planId: "plan_kindreply_jobpack",
    planName: "Reply Pack",
    now: () => 1000,
  });

  assert.equal(request.input, "https://api.kindreply.test/api/auth/session");
  assert.equal(request.init.cache, "no-store");
  assert.equal(request.init.headers.Authorization, "Bearer token-value");
  assert.deepEqual(order, ["server-baseline", "session-created", "redirect"]);
  assert.equal(localStorage.getItem("kindreply_credits"), "999999");
  const attempt = JSON.parse(sessionStorage.getItem("kindreply_checkout_attempt"));
  assert.deepEqual(attempt.before, { credits: 4, subscription: null, identity });
});

test("checkout creation failure leaves no pending attempt", async () => {
  const storage = createStorage({
    kindreply_checkout_attempt: JSON.stringify({ stale: true }),
  });
  let navigations = 0;
  await assert.rejects(createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => { throw new Error("checkout unavailable"); },
    navigate: () => { navigations += 1; },
    planId: "plan_kindreply_jobpack",
    planName: "Reply Pack",
  }), /checkout unavailable/);
  assert.equal(storage.getItem("kindreply_checkout_attempt"), null);
  assert.equal(navigations, 0);
});

test("attempt is persisted only after session creation and immediately before redirect", async () => {
  const storage = createStorage();
  const order = [];
  await createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => {
      assert.equal(storage.getItem("kindreply_checkout_attempt"), null);
      order.push("session-created");
      return "https://checkout.example/opaque";
    },
    navigate: (checkoutUrl) => {
      assert.ok(storage.getItem("kindreply_checkout_attempt"));
      order.push(`redirect:${checkoutUrl}`);
    },
    planId: "plan_kindreply_pro",
    planName: "KindReply Pro",
    now: () => 1000,
  });
  assert.deepEqual(order, ["session-created", "redirect:https://checkout.example/opaque"]);
});

test("trusted-baseline failure is closed before checkout or verified analytics", async () => {
  const storage = createStorage();
  let createCalls = 0;
  let navigations = 0;
  await assert.rejects(createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => null,
    createSession: async () => {
      createCalls += 1;
      return "https://checkout.example/opaque";
    },
    navigate: () => { navigations += 1; },
    planId: "plan_kindreply_jobpack",
    planName: "Reply Pack",
  }), /trusted entitlement baseline/);
  assert.equal(createCalls, 0);
  assert.equal(navigations, 0);
  assert.equal(storage.getItem("kindreply_checkout_attempt"), null);
  const claim = claimCheckoutReturn(storage, parseCheckoutReturn("?checkout=success&plan=plan_kindreply_jobpack"), 1000);
  assert.equal(claim.shouldEmit, true);
  assert.equal(claim.attempt, null);
});

test("modal plan flow uses the same redirect contract for success and failure", async () => {
  const successStorage = createStorage();
  let redirectedTo = null;
  await createVerifiedCheckoutRedirect({
    storage: successStorage,
    getBaseline: async () => trustedBefore,
    createSession: async () => "https://checkout.example/modal",
    navigate: (url) => { redirectedTo = url; },
    planId: "plan_kindreply_jobpack",
    planName: "Job Pack",
    now: () => 1000,
  });
  assert.equal(redirectedTo, "https://checkout.example/modal");
  assert.equal(JSON.parse(successStorage.getItem("kindreply_checkout_attempt")).plan_name, "Job Pack");

  const failedStorage = createStorage();
  await assert.rejects(createVerifiedCheckoutRedirect({
    storage: failedStorage,
    getBaseline: async () => trustedBefore,
    createSession: async () => { throw new Error("modal checkout failed"); },
    navigate: () => assert.fail("failed modal checkout must not redirect"),
    planId: "plan_kindreply_jobpack",
    planName: "Job Pack",
  }), /modal checkout failed/);
  assert.equal(failedStorage.getItem("kindreply_checkout_attempt"), null);
});

test("observed modal return survives timeout, URL cleanup, and queryless reload", async () => {
  const storage = createStorage();
  await createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => "https://checkout.example/opaque",
    navigate: () => {},
    planId: "plan_kindreply_jobpack",
    planName: "Reply Pack",
    now: () => 1000,
  });
  const signal = parseCheckoutReturn("?checkout=success&plan=plan_kindreply_jobpack");
  const firstMount = claimCheckoutReturn(storage, signal, 2000);
  const exhausted = await pollForVerifiedActivation({
    before: firstMount.attempt.before,
    intervals: [0, 2000, 5000, 10000, 15000, 20000],
    wait: immediateWait,
    poll: async () => trustedBefore,
  });
  assert.equal(exhausted, null);
  assert.equal(isVerifiedCheckoutComplete(storage, firstMount.attempt), false);

  const reload = claimCheckoutReturn(storage, null, 28000);
  assert.equal(reload.shouldEmit, false);
  const delayed = await pollForVerifiedActivation({
    before: reload.attempt.before,
    intervals: [0],
    wait: immediateWait,
    poll: async () => ({ ...trustedBefore, credits: 14 }),
  });
  assert.deepEqual(delayed, { verification_kind: "credits", credits_added: 10 });
  assert.deepEqual(claimVerifiedCheckoutEvents(storage, reload.attempt), {
    checkoutSuccess: true,
    entitlementActivated: true,
  });
  assert.deepEqual(claimVerifiedCheckoutEvents(storage, reload.attempt), {
    checkoutSuccess: false,
    entitlementActivated: false,
  });
  assert.equal(isVerifiedCheckoutComplete(storage, reload.attempt), true);
});

test("a pending attempt without an observed return never resumes", async () => {
  const storage = createStorage();
  await createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => "https://checkout.example/modal",
    navigate: () => {},
    planId: "plan_kindreply_jobpack",
    planName: "Job Pack",
    now: () => 1000,
  });
  assert.equal(claimCheckoutReturn(storage, null, 28000), null);
});

test("sequence-unmatched or tampered observed-return state cannot resume", async () => {
  const storage = createStorage();
  await createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => "https://checkout.example/modal",
    navigate: () => {},
    planId: "plan_kindreply_jobpack",
    planName: "Job Pack",
    now: () => 1000,
  });
  const firstMount = claimCheckoutReturn(
    storage,
    parseCheckoutReturn("?checkout=success&plan=plan_kindreply_jobpack"),
    2000,
  );
  assert.ok(firstMount.attempt);

  const markerKey = "kindreply_checkout_observed_return";
  const marker = JSON.parse(storage.getItem(markerKey));
  storage.setItem(markerKey, JSON.stringify({ ...marker, sequence: marker.sequence + 1 }));
  assert.equal(claimCheckoutReturn(storage, null, 28000), null);

  storage.setItem(markerKey, JSON.stringify({
    ...marker,
    attempt: {
      ...marker.attempt,
      before: { ...marker.attempt.before, credits: 0 },
    },
  }));
  assert.equal(claimCheckoutReturn(storage, null, 28000), null);
});

test("verification rejects an entitlement increase for another identity", () => {
  assert.equal(detectVerifiedActivation(trustedBefore, {
    ...trustedBefore,
    credits: 14,
    identity: { id: "other-user", email: "other@example.com" },
  }), null);
});

test("return, success, and activation are separately deduped across replay", async () => {
  const storage = createStorage();
  await createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => "https://checkout.example/opaque",
    navigate: () => {},
    planId: "plan_kindreply_pro",
    planName: "KindReply Pro",
    now: () => 1000,
  });
  const signal = parseCheckoutReturn("?checkout=success&plan=plan_kindreply_pro");
  const first = claimCheckoutReturn(storage, signal, 2000);
  const replay = claimCheckoutReturn(storage, signal, 2000);
  assert.equal(first.shouldEmit, true);
  assert.equal(replay.shouldEmit, false);
  assert.deepEqual(claimVerifiedCheckoutEvents(storage, first.attempt), {
    checkoutSuccess: true,
    entitlementActivated: true,
  });
  assert.deepEqual(claimVerifiedCheckoutEvents(storage, replay.attempt), {
    checkoutSuccess: false,
    entitlementActivated: false,
  });
});

test("an unmatched checkout return emits once but never claims verified events", () => {
  const storage = createStorage();
  const signal = parseCheckoutReturn("?checkout=success&plan=plan_kindreply_jobpack");
  const first = claimCheckoutReturn(storage, signal, 1000);
  const replay = claimCheckoutReturn(storage, signal, 1001);
  assert.equal(first.shouldEmit, true);
  assert.equal(replay.shouldEmit, false);
  assert.equal(first.attempt, null);
  assert.equal(replay.attempt, null);
});

test("expired attempts cannot verify a later checkout return", async () => {
  const storage = createStorage();
  await createVerifiedCheckoutRedirect({
    storage,
    getBaseline: async () => trustedBefore,
    createSession: async () => "https://checkout.example/opaque",
    navigate: () => {},
    planId: "plan_kindreply_jobpack",
    planName: "Reply Pack",
    now: () => 1000,
  });
  const claim = claimCheckoutReturn(
    storage,
    parseCheckoutReturn("?checkout=success&plan=plan_kindreply_jobpack"),
    1000 + CHECKOUT_ATTEMPT_TTL_MS + 1,
  );
  assert.equal(claim.attempt, null);
  assert.equal(storage.getItem("kindreply_checkout_attempt"), null);
});

test("subscription activation requires an explicitly authenticated same-identity snapshot", () => {
  assert.deepEqual(detectVerifiedActivation(trustedBefore, {
    authenticated: true,
    credits: 4,
    identity,
    subscription: { status: "active", plan_id: "plan_kindreply_pro", current_period_end: 200 },
  }), { verification_kind: "subscription" });
  assert.equal(detectVerifiedActivation(trustedBefore, null), null);
});

test("checkout analytics properties use a closed privacy allowlist", () => {
  assert.deepEqual(buildCheckoutEventProps({
    plan_id: "plan_kindreply_jobpack",
    plan_name: "Reply Pack",
    verification_kind: "credits",
    credits_added: 10,
    user_id: "user-secret",
    email: "person@example.com",
    auth_token: "bearer-secret",
    payment_id: "payment-secret",
    session_id: "session-secret",
    url: "https://kindreply.co/pricing/?checkout=success",
    query: "checkout=success&email=person@example.com",
  }), {
    plan_id: "plan_kindreply_jobpack",
    plan_name: "Reply Pack",
    verification_kind: "credits",
    credits_added: 10,
  });
});

test("all checkout entrypoints use the shared contract and no analytics bypass remains", async () => {
  const root = path.resolve(new URL("..", import.meta.url).pathname);
  const sources = await Promise.all([
    ...await readSourceTree(path.join(root, "app")),
    ...await readSourceTree(path.join(root, "components")),
    ...await readSourceTree(path.join(root, "lib")),
  ].map(async ([filename, source]) => [path.relative(root, filename), source]));
  const sourceMap = new Map(sources);
  const analyticsSource = sourceMap.get("lib/analytics.ts");
  const modalSource = sourceMap.get("components/BuyCreditsModal.tsx");
  const pricingSource = sourceMap.get("components/PricingClient.tsx");

  assert.match(modalSource, /createVerifiedCheckoutRedirect/);
  assert.match(modalSource, /getTrustedEntitlementSnapshot/);
  assert.match(pricingSource, /createVerifiedCheckoutRedirect/);
  assert.match(pricingSource, /getTrustedEntitlementSnapshot/);
  assert.equal(analyticsSource.includes("trackSubscriptionStarted"), false);
  assert.equal(analyticsSource.includes("trackEntitlementActivated"), false);
  assert.equal(analyticsSource.includes("trackCheckoutSuccess"), false);

  for (const [filename, source] of sources) {
    if (filename !== "lib/analytics.ts") {
      assert.equal(source.includes('trackEvent("Checkout Success"'), false, filename);
      assert.equal(source.includes('trackEvent("Entitlement Activated"'), false, filename);
    }
  }
});
