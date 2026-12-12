import Link from "next/link";
import Hero from "@/components/Hero";
import {
  activeStarterPackages,
  STARTER_OFFER,
  starterOfferHeadline,
} from "@/lib/offer";

// Re-render hourly so the Starter Package ends on its own.
export const revalidate = 3600;

export default function Home() {
  const packages = activeStarterPackages();
  return (
    <Hero>
      <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
        Mowj Music Academy
      </h1>

      <p className="mt-16 font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
        Private Piano Lessons
      </p>

      <div className="mt-10 space-y-5 text-balance font-display text-xl font-bold uppercase tracking-wide sm:text-2xl">
        <p>Online (US &amp; Canada)</p>
        <p>In-Studio (Echo Park, Los Angeles)</p>
      </div>

      {packages.length ? (
        <>
          <p className="mx-auto mt-14 max-w-xl font-display text-xl font-bold sm:text-2xl">
            {starterOfferHeadline(packages)}
          </p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
            Enroll by {STARTER_OFFER.deadline}
            <br />
            {STARTER_OFFER.starts}
            <br />
            {STARTER_OFFER.availability}
          </p>
        </>
      ) : (
        <p className="mx-auto mt-14 max-w-xl text-base font-semibold text-white/90 sm:text-lg">
          Now Enrolling. Limited Spots Available
        </p>
      )}

      <div className="mt-12">
        <Link
          href={packages.length ? "/piano-lessons#package" : "/piano-lessons"}
          className="pill-btn"
        >
          {packages.length ? "Get Started" : "Learn More"}
        </Link>
      </div>

      <p className="mt-8 text-sm font-semibold text-white/80">
        <Link href="/gift" className="underline underline-offset-4">
          Give piano lessons as a gift
        </Link>
      </p>
    </Hero>
  );
}
