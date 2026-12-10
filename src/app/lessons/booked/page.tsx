import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import PurchaseTracker from "@/components/PurchaseTracker";

// Stripe redirects here after a Starter Package payment, with
// ?session_id={CHECKOUT_SESSION_ID}&pkg=<minutes> in the URL.
export const metadata: Metadata = {
  title: "You're Booked | Mowj Music Academy",
  description: "Your Starter Package is confirmed.",
  robots: { index: false, follow: false },
};

const PACKAGE_VALUE = 350;

const steps = [
  {
    title: "Check your email",
    text: "Stripe has sent your receipt to the email you used at checkout.",
  },
  {
    title: "We’ll text you within a day",
    text: "Keyhan will reach out from 310-694-7875 to set your weekly lesson day and time, starting now or in January.",
  },
  {
    title: "Your first lesson",
    text: "Online lessons get a Zoom link. In-studio lessons get the Echo Park studio address.",
  },
];

export default function Booked() {
  return (
    <>
      <PurchaseTracker defaultValue={PACKAGE_VALUE} />
      <Hero>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/80 sm:text-base">
          Payment Confirmed
        </p>
        <h1 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          You&rsquo;re In
        </h1>
        <p className="mx-auto mt-10 max-w-2xl text-base font-semibold leading-relaxed text-white/90 sm:text-lg">
          Thank you for booking your Starter Package. We can&rsquo;t wait to
          start making music with you.
        </p>
      </Hero>

      <section className="bg-white text-black">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center md:py-24">
          <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
            What Happens Next
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title}>
                <div className="font-display text-3xl font-bold text-black/40">
                  {i + 1}
                </div>
                <h3 className="mt-2 font-display text-xl font-extrabold uppercase tracking-wide">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-black/75">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-16 max-w-xl text-[15px] leading-relaxed text-black/70 sm:text-base">
            Questions before then? Text or call 310-694-7875. You can also read
            our{" "}
            <Link href="/policies" className="underline underline-offset-4">
              Studio Policies
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
