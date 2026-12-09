"use client";

import { useEffect } from "react";

export default function WlrTemplatesServiceAreasCta() {
  useEffect(() => {
    // no-op: quote modal is mounted globally by the root layout
  }, []);

  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  };

  return (
    <section
      aria-labelledby="service-areas-cta-heading"
      className="w-full bg-[var(--primary)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-[#14161a]/20 px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h2
                id="service-areas-cta-heading"
                className="text-3xl font-semibold tracking-tight text-[#14161a]"
              >
                Start With a Site Assessment
              </h2>
              <p className="mt-3 max-w-xl text-base font-normal leading-relaxed text-[#14161a]/90">
                Tell us about your property in Austin and what you want your
                system to power.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openQuote}
                data-open-quote
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Book a Site Assessment
              </button>
              <a
                href="/contact"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/40 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
