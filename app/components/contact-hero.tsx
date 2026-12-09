import { Check } from "lucide-react";

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="relative isolate w-full overflow-hidden bg-[var(--background)]"
    >
      <div className="relative flex min-h-[calc(100svh-var(--site-header-height,72px))] items-start">
        <img
          src="/assets/images/contact__hero__background.jpg"
          alt="Modern Austin home with an architectural solar roof array under a dark evening sky"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Restrained top scrim: dark sky zone only, fades before the roofline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-[#101317]/95 via-[#101317]/70 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 md:px-12 md:py-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--primary)]">
              Solstice Grid Systems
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
            <ul className="mt-5 space-y-2">
              {[
                "Site assessments across Austin, TX and nearby areas",
                "Solar, storage, and EV charging in one plan",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm text-white/85 md:text-base"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote="Site Assessment"
                data-quote-mode="book"
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--accent-contrast,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Book a Site Assessment
              </button>
              <a
                href="/site-assessment"
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/15 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                How Assessments Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
