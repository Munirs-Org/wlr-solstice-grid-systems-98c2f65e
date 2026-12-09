import Link from "next/link";

export default function CommercialMicrogridsHero() {
  return (
    <section
      aria-labelledby="commercial-hero-heading"
      className="wlr-bg-editorial-rules relative isolate overflow-hidden bg-[var(--background)]"
    >
      {/* Full-bleed background photo */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/assets/images/commercial__hero__background.jpg"
          alt="Commercial rooftop solar array installed by Solstice Grid Systems"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Directional contrast scrim: solid at the left edge, fading toward the subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
        />
        {/* Fade the dark sky into the ground tone at the top edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#101317] to-transparent"
        />
      </div>

      <div className="mx-auto flex min-h-[78svh] w-full max-w-7xl items-center px-6 pb-16 pt-32 md:px-12 md:pb-20 md:pt-40">
        <div className="relative z-10 max-w-2xl text-left">
          <p className="text-sm font-medium uppercase tracking-wide text-white/80">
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
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
