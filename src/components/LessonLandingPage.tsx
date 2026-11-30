import type { ReactNode } from "react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import LessonRates, {
  lessonLengthOptions,
  type LessonFormat,
} from "@/components/sections/LessonRates";
import Media from "@/components/sections/Media";
import MeetInstructor from "@/components/sections/MeetInstructor";
import Testimonials from "@/components/sections/Testimonials";
import WhyMowj from "@/components/sections/WhyMowj";
import { activeStarterPackage } from "@/lib/offer";

/**
 * Ad landing page (/lessons/*): pricing up front and the lead form inline, so
 * visitors never have to leave the page to sign up.
 */
type LessonLandingPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: { title: string; text: string }[];
  /** Optional section shown between Why Mowj and the rates. */
  details?: ReactNode;
  /** Which format's rates and lesson lengths to show. */
  format: LessonFormat;
  /** Saved with each lead, e.g. "In-Studio (Echo Park)". */
  lessonFormat: string;
  bookText: string;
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
  lessonFormat,
  bookText,
}: LessonLandingPageProps) {
  // Pages using this template set `revalidate`, so the package ends on time.
  const pkg = activeStarterPackage();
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
          {pkg
            ? `${pkg.name} \u00b7 ${pkg.lessons} Lessons for $${pkg.price}`
            : "Now Enrolling \u00b7 Limited Spots"}
        </p>
        {pkg && (
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
            Through {pkg.deadline}
          </p>
        )}
        <div className="mt-12">
          <a href={pkg ? "#package" : "#book"} className="pill-btn">
            {pkg ? "See the Starter Package" : "Book Your Lessons"}
          </a>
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
        <LessonRates format={format} starterPackage={pkg} />
      </Reveal>

      <section id="book" className="scroll-mt-6 bg-white text-black">
        <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
          <div className="text-center">
            <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
              Book Your Lessons
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-black/80 sm:text-lg">
              {bookText}
            </p>
          </div>
          <div className="mt-12">
            <ContactForm
              lessonFormat={lessonFormat}
              lessonLengths={lessonLengthOptions(format, pkg)}
            />
          </div>
        </div>
      </section>

      <Reveal>
        <Testimonials />
      </Reveal>

      {/* For visitors who keep scrolling to hear more before signing up. */}
      <Reveal>
        <Media />
        <div className="bg-white pb-20 text-center md:pb-28">
          <a href={pkg ? "#package" : "#book"} className={darkButton}>
            {pkg ? "See the Starter Package" : "Book Your Lessons"}
          </a>
        </div>
      </Reveal>
    </>
  );
}
