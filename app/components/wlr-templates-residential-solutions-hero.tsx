import Link from "next/link";

export default function WlrTemplatesResidentialSolutionsHero() {
  return (
    <section
      id="solution-hero"
      aria-labelledby="solution-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)]"
    >
      {/* Decorative studio glow surface (hidden from assistive tech) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-[#f2a33c]/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#f2a33c]/5 blur-[100px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[#2e3238]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-center px-6 py-20 md:px-12 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#f2a33c]">
            Residential solar
          </p>
          <h1
            id="solution-hero-heading"
            className="mt-4 max-w-[13ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl"
          >
            Architectural Solar Arrays
          </h1>
          <p className="mt-5 max-w-[42ch] text-pretty text-base font-normal leading-relaxed text-[#edf1f5]/80 md:text-lg">
            Custom roof-mounted solar designed around your home&apos;s
            architecture and how you use energy.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Architectural Solar Arrays"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[#edf1f5] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
