import Link from "next/link";
import type { ReactNode } from "react";
import type { LessonFormat } from "@/components/sections/LessonRates";

/**
 * Common questions from new students. Answers follow the Studio Policies
 * (/policies); keep the two in step when either changes.
 */
type Question = {
  q: string;
  a: ReactNode;
  /** Only shown on this format's page (pages showing both formats show all). */
  only?: LessonFormat;
};

const questions: Question[] = [
  {
    q: "Who are lessons for?",
    a: "Kids, teens and adults, from complete beginners to advanced pianists, and adults coming back to the piano after years away. Lessons cover classical, jazz, pop and contemporary styles, plus theory, improvisation and composition.",
  },
  {
    q: "I’ve never played before. Is that okay?",
    a: "Absolutely. Many students start from zero. Every lesson is built around where you are now, your goals and the music you love.",
  },
  {
    q: "Do I need a piano at home?",
    a: "You’ll need an instrument to practice on between lessons: an acoustic piano, or an 88-key keyboard with full-size weighted keys. Not sure what to buy? Ask before you purchase and we’ll point you to a good fit for your budget.",
  },
  {
    q: "Where is the studio?",
    a: "In Echo Park, Los Angeles, close to Silver Lake, Los Feliz, Downtown LA and Highland Park, with plenty of street parking nearby. The address is shared when you book your first lesson.",
    only: "in-studio",
  },
  {
    q: "What do I need for online lessons?",
    a: "A laptop, tablet or phone with Zoom and a stable internet connection, set up so your hands and the keyboard are clearly visible. Lessons are available anywhere in the US and Canada.",
    only: "online",
  },
  {
    q: "How does billing work?",
    a: "Lessons are month-to-month, with one lesson per week at your chosen length. Tuition is billed monthly by Zelle, Venmo or PayPal. Your first month is prorated from your start date, and there’s no registration fee or deposit.",
  },
  {
    q: "What if I need to miss a lesson?",
    a: "Cancel at least 48 hours ahead and you’ll get a make-up lesson within 4 weeks, online or in-studio. If you’re sick or something comes up last minute, let us know and we’ll work something out.",
  },
  {
    q: "Is there a long-term commitment?",
    a: "No. Lessons are month-to-month. If you decide to stop, just give 30 days’ notice by text or email.",
  },
  {
    q: "Can parents sit in on lessons?",
    a: "Yes, parents are always welcome to sit in, in-studio or online. We’ll keep you updated on assignments and progress so you can support practice at home.",
  },
  {
    q: "What happens after I fill out the form?",
    a: "We’ll text or call you within a day to answer any questions and find a weekly lesson day and time that works for you.",
  },
];

export default function Faq({ format }: { format?: LessonFormat }) {
  const shown = questions.filter((item) => !item.only || !format || item.only === format);

  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <h2 className="section-title text-center font-display font-extrabold uppercase tracking-tight">
          Questions
        </h2>
        <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
          {shown.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-bold sm:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="text-2xl font-normal text-black/50 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 text-base leading-relaxed text-black/75 sm:text-lg">
                {item.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-[15px] text-black/70 sm:text-base">
          More details are in our{" "}
          <Link href="/policies" className="underline underline-offset-4">
            Studio Policies
          </Link>
          , or text or call{" "}
          <a href="tel:+13106947875" className="underline underline-offset-4">
            310-694-7875
          </a>
          .
        </p>
      </div>
    </section>
  );
}
