import Link from "next/link";

export default function CommercialMicrogridsHero() {
  return (
    <section
      aria-labelledby="commercial-hero-heading"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[100svh] items-stretch overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed background photo */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/commercial__hero__background.jpg"
          alt="Commercial rooftop solar array installed by Solstice Grid Systems"
          width={1920}
          height={1080}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
        {/* Directional contrast scrim: dark upper/left edge fading toward the subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#101317]/90 to-transparent"
        />
      </div>

      {/* Copy aligned to the shared left gutter */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-6 pb-16 pt-28 md:px-12 md:pt-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#f2a33c]">
            Solstice Grid Systems · Austin, TX
          </p>
          <h1
            id="commercial-hero-heading"
            className="mt-4 max-w-[16ch] text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Commercial Solar and Battery Storage
          </h1>
          <p className="mt-5 max-w-[42ch] text-pretty text-base font-normal leading-relaxed text-white/90 md:text-lg">
            We design solar, battery storage, and microgrid systems around how
            your Austin-area property operates.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Commercial Solar and Battery Storage"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              What an Assessment Covers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
