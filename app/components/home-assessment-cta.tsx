"use client";

import Link from "next/link";

export default function HomeAssessmentCta() {
  return (
    <section
      id="start-with-property"
      aria-labelledby="start-with-property-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-[#14161a]/15 bg-[var(--accent)] px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div className="min-w-0">
              <p className="mb-2 text-sm font-medium text-[#14161a]/80">
                Site Assessment
              </p>
              <h2
                id="start-with-property-heading"
                className="text-balance text-3xl font-semibold tracking-tight text-[#14161a] md:text-4xl"
              >
                Start With the Property
              </h2>
              <p className="mt-3 max-w-xl text-base font-normal leading-relaxed text-[#14161a]/85">
                Tell us about your roof and what you want to power. A site
                assessment gives you a clear read on orientation, shading, and
                the right system size before any design work begins.
              </p>
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "book" },
                    })
                  );
                }}
                className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Book a Site Assessment
              </button>
              <Link
                href="/contact"
                className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 bg-transparent px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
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
