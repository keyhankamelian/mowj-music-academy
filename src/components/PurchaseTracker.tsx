"use client";

import { useEffect } from "react";
import { reportMetaPurchase } from "@/lib/metaPixel";
import { reportPurchase } from "@/lib/gtag";

/**
 * Fires the Purchase conversion on the page Stripe redirects to after payment.
 * It only fires when Stripe's checkout session id is in the URL, and only once
 * per session, so visiting or reloading the page doesn't count a sale.
 */
export default function PurchaseTracker({ value }: { value: number }) {
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get(
      "session_id",
    );
    if (!sessionId?.startsWith("cs_")) return;

    const key = `mowj-purchase-${sessionId}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {
      // Storage unavailable (private mode): still report this once.
    }

    // Tracking scripts load after hydration, so give them a moment.
    const timer = window.setTimeout(() => {
      reportMetaPurchase(value, sessionId);
      reportPurchase(value, sessionId);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [value]);

  return null;
}
