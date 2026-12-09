import Link from "next/link";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      aria-labelledby="local-services-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,72px))] max-w-7xl flex-col justify-center px-6 py-20 md:px-12 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Solstice Grid Systems
          </p>
          <h1
            id="local-services-hero-heading"
            className="mt-4 max-w-[18ch] text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl"
          >
            Architectural Solar in Austin
          </h1>
          <p className="mt-5 max-w-[44ch] text-base font-normal leading-relaxed text-[var(--muted-foreground,rgba(237,241,245,0.72))] md:text-lg">
            Custom roof arrays, whole-home battery storage, and EV integration
            designed around your property.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Architectural Solar Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/10 px-5 text-sm font-medium text-[var(--foreground,#edf1f5)] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Learn More
            </Link>
          </div>
          <noscript>
            <p className="mt-4 text-sm text-[var(--muted-foreground,rgba(237,241,245,0.72))]">
              Prefer to reach us directly?{" "}
              <Link
                href="/site-assessment"
                className="font-medium text-[var(--primary)] underline underline-offset-4"
              >
                Request a site assessment
              </Link>
              .
            </p>
          </noscript>
        </div>
      </div>
    </section>
  );
}
