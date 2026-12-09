import Link from "next/link";
import { ArrowRight } from "lucide-react";

const areas = [
  {
    city: "Austin, TX",
    description:
      "Architectural solar arrays and whole-home battery storage designed for central Austin rooflines, from historic bungalows to new modern builds.",
    href: "/service-areas/austin-tx",
  },
  {
    city: "West Lake Hills",
    description:
      "Low-profile panel layouts and concealed conduit detailing for hillside homes where the architecture leads and the equipment follows.",
    href: "/service-areas/west-lake-hills",
  },
  {
    city: "Round Rock",
    description:
      "Residential solar, storage, and EV charger integration for growing neighborhoods and larger suburban roof planes.",
    href: "/service-areas/round-rock",
  },
  {
    city: "Cedar Park",
    description:
      "Solar-plus-storage planning and installation for family homes, with site assessments that map shading, orientation, and usage.",
    href: "/service-areas/cedar-park",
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
          Service Areas
        </p>
        <h2
          id="covered-cities-heading"
          className="mt-3 text-balance text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
        >
          Explore Architectural Solar Service Areas
        </h2>
        <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
          Solstice Grid Systems designs and installs architectural solar and
          storage across the Austin metro. Select a city to see how we work
          there.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4">
          {areas.map((area) => (
            <li key={area.city}>
              <Link
                href={area.href}
                aria-label={`Explore solar services in ${area.city}`}
                className="group flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]/40 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none md:flex-row md:items-center md:justify-between md:gap-8"
              >
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">
                    {area.city}
                  </h3>
                  <p className="mt-1 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                    {area.description}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[var(--primary)]">
                  View coverage
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
