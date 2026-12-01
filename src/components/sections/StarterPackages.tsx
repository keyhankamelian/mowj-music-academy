import Link from "next/link";
import BuyPackageButton from "@/components/BuyPackageButton";
import { STARTER_OFFER, type StarterPackage } from "@/lib/offer";

const darkButton =
  "inline-flex items-center justify-center rounded-full bg-neutral-800 px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-black";

/** "Just $20 more per lesson for 15 more minutes", next to a shorter package. */
function UpgradeNote({
  pkg,
  packages,
}: {
  pkg: StarterPackage;
  packages: StarterPackage[];
}) {
  const shorter = packages
    .filter((p) => p.minutes < pkg.minutes && p.lessons === pkg.lessons)
    .sort((a, b) => b.minutes - a.minutes)[0];
  if (!shorter) return null;
  const perLesson = (pkg.price - shorter.price) / pkg.lessons;
  return (
    <p className="mt-3 text-sm text-black/70">
      Just ${perLesson} more per lesson for {pkg.minutes - shorter.minutes}{" "}
      more minutes
    </p>
  );
}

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
            {pkg.featured && <UpgradeNote pkg={pkg} packages={packages} />}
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

      <p className="mx-auto mt-8 max-w-md text-[15px] leading-relaxed text-black/75 sm:text-base">
        {STARTER_OFFER.guarantee} After your package, lessons continue
        month-to-month at the regular rate.
      </p>
      <p className="mt-4 text-xs text-black/50">Secure checkout by Stripe</p>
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
