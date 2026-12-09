import Link from "next/link";

export default function SiteAssessmentCta() {
  return (
    <section
      id="assessment-final-cta"
      aria-labelledby="assessment-final-cta-heading"
      className="w-full bg-[var(--primary)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <h2
              id="assessment-final-cta-heading"
              className="text-3xl font-semibold tracking-tight text-[#14161a]"
            >
              Ready to Assess Your Property?
            </h2>
            <p className="mt-3 text-base font-normal leading-relaxed text-[#14161a]/80">
              Request a visit in Austin, West Lake Hills, Round Rock, or Cedar Park.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-haspopup="dialog"
              data-open-quote
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
