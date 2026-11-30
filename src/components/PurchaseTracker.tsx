"use client";

import { useEffect } from "react";
import { reportMetaPurchase } from "@/lib/metaPixel";
import { reportPurchase } from "@/lib/gtag";
import { starterPackagePrice } from "@/lib/offer";

/**
 * Fires the Purchase conversion on the page Stripe redirects to after payment.
 * It only fires when Stripe's checkout session id is in the URL, and only once
 * per session, so visiting or reloading the page doesn't count a sale.
 *
 * Each Payment Link's redirect adds &pkg=<minutes> so the right amount is
 * reported; without it, `defaultValue` is used.
 */
export default function PurchaseTracker({
  defaultValue,
}: {
  defaultValue: number;
}) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (!sessionId?.startsWith("cs_")) return;

    const value =
      starterPackagePrice(Number(params.get("pkg"))) ?? defaultValue;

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
  }, [defaultValue]);

  return null;
}
