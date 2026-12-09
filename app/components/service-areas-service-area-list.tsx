import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

const coverageRows = [
  {
    city: "Austin, TX",
    href: "/service-areas/austin-tx",
    description:
      "Our home market. Architectural solar arrays, whole-home battery storage, and EV microgrid integration designed for Austin's mix of modern and mid-century homes.",
  },
  {
    city: "West Lake Hills",
    href: "/service-areas/west-lake-hills",
    description:
      "Custom roof-integrated arrays planned around hillside lots, mature tree cover, and the architectural standards of West Lake Hills properties.",
  },
  {
    city: "Round Rock",
    href: "/service-areas/round-rock",
    description:
      "Residential solar and storage installations for Round Rock's growing neighborhoods, from new construction to established family homes.",
  },
  {
    city: "Cedar Park",
    href: "/service-areas/cedar-park",
    description:
      "Solar-plus-storage systems sized for Cedar Park households, including EV-ready microgrid integration and whole-home battery backup.",
  },
];

export default function ServiceAreasServiceAreaList() {
  return (
    <section
      id="covered-cities"
      aria-labelledby="covered-cities-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-[var(--primary)]">
          Coverage
        </p>
        <h2
          id="covered-cities-heading"
          className="mt-2 text-balance text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
        >
          Explore Architectural Solar Service Areas
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)]">
          Solstice Grid Systems designs and installs architectural solar and
          battery storage across the greater Austin region. Each area page
          outlines how we plan around local roofs, permitting, and utility
          interconnection.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4">
          {coverageRows.map((row) => (
            <li key={row.city}>
              <Link
                href={row.href}
                aria-label={`Learn more about solar and storage in ${row.city}`}
                className="group flex min-w-0 flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]/40 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none md:flex-row md:items-center md:justify-between md:gap-8"
              >
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">
                    {row.city}
                  </h3>
                  <p className="mt-1 min-w-0 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                    {row.description}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[var(--primary)]">
                  View coverage
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
