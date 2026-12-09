import Link from "next/link";

export default function WlrTemplatesResidentialSolutionsHero() {
  return (
    <section
      aria-labelledby="residential-solutions-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_20%,rgba(242,163,60,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl items-center px-6 py-20 md:px-12 md:py-24">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-sm font-medium text-[var(--primary)]">
              Residential solar
            </p>
            <h1
              id="residential-solutions-hero-heading"
              className="mt-4 max-w-[13ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl"
            >
              Architectural Solar Arrays
            </h1>
            <p className="mt-5 max-w-[42ch] text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground)] md:text-lg">
              Custom roof-mounted solar designed around your home&apos;s
              architecture and how you use energy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote="Architectural Solar Arrays"
                data-quote-mode="book"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/site-assessment"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
