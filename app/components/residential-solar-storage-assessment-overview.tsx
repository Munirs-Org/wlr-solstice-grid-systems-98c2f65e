import Link from "next/link";

const columns = [
  {
    title: "Backup priorities",
    body: "We walk through which circuits matter most during an outage, from refrigeration and lighting to home office equipment, so the storage design reflects how you actually live.",
  },
  {
    title: "Runtime estimates",
    body: "Using your typical consumption patterns, we outline realistic expectations for how long selected loads stay powered, without promising performance figures we have not verified on site.",
  },
];

export default function ResidentialSolarStorageAssessmentOverview() {
  return (
    <section
      id="assessment-scope"
      aria-labelledby="assessment-scope-heading"
      className="bg-[var(--color-surface-alt)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Site Assessment
            </p>
            <h2
              id="assessment-scope-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl"
            >
              What a Site Assessment Covers
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]/80">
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
                    ? "min-w-0 md:pr-8 md:border-r md:border-[var(--color-border)]"
                    : "min-w-0 md:pl-8 border-t border-[var(--color-border)] pt-6 md:border-t-0 md:pt-0"
                }
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  <h3 className="text-lg font-semibold text-[var(--color-foreground)]">
                    {col.title}
                  </h3>
                </div>
                <p className="mt-3 text-base font-normal leading-relaxed text-[var(--color-foreground)]/75">
                  {col.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/site-assessment"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary)] underline underline-offset-4 transition-colors hover:text-[var(--color-primary)]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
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
