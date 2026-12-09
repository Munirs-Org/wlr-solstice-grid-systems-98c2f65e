import { Check } from "lucide-react";

export default function ContactHero() {
  return (
    <section
      className="relative overflow-hidden bg-[var(--background)] wlr-bg-studio-glow"
      aria-labelledby="contact-hero-heading"
    >
      <div className="relative flex min-h-[calc(100svh-var(--site-header-height,72px))] items-start">
        <div className="absolute inset-0">
          <img
            src="/assets/images/contact__hero__background.jpg"
            alt="Solstice Grid Systems hero"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/80">
              Architectural solar and storage in Austin
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-3 max-w-[16ch] text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-6xl"
            >
              Contact Solstice Grid Systems
            </h1>
            <p className="mt-4 max-w-md text-base font-normal text-white/90 md:text-lg">
              Tell us about your property and what you want from solar, battery
              backup, or EV charging.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "Site assessments across Austin, TX and nearby areas",
                "Solar, battery backup, and EV charging in one plan",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm text-white/90"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Site Assessment"
                data-quote-mode="book"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Book a Site Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
