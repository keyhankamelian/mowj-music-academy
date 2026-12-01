import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import ScrollLink from "@/components/ScrollLink";
import Reveal from "@/components/Reveal";
import BuyPackageButton from "@/components/BuyPackageButton";
import MeetInstructor from "@/components/sections/MeetInstructor";
import Testimonials from "@/components/sections/Testimonials";
import { activeGiftOptions, STARTER_OFFER } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Gift Piano Lessons | Mowj Music Academy",
  description:
    "Give private piano lessons as a gift: online anywhere in the US and Canada, or in-studio in Echo Park, Los Angeles. Includes a printable gift card.",
};

// Re-render hourly so gift sales end with the Starter Package offer.
export const revalidate = 3600;

const darkButton =
  "inline-flex items-center justify-center rounded-full bg-neutral-800 px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-black";

const steps = [
  {
    title: "Choose a gift",
    text: "Pick a single lesson or a 4-lesson package and check out securely.",
  },
  {
    title: "Print the gift card",
    text: "Right after checkout, add their name and a message, then print it or save it as a PDF.",
  },
  {
    title: "They book their lessons",
    text: "They text us their gift code to set a weekly time, online or in-studio.",
  },
];

const details = [
  "For pianists and composers of all ages and levels, from first-time beginners to returning players.",
  "Lessons can be online anywhere in the US & Canada, or in-studio in Echo Park, Los Angeles.",
  "Gift cards don’t expire.",
  "For packages: if the first lesson isn’t the right fit, we’ll refund the other 3 lessons to you.",
];

export default function GiftPage() {
  const packages = activeGiftOptions();
  const fromPrice = packages.length
    ? Math.min(...packages.map((pkg) => pkg.price))
    : null;

  return (
    <>
      <Hero>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/80 sm:text-base">
          Holiday Gift &middot; Online or In-Studio
        </p>
        <h1 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          Give the Gift of Music
        </h1>
        <p className="mx-auto mt-10 max-w-2xl text-base font-semibold leading-relaxed text-white/90 sm:text-lg">
          Private piano lessons for someone you love: a child, a partner, a
          parent, or the friend who&rsquo;s always wanted to play.
        </p>
        {fromPrice !== null && (
          <>
            <p className="mt-10 font-display text-xl font-bold sm:text-2xl">
              Gift Lessons From ${fromPrice}
            </p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
              Through {STARTER_OFFER.deadline}
            </p>
          </>
        )}
        <div className="mt-12">
          <ScrollLink
            href={packages.length ? "#gift" : "/contact"}
            className="pill-btn"
          >
            {packages.length ? "Choose a Gift" : "Get In Touch"}
          </ScrollLink>
        </div>
      </Hero>

      <section id="gift" className="scroll-mt-6 bg-white text-black">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center md:py-24">
          <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
            Choose a Gift
          </h2>

          {packages.length ? (
            <ul
              className={`arpeggio mx-auto mt-12 grid gap-6 ${
                packages.length > 2
                  ? "max-w-5xl md:grid-cols-3"
                  : packages.length > 1
                    ? "max-w-3xl sm:grid-cols-2"
                    : "max-w-md"
              }`}
            >
              {packages.map((pkg) => (
                <li
                  key={pkg.key}
                  className="flex flex-col rounded-3xl border border-black/15 px-6 py-10"
                >
                  <div className="font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
                    {pkg.lessons === 1
                      ? "A Single Lesson"
                      : `${pkg.lessons} \u00d7 ${pkg.minutes} Minutes`}
                  </div>
                  <p className="mt-2 text-[15px] text-black/70">
                    {pkg.lessons === 1
                      ? `One ${pkg.minutes}-minute private lesson`
                      : `${pkg.lessons} weekly ${pkg.minutes}-minute private lessons`}
                  </p>
                  <div className="mt-5 flex items-baseline justify-center gap-3">
                    {pkg.regularPrice && (
                      <s className="font-display text-xl font-semibold text-black/40">
                        ${pkg.regularPrice}
                      </s>
                    )}
                    <span className="font-display text-4xl font-bold text-black sm:text-5xl">
                      ${pkg.price}
                    </span>
                  </div>
                  {pkg.note && (
                    <p className="mt-3 text-sm text-black/70">{pkg.note}</p>
                  )}
                  <div className="mt-auto pt-8">
                    <BuyPackageButton
                      href={pkg.paymentUrl}
                      value={pkg.price}
                      className={darkButton}
                    >
                      Give This Gift
                    </BuyPackageButton>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mx-auto mt-8 max-w-md text-black/75">
              Gift packages are coming soon. In the meantime,{" "}
              <Link href="/contact" className="underline underline-offset-4">
                send us a message
              </Link>{" "}
              and we&rsquo;ll set one up for you.
            </p>
          )}
          <p className="mt-6 text-xs text-black/50">Secure checkout by Stripe</p>

          <h2 className="section-title mt-24 font-display font-extrabold uppercase tracking-tight">
            How It Works
          </h2>
          <ol className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3">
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

          <ul className="mx-auto mt-16 max-w-xl space-y-3 text-[15px] leading-relaxed text-black/75 sm:text-base">
            {details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <Reveal>
        <MeetInstructor />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>
    </>
  );
}
