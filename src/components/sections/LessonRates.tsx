import StarterPackages from "@/components/sections/StarterPackages";
import type { StarterPackage } from "@/lib/offer";

export type LessonFormat = "in-studio" | "online";

const LESSONS_PER_MONTH = 4;

/**
 * Per-lesson prices in USD. A missing price means that length isn't offered
 * in that format.
 */
export const rates: {
  minutes: number;
  length: string;
  prices: Partial<Record<LessonFormat, number>>;
}[] = [
  {
    minutes: 30,
    length: "30 Minute Lesson",
    prices: { "in-studio": 80, online: 80 },
  },
  {
    minutes: 45,
    length: "45 Minute Lesson",
    prices: { "in-studio": 105, online: 105 },
  },
  { minutes: 60, length: "60 Minute Lesson", prices: { "in-studio": 130 } },
];

/** Lesson options as "30 Minute Lesson ($80)" for the lead form. */
export function lessonLengthOptions(format: LessonFormat) {
  return rates
    .filter((rate) => rate.prices[format] !== undefined)
    .map((rate) => `${rate.length} ($${rate.prices[format]})`);
}

const priceClass =
  "font-display text-[1.375rem] font-semibold text-black/75 sm:text-[1.6rem]";
const labelClass =
  "text-xs font-semibold uppercase tracking-[0.2em] text-black/60 sm:text-[13px]";
const itemTitleClass =
  "font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl";

export default function LessonRates({
  format,
  starterPackages = [],
}: {
  /** Show one format's rates (landing pages). Omit to show both. */
  format?: LessonFormat;
  /** New-student packages shown above the rates, while they're offered. */
  starterPackages?: StarterPackage[];
}) {
  const formats: LessonFormat[] = format ? [format] : ["in-studio", "online"];

  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center md:py-24">
        {starterPackages.length > 0 && (
          <div className="mb-20 md:mb-28">
            <StarterPackages packages={starterPackages} />
          </div>
        )}

        <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
          Lesson Rates
        </h2>
        {!format && (
          <p className="mt-4 flex flex-col items-center gap-1 text-sm font-semibold uppercase tracking-wide text-black/70 sm:flex-row sm:justify-center sm:gap-0 sm:text-base">
            <span>Online (US &amp; Canada)</span>
            <span aria-hidden="true" className="hidden px-2 sm:inline">
              &middot;
            </span>
            <span>In-Studio (Echo Park, Los Angeles)</span>
          </p>
        )}

        <ul className="arpeggio mx-auto mt-12 max-w-md space-y-8">
          {rates
            .filter((rate) => formats.some((f) => rate.prices[f] !== undefined))
            .map((rate) => {
              const offered = formats.filter(
                (f) => rate.prices[f] !== undefined,
              );
              // Online and in-studio cost the same, so show one price.
              const price = rate.prices[offered[0]];
              return (
                <li key={rate.length}>
                  <div className={itemTitleClass}>{rate.length}</div>
                  <div className="mt-1 flex items-baseline justify-center gap-2.5">
                    <span className={priceClass}>${price}</span>
                    <span className={labelClass}>per lesson</span>
                  </div>
                </li>
              );
            })}
        </ul>

        <div className="mt-16 space-y-4 text-[15px] leading-relaxed text-black/75 sm:text-base">
          <p>
            Lessons are billed monthly, based on {LESSONS_PER_MONTH} weekly
            lessons per month.
          </p>
          {!format && <p>60-minute lessons are available in-studio only.</p>}
          <p className="italic">All Rates in USD.</p>
        </div>
      </div>
    </section>
  );
}
