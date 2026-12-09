import Link from "next/link";
import { Home, Building2, Images, ArrowRight } from "lucide-react";

type Tile = {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  badge: string;
};

const companionTiles: Tile[] = [
  {
    title: "Commercial Microgrids",
    description:
      "Solar-plus-storage systems for commercial properties, pairing rooftop arrays with battery capacity to manage demand and keep operations running.",
    href: "/commercial-microgrids",
    icon: Building2,
    badge: "Commercial",
  },
  {
    title: "Project Gallery",
    description:
      "A look at how architectural solar arrays and home storage come together across properties in the Austin area.",
    href: "/projects",
    icon: Images,
    badge: "Gallery",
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
          <p className="text-sm font-medium text-[var(--primary)]">
            Services
          </p>
          <h2
            id="local-service-options-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Explore Solar and Storage Options
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Solstice Grid Systems designs architectural solar arrays, whole-home
            battery storage, and commercial systems around the property they
            serve. Choose a track to see how each engagement works.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:grid-rows-2 [&>*:first-child]:md:row-span-2">
          {/* Lead tile */}
          <Link
            href="/residential-solar-storage"
            className="group flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-8 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none hover:border-[var(--primary)]/40 md:p-10"
          >
            <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-alt)]">
              <Home className="h-5 w-5 text-[var(--primary)]" aria-hidden />
            </span>
            <span className="mb-1.5 inline-flex max-w-full items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[var(--muted-foreground)]">
              Residential
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
              Residential Solar and Storage
            </h3>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Custom architectural solar roof arrays designed to follow the
              lines of the home, paired with whole-home lithium battery storage
              and EV microgrid integration. Every system starts with a site
              assessment of the roof, orientation, shading, and electrical
              service, so the array and battery are sized to how the household
              actually uses power.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Architectural solar roof arrays",
                "Whole-home lithium battery storage",
                "EV charger and microgrid integration",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--foreground)]"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-[var(--primary)]">
              Explore residential solar and storage
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden
              />
            </span>
          </Link>

          {/* Companion tiles */}
          {companionTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.title}
                href={tile.href}
                className="group flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-8 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none hover:border-[var(--primary)]/40"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-alt)]">
                  <Icon className="h-5 w-5 text-[var(--primary)]" aria-hidden />
                </span>
                <span className="mb-1.5 inline-flex max-w-full items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[var(--muted-foreground)]">
                  {tile.badge}
                </span>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                  {tile.title}
                </h3>
                <p className="mt-3 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                  {tile.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-[var(--primary)]">
                  View details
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
