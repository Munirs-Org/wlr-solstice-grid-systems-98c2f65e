import Link from "next/link";
import { Check } from "lucide-react";

export default function ResidentialSolarStorageHero() {
  return (
    <section
      id="residential-hero"
      aria-labelledby="residential-hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[var(--background)] wlr-bg-editorial-rules"
    >
      <img
        src="/assets/images/residential__hero__background.jpg"
        alt="Solar panels on the front roof of a brick home"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Soft top scrim over the sky only, plus directional contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/70 via-black/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-8 pb-10 md:px-12 md:pt-10 md:pb-12">
        <div className="grid grid-cols-1 content-start gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-sm font-medium text-[var(--primary)]">
              Residential Solar and Storage
            </p>
            <h1
              id="residential-hero-heading"
              className="mt-4 max-w-[16ch] text-balance text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Solar and Storage for Your Home
            </h1>
            <p className="mt-5 max-w-[52ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
              Architectural solar arrays, whole-home battery storage, and EV
              charging designed around your home.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "Custom roof-integrated array layouts",
                "Whole-home lithium battery backup",
                "EV charging and microgrid integration",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-normal text-white/90"
                >
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--primary)]"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote="Residential Site Assessment"
                data-quote-mode="book"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/site-assessment"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Explore Site Assessments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
