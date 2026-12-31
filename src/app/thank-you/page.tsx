import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";

// Where the lead form sends people after a successful submit.
export const metadata: Metadata = {
  title: "Thank You | Mowj Music Academy",
  description: "Your message has been sent.",
  robots: { index: false, follow: false },
};

const steps = [
  {
    title: "We’ll reach out within a day",
    text: "Keyhan will text or call you from 310-694-7875 to say hello and answer any questions.",
  },
  {
    title: "Pick your lesson time",
    text: "Together we’ll find a weekly lesson day and time that works for you.",
  },
  {
    title: "Your first lesson",
    text: "In-studio students get the Echo Park studio address. Online students get a Zoom link.",
  },
];

export default function ThankYou() {
  return (
    <>
      <Hero>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/80 sm:text-base">
          Message Sent
        </p>
        <h1 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          Thank You
        </h1>
        <p className="mx-auto mt-10 max-w-2xl text-base font-semibold leading-relaxed text-white/90 sm:text-lg">
          We&rsquo;ve received your message and can&rsquo;t wait to start
          making music with you.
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
            Can&rsquo;t wait? Text or call{" "}
            <a href="tel:+13106947875" className="underline underline-offset-4">
              310-694-7875
            </a>
            . In the meantime, take a look at our{" "}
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
