import Link from "next/link";
import { ArrowRight } from "lucide-react";

const areas = [
  { name: "Austin, TX", href: "/service-areas/austin-tx" },
  { name: "West Lake Hills", href: "/service-areas/west-lake-hills" },
  { name: "Round Rock", href: "/service-areas/round-rock" },
  { name: "Cedar Park", href: "/service-areas/cedar-park" },
];

export default function HomeServiceAreaBand() {
  return (
    <section
      aria-labelledby="service-areas-heading"
      className="w-full bg-[var(--color-surface-alt,#1f242b)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 text-center">
        <p className="text-sm font-medium text-[var(--color-primary,#f2a33c)]">
          Service Areas
        </p>
        <h2
          id="service-areas-heading"
          className="mt-3 text-balance text-3xl md:text-4xl font-semibold tracking-tight text-[var(--color-ink,#edf1f5)]"
        >
          Where We Design and Install
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base font-normal leading-relaxed text-[#edf1f5]/70">
          Architectural solar and storage systems designed for properties across
          the greater Austin region.
        </p>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-4 md:divide-x md:divide-[var(--color-border,#2e3238)]">
          {areas.map((area) => (
            <li key={area.name} className="min-w-0 px-2">
              <Link
                href={area.href}
                className="group inline-flex flex-col items-center gap-1 rounded-[var(--radius-md,10px)] px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f2a33c)]"
              >
                <span className="text-base font-medium text-[var(--color-ink,#edf1f5)] group-hover:text-[var(--color-primary,#f2a33c)] transition-colors">
                  {area.name}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-border,#2e3238)] md:hidden"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary,#f2a33c)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#f2a33c)] rounded-[var(--radius-sm,6px)]"
          >
            View Service Areas
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
