import Link from "next/link";

export default function BlogCta() {
  return (
    <section
      id="book-site-assessment"
      aria-labelledby="blog-cta-heading"
      className="w-full bg-[var(--primary)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-[#14161a]/15 bg-[var(--primary)] px-6 py-12 md:px-12 md:py-16">
          <h2
            id="blog-cta-heading"
            className="max-w-[28ch] text-balance text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl"
          >
            Bring your questions to a site assessment
          </h2>
          <p className="max-w-[55ch] text-base font-normal leading-relaxed text-[#14161a]/85">
            Discuss your roof, backup priorities, and charging plans with
            Solstice Grid Systems.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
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
