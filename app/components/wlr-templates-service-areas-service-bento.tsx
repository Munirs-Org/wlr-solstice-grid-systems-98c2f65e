import Link from "next/link";
import { Sun, BatteryCharging, Building2, ArrowRight } from "lucide-react";

type Tile = {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  large?: boolean;
};

const tiles: Tile[] = [
  {
    title: "Architectural Solar Arrays",
    description:
      "Custom solar roof arrays designed around the lines of the property. We plan panel placement, roof integration, and electrical layout so the system reads as part of the architecture, not an addition to it.",
    href: "/residential-solutions/architectural-solar-arrays",
    icon: Sun,
    large: true,
  },
  {
    title: "Whole Home Battery Storage",
    description:
      "Lithium battery systems sized to your household load, keeping essential circuits running through outages and shifting usage away from peak pricing windows.",
    href: "/residential-solutions/whole-home-battery-storage",
    icon: BatteryCharging,
  },
  {
    title: "Commercial Microgrids",
    description:
      "Solar-plus-storage systems for commercial properties, pairing on-site generation with battery capacity and EV charging integration under one coordinated design.",
    href: "/residential-solutions/commercial-microgrids",
    icon: Building2,
  },
];

export default function WlrTemplatesServiceAreasServiceBento() {
  return (
    <section
      id="area-systems"
      aria-labelledby="area-systems-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-sm font-medium text-[var(--primary)]">
            Service Areas
          </p>
          <h2
            id="area-systems-heading"
            className="text-3xl font-semibold tracking-tight text-white"
          >
            Solar and Storage Options
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-muted-foreground">
            Systems designed and installed across Austin, TX, West Lake Hills,
            Round Rock, and Cedar Park. Explore the core offerings below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:grid-rows-2">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.title}
                href={tile.href}
                aria-label={tile.title}
                className={`group relative flex min-w-0 flex-col rounded-[var(--radius-lg)] border border-white/10 bg-card/85 p-8 backdrop-blur-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${
                  tile.large ? "md:row-span-2" : ""
                }`}
              >
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-white/10 bg-[var(--surface-alt)]">
                  <Icon className="h-5 w-5 text-[var(--primary)]" aria-hidden />
                </span>
                <h3 className="mb-2 text-xl font-semibold tracking-tight text-white">
                  {tile.title}
                </h3>
                <p className="text-base font-normal leading-relaxed text-muted-foreground">
                  {tile.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-[var(--primary)]">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
