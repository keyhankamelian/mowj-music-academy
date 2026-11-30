/**
 * New-student Starter Package. Pages that show it set `revalidate`, so it
 * disappears on its own within the hour after it ends; no redeploy needed.
 */
export type StarterPackage = {
  name: string;
  lessons: number;
  minutes: number;
  price: number;
  /** What the same lessons cost at the regular rate. */
  regularPrice: number;
  /** Last day to enroll, as shown on the site. */
  deadline: string;
  guarantee: string;
  /**
   * Checkout link (Stripe or PayPal). While empty, Buy buttons scroll to the
   * lead form instead.
   */
  paymentUrl: string;
  endsAt: Date;
};

const STARTER_PACKAGE: StarterPackage = {
  name: "Starter Package",
  lessons: 4,
  minutes: 45,
  price: 350,
  regularPrice: 420,
  deadline: "December 31",
  guarantee:
    "If your first lesson isn’t the right fit, we’ll refund the other 3.",
  paymentUrl: "https://buy.stripe.com/dRm00i0YC9wmfFWeIhaZi00",
  endsAt: new Date("2027-01-01T00:00:00-08:00"),
};

/** The Starter Package, or null once enrollment has closed. */
export function activeStarterPackage(now = new Date()): StarterPackage | null {
  return now < STARTER_PACKAGE.endsAt ? STARTER_PACKAGE : null;
}

/** Form option label, e.g. "Starter Package: 4 × 45-min lessons ($350)". */
export function starterPackageOption(pkg: StarterPackage) {
  return `${pkg.name}: ${pkg.lessons} × ${pkg.minutes}-min lessons ($${pkg.price})`;
}
