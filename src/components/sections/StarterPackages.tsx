import Link from "next/link";
import BuyPackageButton from "@/components/BuyPackageButton";
import { STARTER_OFFER, type StarterPackage } from "@/lib/offer";

const darkButton =
  "inline-flex items-center justify-center rounded-full bg-neutral-800 px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-black";

const nextSteps = [
  {
    title: "Enroll",
    text: `Choose your package and check out by ${STARTER_OFFER.deadline}.`,
  },
  {
    title: "We’ll Reach Out",
    text: "We’ll contact you within a day to schedule your first lesson.",
  },
  {
    title: "Begin",
    text: "Have your first lesson right away, or wait until January.",
  },
];

/** The Starter Package cards, each with its own Stripe checkout button. */
export default function StarterPackages({
  packages,
}: {
  packages: StarterPackage[];
}) {
  if (packages.length === 0) return null;

  return (
    <div id="package" className="scroll-mt-6">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/60 sm:text-[13px]">
        New Students &middot; Online or In-Studio
      </p>
      <h2 className="section-title mt-4 font-display font-extrabold uppercase tracking-tight">
        {packages.length > 1 ? `${STARTER_OFFER.name}s` : STARTER_OFFER.name}
      </h2>
      <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-black/60">
        Enroll by {STARTER_OFFER.deadline}
        <br className="sm:hidden" />
        <span aria-hidden="true" className="hidden px-2 sm:inline">
          &middot;
        </span>
        {STARTER_OFFER.starts}
      </p>
      <p className="mt-2 font-display text-lg font-semibold italic text-black/70">
        {STARTER_OFFER.availability}
      </p>

      <ul
        className={`arpeggio mx-auto mt-10 grid gap-6 ${
          packages.length > 1 ? "max-w-3xl sm:grid-cols-2" : "max-w-md"
        }`}
      >
        {packages.map((pkg) => (
          <li
            key={pkg.minutes}
            className={`relative rounded-3xl border px-6 py-10 ${
              pkg.featured && packages.length > 1
                ? "border-black/60"
                : "border-black/15"
            }`}
          >
            {pkg.featured && packages.length > 1 && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-neutral-800 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                Most Popular
              </span>
            )}
            <div className="font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
              {pkg.lessons} &times; {pkg.minutes} Minutes
            </div>
            <p className="mt-2 text-[15px] text-black/70">
              {pkg.lessons} weekly {pkg.minutes}-minute private lessons
            </p>
            <div className="mt-5 flex items-baseline justify-center gap-3">
              <s className="font-display text-xl font-semibold text-black/40">
                ${pkg.regularPrice}
              </s>
              <span className="font-display text-4xl font-bold text-black sm:text-5xl">
                ${pkg.price}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-black/60">
              Save ${pkg.regularPrice - pkg.price}
            </p>
            <div className="mt-8">
              <BuyPackageButton
                href={pkg.paymentUrl}
                value={pkg.price}
                className={darkButton}
              >
                Get Started
              </BuyPackageButton>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs text-black/50">Secure checkout by Stripe</p>

      <h3 className="mt-14 font-display text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
        How It Works
      </h3>
      <ol className="mx-auto mt-8 grid max-w-4xl gap-8 md:grid-cols-3">
        {nextSteps.map((step, i) => (
          <li key={step.title}>
            <div className="font-display text-2xl font-bold text-black/40">
              {i + 1}
            </div>
            <h4 className="mt-1 font-display text-lg font-extrabold uppercase tracking-wide">
              {step.title}
            </h4>
            <p className="mx-auto mt-2 max-w-[16rem] text-[15px] leading-relaxed text-black/75">
              {step.text}
            </p>
          </li>
        ))}
      </ol>

      <p className="mx-auto mt-14 max-w-md text-[15px] leading-relaxed text-black/75 sm:text-base">
        {STARTER_OFFER.guarantee} After your package, lessons continue
        month-to-month at the regular rate.
      </p>
      <p className="mt-6 text-[15px] text-black/70">
        Questions first?{" "}
        <Link href="/contact" className="underline underline-offset-4">
          Send us a message
        </Link>
        .
      </p>
      <p className="mt-2 text-[15px] text-black/70">
        Buying for someone else?{" "}
        <Link href="/gift" className="underline underline-offset-4">
          Give lessons as a gift
        </Link>
        .
      </p>
    </div>
  );
}
