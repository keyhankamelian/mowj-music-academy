"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Link that always scrolls to an in-page section ("#package"), even when the
 * URL already ends in that hash, which a plain hash link ignores. Other hrefs
 * behave like a normal Link.
 */
export default function ScrollLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (!href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", href);
      }}
    >
      {children}
    </a>
  );
}
