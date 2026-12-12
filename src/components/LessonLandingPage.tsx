import type { ReactNode } from "react";
import Hero from "@/components/Hero";
import ScrollLink from "@/components/ScrollLink";
import Reveal from "@/components/Reveal";
import LessonRates, { type LessonFormat } from "@/components/sections/LessonRates";
import Media from "@/components/sections/Media";
import MeetInstructor from "@/components/sections/MeetInstructor";
import Testimonials from "@/components/sections/Testimonials";
import WhyMowj from "@/components/sections/WhyMowj";
import {
  activeStarterPackages,
  STARTER_OFFER,
  starterOfferHeadline,
} from "@/lib/offer";

/**
 * Ad landing page (/lessons/*). Leads with the Starter Packages, which are
 * bought directly through Stripe; questions go to the contact page.
 */
type LessonLandingPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: { title: string; text: string }[];
  /** Optional section shown between Why Mowj and the rates. */
  details?: ReactNode;
  /** Which format's rates to show. */
  format: LessonFormat;
};

const darkButton =
  "inline-flex items-center justify-center rounded-full bg-neutral-800 px-12 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-black";

export default function LessonLandingPage({
  eyebrow,
  title,
  intro,
  highlights,
  details,
  format,
}: LessonLandingPageProps) {
  // Pages using this template set `revalidate`, so the offer ends on time.
  const packages = activeStarterPackages();
  const cta = packages.length
    ? { href: "#package", label: "Get Started" }
    : { href: "/contact", label: "Get In Touch" };

  return (
    <>
      <Hero>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/80 sm:text-base">
          {eyebrow}
        </p>
        <h1 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-10 max-w-2xl text-base font-semibold leading-relaxed text-white/90 sm:text-lg">
          {intro}
        </p>
        <p className="mt-10 font-display text-xl font-bold sm:text-2xl">
          {packages.length
            ? starterOfferHeadline(packages)
            : "Now Enrolling · Limited Spots"}
        </p>
        {packages.length > 0 && (
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
            Enroll by {STARTER_OFFER.deadline}
            <br />
            {STARTER_OFFER.starts}
            <br />
            {STARTER_OFFER.availability}
          </p>
        )}
        <div className="mt-12">
          <ScrollLink href={cta.href} className="pill-btn">
            {cta.label}
          </ScrollLink>
        </div>
      </Hero>

      <Reveal>
        <section className="bg-white text-black">
          <div className="arpeggio mx-auto grid max-w-6xl gap-12 px-6 pt-16 text-center md:grid-cols-3 md:pt-24">
            {highlights.map((item) => (
              <div key={item.title}>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-black/75">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <MeetInstructor />
      </Reveal>

      <Reveal>
        <WhyMowj />
      </Reveal>

      {details && <Reveal>{details}</Reveal>}

      <Reveal>
        <LessonRates format={format} starterPackages={packages} />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>

      {/* For visitors who keep scrolling to hear more before buying. */}
      <Reveal>
        <Media />
        <div className="bg-white pb-20 text-center md:pb-28">
          <ScrollLink href={cta.href} className={darkButton}>
            {cta.label}
          </ScrollLink>
        </div>
      </Reveal>
    </>
  );
}
