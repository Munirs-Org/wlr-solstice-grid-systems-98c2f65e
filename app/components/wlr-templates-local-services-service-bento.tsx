import Link from "next/link";
import { Sun, BatteryCharging, Building2, ArrowRight } from "lucide-react";

type Tile = {
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  badge: string;
  title: string;
  body: string;
};

const companions: Tile[] = [
  {
    href: "/residential-solutions/whole-home-battery-storage",
    icon: BatteryCharging,
    badge: "Storage",
    title: "Whole Home Battery Storage",
    body: "Lithium systems sized to your evening load, paired with the array or installed on its own terms.",
  },
  {
    href: "/residential-solutions/commercial-microgrids",
    icon: Building2,
    badge: "Commercial",
    title: "Commercial Microgrids",
    body: "Solar-plus-storage for businesses across Austin, West Lake Hills, Round Rock, and Cedar Park.",
  },
];

export default function WlrTemplatesLocalServicesServiceBento() {
  return (
    <section
      id="local-service-options"
      aria-labelledby="local-service-options-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Services</p>
          <h2
            id="local-service-options-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Explore Solar and Storage Options
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-surface-alt,#1f242b)] text-[#a8b0ba]">
            Three ways we work with properties in and around Austin. Each
            begins with the same site assessment, so the design follows the
            roof, the loads, and the budget.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:grid-rows-2 [&>*:first-child]:md:row-span-2">
          {/* Lead tile */}
          <Link
            href="/residential-solutions/architectural-solar-arrays"
            className="group flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171b20)] p-8 transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:p-10"
          >
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-white/10 bg-white/5"
              aria-hidden
            >
              <Sun className="h-5 w-5 text-[var(--primary)]" />
            </span>
            <span className="mt-6 inline-flex w-fit rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[#a8b0ba]">
              Residential
            </span>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
              Architectural Solar Arrays
            </h3>
            <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-[#a8b0ba]">
              Custom roof arrays designed to sit flush with the architecture of
              the home. We plan around orientation, shading, and the lines of
              the building so the system reads as part of the property, not an
              addition to it.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#a8b0ba]">
              <li className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  aria-hidden
                />
                Site assessment, structural review, and production modeling
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  aria-hidden
                />
                Low-profile mounting with clean conduit routing
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  aria-hidden
                />
                Permitting, interconnection, and monitoring setup handled
              </li>
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-[var(--primary)]">
              Explore architectural solar
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden
              />
            </span>
          </Link>

          {/* Companion tiles */}
          {companions.map((tile) => (
            <Link
              key={tile.href}
              href={tile.href}
              className="group flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171b20)] p-8 transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-white/10 bg-white/5"
                aria-hidden
              >
                <tile.icon className="h-5 w-5 text-[var(--primary)]" />
              </span>
              <span className="mt-6 inline-flex w-fit rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[#a8b0ba]">
                {tile.badge}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                {tile.title}
              </h3>
              <p className="mt-3 text-base font-normal leading-relaxed text-[#a8b0ba]">
                {tile.body}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-[var(--primary)]">
                Learn more
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
