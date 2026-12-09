import Link from "next/link";

const areas = [
  { label: "Austin, TX", href: "/service-areas/austin-tx" },
  { label: "West Lake Hills", href: "/service-areas/west-lake-hills" },
  { label: "Round Rock", href: "/service-areas/round-rock" },
  { label: "Cedar Park", href: "/service-areas/cedar-park" },
];

export default function ContactServiceCoverage() {
  return (
    <section
      id="service-coverage"
      aria-labelledby="service-coverage-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="service-coverage-heading"
          className="text-2xl font-semibold text-white md:text-3xl"
        >
          Where We Design and Install
        </h2>
        <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          {areas.map((area, i) => (
            <li key={area.label} className="flex items-center gap-4">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[var(--primary)]"
                />
              )}
              <Link
                href={area.href}
                className="inline-flex items-center gap-2 text-base font-normal text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rounded-sm"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]"
                />
                {area.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link
            href="/service-areas"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium whitespace-nowrap shrink-0 text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
