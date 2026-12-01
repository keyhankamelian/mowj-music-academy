"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { starterPackageByMinutes } from "@/lib/offer";

const inputClass =
  "mt-2 block w-full rounded-lg border border-black/20 bg-white px-4 py-3 text-base text-black outline-none focus:border-black/60";
const labelClass = "block text-sm font-semibold text-black/80";

/**
 * Personalize-and-print gift card shown after a gift checkout. The gift code
 * comes from Stripe's checkout session id, so each card is unique and can be
 * matched to its payment in Stripe.
 */
export default function GiftCard() {
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const session = params.get("session_id");
    if (session?.startsWith("cs_")) {
      const tail = session.slice(-8).toUpperCase();
      setCode(`MOWJ-${tail.slice(0, 4)}-${tail.slice(4)}`);
    }
    const pkg = starterPackageByMinutes(Number(params.get("pkg")));
    if (pkg) setMinutes(pkg.minutes);
  }, []);

  const pkg = minutes ? starterPackageByMinutes(minutes) : undefined;
  const lessonLine = pkg
    ? `${pkg.lessons} Private ${pkg.minutes}-Minute Piano Lessons`
    : "4 Private Piano Lessons";

  return (
    <div className="mx-auto grid max-w-5xl items-start gap-12 px-6 py-16 md:grid-cols-[1fr_1.3fr] md:py-24 print:block print:p-0">
      {/* Personalize */}
      <div className="print:hidden">
        <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight">
          Personalize Your Card
        </h2>
        <p className="mt-3 text-black/70">
          Add their name and a note, then print it or save it as a PDF.
        </p>
        <div className="mt-8 space-y-5">
          <label className={labelClass}>
            To
            <input
              className={inputClass}
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Their name"
              maxLength={60}
            />
          </label>
          <label className={labelClass}>
            From
            <input
              className={inputClass}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Your name"
              maxLength={60}
            />
          </label>
          <label className={labelClass}>
            Message (optional)
            <textarea
              className={`${inputClass} min-h-28`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Happy holidays! Time to finally learn that song."
              maxLength={240}
            />
          </label>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-neutral-800 px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-black"
        >
          Print or Save as PDF
        </button>
        <p className="mt-4 text-sm text-black/60">
          On a phone, choose Print, then Save to Files or Share.
        </p>
      </div>

      {/* The card */}
      <div
        className="relative overflow-hidden rounded-3xl bg-neutral-950 px-8 py-12 text-center text-white shadow-xl sm:px-12 print:rounded-none print:shadow-none"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <img
          src="/images/logo.webp"
          alt="Mowj Music Academy"
          className="mx-auto h-20 w-auto"
        />
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.35em] text-white/70">
          A Gift of Music
        </p>
        <p className="mt-6 font-display text-4xl font-bold sm:text-5xl">
          {to ? `For ${to}` : "For You"}
        </p>
        <p className="mt-6 font-display text-xl font-semibold uppercase tracking-wide sm:text-2xl">
          {lessonLine}
        </p>
        <p className="mt-2 text-sm text-white/70">
          Online or in-studio in Echo Park, Los Angeles
        </p>
        {message && (
          <p className="mx-auto mt-8 max-w-sm font-display text-xl italic leading-snug text-white/90">
            &ldquo;{message}&rdquo;
          </p>
        )}
        {from && (
          <p className="mt-4 text-sm uppercase tracking-[0.2em] text-white/70">
            From {from}
          </p>
        )}
        <div className="mx-auto mt-10 h-px w-16 bg-white/30" />
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-white/60">
          Gift Code
        </p>
        <p className="mt-2 font-mono text-lg tracking-widest">
          {code ?? "MOWJ-XXXX-XXXX"}
        </p>
        <p className="mx-auto mt-6 max-w-xs text-sm leading-relaxed text-white/75">
          To book your first lesson, text your gift code to 310-694-7875.
        </p>
        <p className="mt-2 text-xs text-white/50">mowjmusicacademy.com</p>
      </div>
    </div>
  );
}
