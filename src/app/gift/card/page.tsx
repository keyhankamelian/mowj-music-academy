import type { Metadata } from "next";
import Hero from "@/components/Hero";
import GiftCard from "@/components/GiftCard";
import PurchaseTracker from "@/components/PurchaseTracker";

// Stripe redirects here after a gift purchase, with
// ?session_id={CHECKOUT_SESSION_ID}&pkg=<minutes> in the URL.
export const metadata: Metadata = {
  title: "Your Gift Card | Mowj Music Academy",
  description: "Personalize and print your Mowj Music Academy gift card.",
  robots: { index: false, follow: false },
};

export default function GiftCardPage() {
  return (
    <>
      <PurchaseTracker defaultValue={350} />
      <div className="print:hidden">
        <Hero>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/80 sm:text-base">
            Payment Confirmed
          </p>
          <h1 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            Your Gift Is Ready
          </h1>
          <p className="mx-auto mt-10 max-w-2xl text-base font-semibold leading-relaxed text-white/90 sm:text-lg">
            Thank you! Your receipt is on its way by email. Personalize the
            card below and print it or save it as a PDF to give.
          </p>
        </Hero>
      </div>
      <section className="bg-white text-black">
        <GiftCard />
      </section>
    </>
  );
}
