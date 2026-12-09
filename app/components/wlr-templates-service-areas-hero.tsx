import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesServiceAreasHero() {
  const city = "Austin";

  return (
    <section
      aria-labelledby="service-areas-hero-heading"
      className="wlr-bg-studio-glow relative overflow-hidden bg-[var(--background)] pt-8 pb-20 md:pt-10 md:pb-24"
    >
      {/* Full-bleed CSS backdrop: warm studio glow fading toward the lower edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 85% 0%, rgba(242,163,60,0.16) 0%, rgba(242,163,60,0.05) 38%, rgba(16,19,23,0) 68%), radial-gradient(90% 70% at 0% 100%, rgba(31,36,43,0.9) 0%, rgba(16,19,23,0) 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{
          background: "linear-gradient(to bottom, rgba(16,19,23,0) 0%, #101317 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-full md:col-span-9">
            <p className="text-sm font-medium tracking-wide text-[var(--primary)]">
              Solstice Grid Systems
            </p>
            <h1
              id="service-areas-hero-heading"
              className="mt-4 max-w-[22ch] text-balance text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl"
            >
              Architectural Solar in {city}
            </h1>
            <p className="mt-5 max-w-[48ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)] md:text-lg">
              Custom solar roof arrays, whole-home battery storage, and EV
              charging integration for properties in {city}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote="Site Assessment"
                data-quote-mode="book"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/site-assessment"
                className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
              >
                How Assessments Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
