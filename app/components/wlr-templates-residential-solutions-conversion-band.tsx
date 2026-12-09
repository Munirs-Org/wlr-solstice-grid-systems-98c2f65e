"use client";

import Link from "next/link";

export default function WlrTemplatesResidentialSolutionsConversionBand() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      aria-labelledby="residential-solutions-cta-heading"
      className="w-full bg-[var(--primary)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2
              id="residential-solutions-cta-heading"
              className="text-3xl font-semibold tracking-tight text-[#14161a]"
            >
              Start With Your Property
            </h2>
            <p className="mt-3 max-w-xl text-base font-normal leading-relaxed text-[#14161a]/80">
              Talk with Solstice Grid Systems about what fits your home and
              energy goals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
