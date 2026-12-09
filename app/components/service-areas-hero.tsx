import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServiceAreasHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative flex min-h-[calc(100svh-var(--site-header-height,72px))] items-center overflow-hidden bg-[var(--background)]"
      aria-labelledby="service-areas-hero-heading"
    >
      <img
        src="/assets/images/contact__hero__background.jpg"
        alt="Solstice Grid Systems hero"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Directional scrim over the sky, fading before the roof reveal */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-8 pb-0 md:px-12 md:pt-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-white/80">
            Solstice Grid Systems
          </p>
          <h1
            id="service-areas-hero-heading"
            className="mt-4 min-w-0 max-w-[16ch] text-balance text-[clamp(1.75rem,7.5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-white"
          >
            Architectural Solar Service Areas
          </h1>
          <p className="mt-5 max-w-[38ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
            We design solar, battery storage, and EV microgrid systems in
            Austin, West Lake Hills, Round Rock, and Cedar Park.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
            >
              Book a Site Assessment
              <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/20 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
