import assert from "node:assert/strict";
import test from "node:test";
import {
  buildCopySuccessProps,
  buildGenerateSuccessProps,
  commitAfterSuccess,
  copyWithFallback,
  createSuccessSignal,
} from "../lib/replyFunnel.ts";

test("generate success uses only the closed privacy allowlist", () => {
  const props = buildGenerateSuccessProps({
    tool: "case_workbench", scenario: "refund", channel: "email", tone: "professional",
    language: "English", risk: "medium", outputType: "private_and_public",
    message: "customer input must never leave the browser event", policy: "private policy",
    orderAmount: "USD 79.00", error: "free text",
  });
  assert.deepEqual(props, {
    route: "customer_support", tool: "case_workbench", scenario: "refund", channel: "email",
    tone: "professional", language: "English", risk: "medium", result: "success",
    output_type: "private_and_public",
  });
});

test("unknown required enums prevent an event", () => {
  assert.equal(buildGenerateSuccessProps({ tool: "support_reply", tone: "user supplied tone", outputType: "reply" }), null);
  assert.equal(buildCopySuccessProps({ tool: "other_tool", outputType: "reply" }), null);
});

test("unknown optional values are omitted instead of forwarded", () => {
  assert.deepEqual(buildCopySuccessProps({
    tool: "case_workbench", scenario: "user supplied scenario", channel: "chat",
    language: "user supplied language", outputType: "private_reply",
  }), {
    route: "customer_support", tool: "case_workbench", channel: "chat", result: "success",
    output_type: "private_reply",
  });
});

test("a success signal fires once even when committed repeatedly", () => {
  let events = 0;
  const signal = createSuccessSignal(() => { events += 1; });
  assert.equal(signal.commit(), true);
  assert.equal(signal.commit(), false);
  assert.equal(signal.hasFired(), true);
  assert.equal(events, 1);
});

test("failed operations do not emit success", async () => {
  let events = 0;
  const signal = createSuccessSignal(() => { events += 1; });
  await assert.rejects(commitAfterSuccess(async () => { throw new Error("clipboard denied"); }, signal));
  assert.equal(events, 0);
  assert.equal(signal.hasFired(), false);
});

test("successful operations emit once after completion", async () => {
  const order = [];
  const signal = createSuccessSignal(() => { order.push("event"); });
  assert.equal(await commitAfterSuccess(async () => { order.push("operation"); }, signal), true);
  assert.equal(await commitAfterSuccess(async () => { order.push("operation-again"); }, signal), false);
  assert.deepEqual(order, ["operation", "event", "operation-again"]);
});

test("copy fallback must explicitly report success", async () => {
  await assert.rejects(copyWithFallback(async () => { throw new Error("clipboard denied"); }, () => false), /Copy failed/);
  let fallbackCalls = 0;
  await copyWithFallback(async () => { throw new Error("clipboard denied"); }, () => { fallbackCalls += 1; return true; });
  assert.equal(fallbackCalls, 1);
});
