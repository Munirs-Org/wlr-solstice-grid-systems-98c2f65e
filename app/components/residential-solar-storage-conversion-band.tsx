"use client";

import Link from "next/link";

export default function ResidentialSolarStorageConversionBand() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
      );
    }
  };

  return (
    <section
      id="assessment-cta"
      aria-labelledby="assessment-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-[#14161a]/30 bg-[var(--accent)] px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#14161a]/80">
                Residential solar and storage
              </p>
              <h2
                id="assessment-cta-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#14161a]"
              >
                Start With a Site Assessment
              </h2>
              <p className="mt-3 text-base font-normal leading-relaxed text-[#14161a]/85">
                Talk through solar, storage, and EV charging options for your
                Austin-area home.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openQuote}
                data-open-quote
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/40 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
