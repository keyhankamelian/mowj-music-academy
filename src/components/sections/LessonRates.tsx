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
    prices: { "in-studio": 80, online: 60 },
  },
  {
    minutes: 45,
    length: "45 Minute Lesson",
    prices: { "in-studio": 105, online: 85 },
  },
  { minutes: 60, length: "60 Minute Lesson", prices: { "in-studio": 130 } },
];

/** Ways for new online students to start, shown on the online landing page. */
export const onlineStarterOffers = [
  {
    title: "Trial Lesson",
    detail: "One 30-minute lesson",
    price: 50,
  },
  {
    title: "First Month",
    detail: `${LESSONS_PER_MONTH} weekly 30-minute lessons`,
    price: 200,
  },
];

const formatLabels: Record<LessonFormat, string> = {
  "in-studio": "In-Studio",
  online: "Online",
};

/** Lesson rate options as "30 Minute Lesson ($80)" for the lead form. */
export function lessonLengthOptions(format: LessonFormat) {
  const lengths = rates
    .filter((rate) => rate.prices[format] !== undefined)
    .map((rate) => `${rate.length} ($${rate.prices[format]})`);
  if (format !== "online") return lengths;
  return [
    ...onlineStarterOffers.map((o) => `${o.title}: ${o.detail} ($${o.price})`),
    ...lengths,
  ];
}

const priceClass =
  "font-display text-[1.375rem] font-semibold text-black/75 sm:text-[1.6rem]";
const labelClass =
  "text-xs font-semibold uppercase tracking-[0.2em] text-black/60 sm:text-[13px]";
const itemTitleClass =
  "font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl";

export default function LessonRates({
  format,
}: {
  /** Show one format's rates (landing pages). Omit to show both. */
  format?: LessonFormat;
}) {
  const formats: LessonFormat[] = format ? [format] : ["in-studio", "online"];
  const regularOnline30 = rates[0].prices.online ?? 0;

  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center md:py-24">
        {format === "online" && (
          <div className="mb-20 md:mb-28">
            <h2 className="section-title font-display font-extrabold uppercase tracking-tight">
              Get Started
            </h2>
            <ul className="arpeggio mx-auto mt-12 grid max-w-2xl gap-6 sm:grid-cols-2">
              {onlineStarterOffers.map((offer) => (
                <li
                  key={offer.title}
                  className="rounded-2xl border border-black/15 px-6 py-8"
                >
                  <div className={itemTitleClass}>{offer.title}</div>
                  <p className="mt-2 text-[15px] text-black/70">
                    {offer.detail}
                  </p>
                  <div className={`mt-4 ${priceClass}`}>${offer.price}</div>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">
              After your first month, lessons continue at the regular rate of $
              {regularOnline30} per 30-minute lesson, billed monthly.
            </p>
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
              return (
                <li key={rate.length}>
                  <div className={itemTitleClass}>{rate.length}</div>
                  <div className="mt-1 flex flex-wrap items-baseline justify-center gap-x-8 gap-y-1">
                    {offered.map((f) => (
                      <div key={f} className="flex items-baseline gap-2.5">
                        <span className={priceClass}>${rate.prices[f]}</span>
                        <span className={labelClass}>
                          {format || offered.length === 1
                            ? "per lesson"
                            : formatLabels[f]}
                        </span>
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
        </ul>

        <div className="mt-16 space-y-4 text-[15px] leading-relaxed text-black/75 sm:text-base">
          <p>
            {!format && "Rates are per lesson. "}Lessons are billed monthly,
            based on {LESSONS_PER_MONTH} weekly lessons per month.
          </p>
          {!format && <p>60-minute lessons are available in-studio only.</p>}
          <p className="italic">All Rates in USD.</p>
        </div>
      </div>
    </section>
  );
}
