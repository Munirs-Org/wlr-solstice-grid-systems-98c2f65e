import Link from "next/link";

const columns = [
  {
    title: "Backup priorities",
    body: "We walk through which circuits matter most during an outage, from refrigeration and lighting to home office equipment, so the storage design reflects how you actually live.",
  },
  {
    title: "Runtime estimates",
    body: "Using your typical consumption patterns, we outline realistic expectations for how long selected loads stay powered, without promising performance figures we have not measured.",
  },
];

export default function ResidentialSolarStorageAssessmentOverview() {
  return (
    <section
      id="assessment-scope"
      aria-labelledby="assessment-scope-heading"
      className="bg-[var(--color-surface-alt,#1f242b)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg,14px)] border border-[var(--color-border,#2e3238)] bg-[var(--color-surface,#171b20)] p-6 md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--color-primary,#f2a33c)]">
              Site Assessment
            </p>
            <h2
              id="assessment-scope-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink,#edf1f5)] md:text-4xl"
            >
              What a Site Assessment Covers
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#c3cad3]">
              Discuss your roof, existing electrical setup, and what you want to
              keep running during an outage.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 md:gap-8">
            {columns.map((col, i) => (
              <div
                key={col.title}
                className={
                  i === 0
                    ? "min-w-0 md:pr-8 md:border-r md:border-[var(--color-border,#2e3238)]"
                    : "min-w-0 md:pl-8"
                }
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary,#f2a33c)]"
                  />
                  <h3 className="text-lg font-semibold text-[var(--color-ink,#edf1f5)]">
                    {col.title}
                  </h3>
                </div>
                <p className="mt-3 text-base font-normal leading-relaxed text-[#c3cad3]">
                  {col.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-[var(--color-border,#2e3238)] pt-6 md:mt-12">
            <Link
              href="/site-assessment"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary,#f2a33c)] underline underline-offset-4 transition-colors hover:text-[#f7bd6e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f2a33c)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface,#171b20)]"
            >
              View Site Assessment Details
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
