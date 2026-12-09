import Link from "next/link";

export default function AboutConversionBand() {
  return (
    <section
      id="assessment"
      aria-labelledby="about-conversion-heading"
      className="wlr-bg-editorial-rules bg-[var(--accent)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--accent-foreground)]/80">
            Site Assessment
          </p>
          <h2
            id="about-conversion-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-[var(--accent-foreground)] md:text-4xl"
          >
            Start With the Property
          </h2>
          <p className="max-w-[58ch] text-base font-normal leading-relaxed text-[var(--accent-foreground)]">
            Plan a site assessment in Austin, West Lake Hills, Round Rock, or
            Cedar Park.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote
              data-open-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 bg-transparent px-5 font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
