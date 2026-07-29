"use client";

import { useEffect } from "react";
import { useAnalytics } from "@/lib/analytics";
import { useAuth } from "@/lib/AuthContext";
import {
  claimCheckoutReturn,
  claimVerifiedCheckoutEvents,
  isVerifiedCheckoutComplete,
  parseCheckoutReturn,
} from "@/lib/postCheckoutVerification";

const activeVerificationAttempts = new Set<number>();
const cleanupPaths = new Set(["/cover-letter-writer", "/salary-negotiation-generator"]);

export default function PostCheckoutTracker() {
  const { user, token, verifyCheckoutActivation } = useAuth();
  const {
    trackCheckoutReturn,
    trackVerifiedCheckoutEvents,
  } = useAnalytics();

  useEffect(() => {
    const signal = parseCheckoutReturn(window.location.search);
    const claim = claimCheckoutReturn(window.sessionStorage, signal);
    if (!claim) return;

    if (claim.shouldEmit) trackCheckoutReturn(claim.plan);

    const cleanupTimer = signal && cleanupPaths.has(window.location.pathname.replace(/\/$/, ""))
      ? setTimeout(() => {
          const url = new URL(window.location.href);
          url.searchParams.delete("checkout");
          url.searchParams.delete("plan");
          url.searchParams.delete("plan_id");
          window.history.replaceState({}, "", url.toString());
        }, 25000)
      : null;

    const attempt = claim.attempt;
    if (
      attempt
      && user
      && token
      && !isVerifiedCheckoutComplete(window.sessionStorage, attempt)
      && !activeVerificationAttempts.has(attempt.sequence)
    ) {
      activeVerificationAttempts.add(attempt.sequence);
      void verifyCheckoutActivation(attempt.before)
        .then((activation) => {
          if (!activation) return;
          const claims = claimVerifiedCheckoutEvents(window.sessionStorage, attempt);
          trackVerifiedCheckoutEvents(attempt.plan_id, attempt.plan_name, activation, claims);
        })
        .finally(() => {
          activeVerificationAttempts.delete(attempt.sequence);
        });
    }

    return () => {
      if (cleanupTimer) clearTimeout(cleanupTimer);
    };
  }, [
    user,
    token,
    verifyCheckoutActivation,
    trackCheckoutReturn,
    trackVerifiedCheckoutEvents,
  ]);

  return null;
}
