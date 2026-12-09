import Link from "next/link";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      aria-labelledby="service-areas-hero-heading"
      className="relative w-full overflow-hidden bg-[var(--background)] wlr-bg-studio-glow"
    >
      {/* Full-bleed CSS backdrop: warm directional glow fading toward the lower edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 78% 8%, rgba(242,163,60,0.16) 0%, rgba(242,163,60,0.05) 38%, rgba(16,19,23,0) 68%), linear-gradient(to bottom, rgba(23,27,32,0.85) 0%, rgba(16,19,23,0.4) 55%, rgba(16,19,23,1) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10"
      />

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-center px-6 pb-20 pt-8 md:min-h-[100svh] md:px-12 md:pb-24 md:pt-10">
        <p className="text-sm font-medium tracking-wide text-[var(--primary)]">
          Solstice Grid Systems
        </p>
        <h1
          id="service-areas-hero-heading"
          className="mt-4 max-w-[22ch] text-balance text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl"
        >
          Architectural Solar in Austin
        </h1>
        <p className="mt-5 max-w-[48ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)] md:text-lg">
          Custom solar roof arrays, whole-home battery storage, and EV charging
          integration for properties in Austin, West Lake Hills, Round Rock, and
          Cedar Park.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-open-quote="Site Assessment"
            data-quote-mode="book"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Book a Site Assessment
          </button>
          <Link
            href="/site-assessment"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            What an Assessment Covers
          </Link>
        </div>
      </div>
    </section>
  );
}
