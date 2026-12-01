/**
 * New-student Starter Packages. Pages that show them set `revalidate`, so
 * they disappear on their own within the hour after the offer ends; no
 * redeploy needed.
 */
export type StarterPackage = {
  lessons: number;
  minutes: number;
  price: number;
  /** What the same lessons cost at the regular rate. */
  regularPrice: number;
  /** Stripe Payment Link. A package without one isn't shown. */
  paymentUrl: string;
  /** Highlighted as the most popular choice. */
  featured?: boolean;
};

export const STARTER_OFFER = {
  name: "Starter Package",
  /** Last day to enroll, as shown on the site. */
  deadline: "December 31",
  guarantee:
    "If your first lesson isn’t the right fit, we’ll refund the other 3.",
  endsAt: new Date("2027-01-01T00:00:00-08:00"),
};

const PACKAGES: StarterPackage[] = [
  {
    lessons: 4,
    minutes: 30,
    price: 250,
    regularPrice: 320,
    paymentUrl: "https://buy.stripe.com/3cI00idLo4c2fFW7fPaZi01",
  },
  {
    lessons: 4,
    minutes: 45,
    price: 350,
    regularPrice: 420,
    paymentUrl: "https://buy.stripe.com/dRm00i0YC9wmfFWeIhaZi00",
    featured: true,
  },
];

/** Packages on sale now (empty once the offer has ended). */
export function activeStarterPackages(now = new Date()): StarterPackage[] {
  if (now >= STARTER_OFFER.endsAt) return [];
  return PACKAGES.filter((pkg) => pkg.paymentUrl);
}

/** Price of the package with this lesson length, for Purchase tracking. */
export function starterPackagePrice(minutes: number): number | undefined {
  return PACKAGES.find((pkg) => pkg.minutes === minutes)?.price;
}

/** Hero headline, e.g. "Starter Package · 4 Lessons From $250". */
export function starterOfferHeadline(packages: StarterPackage[]) {
  const from = Math.min(...packages.map((pkg) => pkg.price));
  const lessons = packages[0]?.lessons ?? 4;
  const lead = packages.length > 1 ? "From" : "for";
  return `${STARTER_OFFER.name} · ${lessons} Lessons ${lead} $${from}`;
}
