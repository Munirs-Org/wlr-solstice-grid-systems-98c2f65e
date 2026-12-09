import Link from "next/link";

const areas = [
  { name: "Austin, TX", href: "/service-areas/austin-tx" },
  { name: "West Lake Hills", href: "/service-areas/west-lake-hills" },
  { name: "Round Rock", href: "/service-areas/round-rock" },
  { name: "Cedar Park", href: "/service-areas/cedar-park" },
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

        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          {areas.map((area, i) => (
            <li key={area.name} className="flex items-center gap-6">
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]"
                />
                <Link
                  href={area.href}
                  className="text-base font-normal text-[var(--foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  {area.name}
                </Link>
              </span>
              {i < areas.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-px w-8 bg-[var(--border)] sm:block"
                />
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href="/service-areas"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium whitespace-nowrap text-[var(--accent-contrast,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
