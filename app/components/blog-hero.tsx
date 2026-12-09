import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      id="blog-hero"
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-64px)] flex-col justify-end overflow-hidden bg-[var(--background)] pt-6 md:pt-8 pb-0"
    >
      {/* Full-bleed background photograph */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/assets/images/contact__hero__background.jpg"
          alt="Solstice Grid Systems hero"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Top-weighted scrim over the sky only, fading before the roofline */}
        <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="relative z-10 max-w-2xl pb-16 md:pb-24">
          <p className="text-sm font-medium text-[var(--primary)]">
            Solstice Grid Systems
          </p>
          <h1
            id="blog-hero-heading"
            className="mt-3 max-w-[15ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl"
          >
            Architectural Solar Blog
          </h1>
          <p className="mt-4 max-w-[46ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
            Practical advice for Austin property owners planning roof arrays,
            battery backup, or EV charging.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-11 min-h-[44px] items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-11 min-h-[44px] items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
