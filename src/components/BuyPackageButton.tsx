"use client";

import type { ReactNode } from "react";
import { reportMetaInitiateCheckout } from "@/lib/metaPixel";

/**
 * Link to the Stripe Payment Link. On click it passes the ad that brought the
 * visitor (utm_content, else utm_campaign) to Stripe as client_reference_id,
 * so each payment in Stripe shows which ad it came from.
 */
export default function BuyPackageButton({
  href,
  value,
  className,
  children,
}: {
  href: string;
  value: number;
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    reportMetaInitiateCheckout(value);

    const params = new URLSearchParams(window.location.search);
    const source = params.get("utm_content") || params.get("utm_campaign");
    if (!source) return;

    // Stripe allows letters, numbers, dashes and underscores, up to 200 chars.
    const ref = source.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 200);
    const url = new URL(href);
    url.searchParams.set("client_reference_id", ref);
    event.currentTarget.href = url.toString();
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
