"use client";

import Link from "next/link";

export default function WlrTemplatesServiceAreasCta() {
  return (
    <section
      id="area-assessment"
      aria-labelledby="area-assessment-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-[#14161a]/20 px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-2xl">
              <h2
                id="area-assessment-heading"
                className="text-3xl font-semibold tracking-tight text-[#14161a]"
              >
                Start With a Site Assessment
              </h2>
              <p className="mt-3 text-base font-normal leading-relaxed text-[#14161a]/80">
                Tell us about your property in Austin and what you want your
                system to power.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(
                      new CustomEvent("wlr:open-quote", {
                        detail: { mode: "book" },
                      })
                    );
                  }
                }}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/site-assessment"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                View Assessment Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
