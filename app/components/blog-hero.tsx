import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      id="blog-hero"
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-64px)] items-end overflow-hidden bg-[var(--background)] pt-6 md:pt-8"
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
        {/* Top-weighted scrim over the sky, fading before the roof line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-3/4 bg-gradient-to-b from-[#101317]/90 via-[#101317]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101317] to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 md:px-12 md:pb-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#f2a33c]">
            Solstice Grid Systems
          </p>
          <h1
            id="blog-hero-heading"
            className="mt-4 max-w-[15ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl"
          >
            Architectural Solar Blog
          </h1>
          <p className="mt-5 max-w-[46ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
            Practical advice for Austin property owners planning roof arrays,
            battery backup, or EV charging.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/15 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101317]"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
