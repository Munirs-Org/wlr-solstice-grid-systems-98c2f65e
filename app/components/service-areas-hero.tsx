import { Check } from "lucide-react";

export default function ServiceAreasHero() {
  return (
    <section
      id="service-areas-hero"
      className="wlr-bg-editorial-rules relative flex min-h-[calc(100svh-var(--site-header-height,72px))] items-center overflow-hidden bg-[var(--background)] pt-8 pb-0 md:pt-12"
    >
      <img
        src="/assets/images/contact__hero__background.jpg"
        alt="Solstice Grid Systems hero"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl text-left">
          <p className="mb-4 text-sm font-medium tracking-wide text-[var(--primary)]">
            Solstice Grid Systems
          </p>
          <h1 className="min-w-0 max-w-[16ch] text-balance text-[clamp(1.75rem,7.5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-white">
            Architectural Solar Service Areas
          </h1>
          <p className="mt-5 max-w-[38ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
            We design solar, battery storage, and EV microgrid systems in
            Austin, West Lake Hills, Round Rock, and Cedar Park.
          </p>
          <ul className="mt-6 space-y-2">
            {[
              "Architectural solar roof arrays",
              "Whole-home battery storage",
              "EV microgrid integration",
            ].map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm font-medium text-white/90"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
            <a
              href="/site-assessment"
              className="inline-flex h-10 items-center rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
