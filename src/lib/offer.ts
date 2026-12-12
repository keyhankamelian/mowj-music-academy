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
  /**
   * Stripe Payment Link for buying this package as a gift (redirects to
   * /gift/card). A package without one isn't offered as a gift.
   */
  giftPaymentUrl: string;
  /** Highlighted as the most popular choice. */
  featured?: boolean;
};

export const STARTER_OFFER = {
  name: "Starter Package",
  /** Last day to enroll, as shown on the site. */
  deadline: "December 31",
  /** When lessons can begin, as shown on the site. */
  starts: "Start now or in January",
  availability: "Limited spots available",
  guarantee:
    "Should your first lesson not feel right, the remaining three are refunded.",
  endsAt: new Date("2027-01-01T00:00:00-08:00"),
};

const PACKAGES: StarterPackage[] = [
  {
    lessons: 4,
    minutes: 30,
    price: 270,
    regularPrice: 320,
    paymentUrl: "https://buy.stripe.com/3cI00idLo4c2fFW7fPaZi01",
    giftPaymentUrl: "https://buy.stripe.com/6oUcN44aO9wmbpGfMlaZi03",
  },
  {
    lessons: 4,
    minutes: 45,
    price: 350,
    regularPrice: 420,
    paymentUrl: "https://buy.stripe.com/dRm00i0YC9wmfFWeIhaZi00",
    giftPaymentUrl: "https://buy.stripe.com/dRmdR8cHk8sigK0as1aZi04",
    featured: true,
  },
];

/** Packages on sale now (empty once the offer has ended). */
export function activeStarterPackages(now = new Date()): StarterPackage[] {
  if (now >= STARTER_OFFER.endsAt) return [];
  return PACKAGES.filter((pkg) => pkg.paymentUrl);
}

/**
 * Something that can be bought as a gift. `key` is what Stripe's redirect
 * passes as ?pkg= ("single", "30" or "45").
 */
export type GiftOption = {
  key: string;
  lessons: number;
  minutes: number;
  price: number;
  /** Regular price, shown struck through when it's a discount. */
  regularPrice?: number;
  paymentUrl: string;
  note?: string;
};

/** One gifted lesson at the regular rate; it counts toward a package. */
const SINGLE_LESSON_GIFT: GiftOption = {
  key: "single",
  lessons: 1,
  minutes: 45,
  price: 105,
  paymentUrl: "https://buy.stripe.com/4gM28q8r4dMC2Ta2ZzaZi02",
  note: "Counts toward a Starter Package if they want to keep going.",
};

function allGiftOptions(): GiftOption[] {
  return [
    SINGLE_LESSON_GIFT,
    ...PACKAGES.map((pkg) => ({
      key: String(pkg.minutes),
      lessons: pkg.lessons,
      minutes: pkg.minutes,
      price: pkg.price,
      regularPrice: pkg.regularPrice,
      paymentUrl: pkg.giftPaymentUrl,
    })),
  ];
}

/** Gifts on sale now (empty once the offer ends). */
export function activeGiftOptions(now = new Date()): GiftOption[] {
  if (now >= STARTER_OFFER.endsAt) return [];
  return allGiftOptions().filter((gift) => gift.paymentUrl);
}

/** The gift with this ?pkg= key, if any. */
export function giftOptionByKey(key: string | null) {
  return allGiftOptions().find((gift) => gift.key === key);
}

/** Amount of a purchase from Stripe's ?pkg= value, for Purchase tracking. */
export function purchaseValueFor(key: string | null): number | undefined {
  return giftOptionByKey(key)?.price;
}


/** Hero headline, e.g. "Starter Package · 4 Lessons From $270". */
export function starterOfferHeadline(packages: StarterPackage[]) {
  const from = Math.min(...packages.map((pkg) => pkg.price));
  const lessons = packages[0]?.lessons ?? 4;
  const lead = packages.length > 1 ? "From" : "for";
  return `${STARTER_OFFER.name} · ${lessons} Lessons ${lead} $${from}`;
}
