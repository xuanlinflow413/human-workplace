"use client";

import { useCallback } from "react";
import {
  buildCheckoutEventProps,
  CHECKOUT_RETURN_EVENT,
  type VerifiedActivation,
} from "@/lib/postCheckoutVerification";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
  }
}

type PlausibleEvent =
  | "CTA Click"
  | "Login Start"
  | "Checkout Start"
  | typeof CHECKOUT_RETURN_EVENT
  | "Checkout Success"
  | "Entitlement Activated"
  | "Generate Click"
  | "Regenerate Click"
  | "Generate Success"
  | "Copy Success";

type EventProps = Record<string, string | number | boolean | null | undefined>;

export function trackEvent(event: PlausibleEvent, props: EventProps = {}) {
  if (typeof window !== "undefined" && window.plausible) {
    window.plausible(event, { props });
  }
}

export function useAnalytics() {
  const trackCtaClick = useCallback((cta: string, location: string, extraProps: EventProps = {}) => {
    trackEvent("CTA Click", { cta, location, ...extraProps });
  }, []);

  const trackLoginStart = useCallback((location: string) => {
    trackEvent("Login Start", { location });
  }, []);

  const trackLoginClicked = useCallback((location: string) => {
    trackLoginStart(location);
  }, [trackLoginStart]);

  const trackGenerateClicked = useCallback((tool: string, hasJd: boolean) => {
    trackEvent("Generate Click", { tool, has_jd: hasJd });
  }, []);

  const trackRegenerateClicked = useCallback((tool: string) => {
    trackEvent("Regenerate Click", { tool });
  }, []);

  const trackGenerateSuccess = useCallback((props: EventProps) => {
    trackEvent("Generate Success", props);
  }, []);

  const trackCopySuccess = useCallback((props: EventProps) => {
    trackEvent("Copy Success", props);
  }, []);

  const trackBuyCreditsClicked = useCallback((location: string, planId?: string) => {
    trackCtaClick("buy_credits", location, { plan_id: planId });
  }, [trackCtaClick]);

  const trackCheckoutStarted = useCallback((planId: string, planName: string, price: string, location = "pricing") => {
    trackEvent("Checkout Start", { plan_id: planId, plan_name: planName, price, location });
  }, []);

  const trackCheckoutReturn = useCallback((props: Record<string, unknown>) => {
    trackEvent(CHECKOUT_RETURN_EVENT, buildCheckoutEventProps(props));
  }, []);

  const trackVerifiedCheckoutEvents = useCallback((
    planId: string,
    planName: string,
    activation: VerifiedActivation,
    claims: { checkoutSuccess: boolean; entitlementActivated: boolean },
  ) => {
    const props = buildCheckoutEventProps({
      plan_id: planId,
      plan_name: planName,
      verification_kind: activation.verification_kind,
      credits_added: activation.credits_added,
    });
    if (claims.checkoutSuccess) trackEvent("Checkout Success", props);
    if (claims.entitlementActivated) trackEvent("Entitlement Activated", props);
  }, []);

  return {
    trackCtaClick,
    trackLoginStart,
    trackLoginClicked,
    trackGenerateClicked,
    trackRegenerateClicked,
    trackGenerateSuccess,
    trackCopySuccess,
    trackBuyCreditsClicked,
    trackCheckoutStarted,
    trackCheckoutReturn,
    trackVerifiedCheckoutEvents,
  };
}
