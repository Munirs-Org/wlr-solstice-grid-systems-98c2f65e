import Link from "next/link";

export default function ProjectsCtaBand() {
  return (
    <section
      aria-labelledby="projects-cta-heading"
      className="w-full bg-[var(--primary)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="mb-3 text-sm font-medium text-[#14161a]/80">
              Site Assessment
            </p>
            <h2
              id="projects-cta-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl"
            >
              Start With Your Property
            </h2>
            <p className="mt-4 max-w-[52ch] text-base font-normal leading-relaxed text-[#14161a]/90">
              Bring your roof plans, electrical goals, and backup priorities to
              a site assessment.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              data-open-quote
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 px-5 font-medium transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)] text-[#14161a]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
