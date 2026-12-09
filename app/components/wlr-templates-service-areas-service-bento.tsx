import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Tile = {
  title: string;
  summary: string;
  href: string;
  eyebrow: string;
};

const largeTile: Tile = {
  eyebrow: "Residential",
  title: "Architectural Solar Arrays",
  summary:
    "Custom solar roof arrays designed around the architecture of your home, engineered for clean lines, durable mounting, and long-term production in Central Texas sun.",
  href: "/residential-solutions/architectural-solar-arrays",
};

const companionTiles: Tile[] = [
  {
    eyebrow: "Residential",
    title: "Whole Home Battery Storage",
    summary:
      "Lithium battery systems sized to your household load, keeping essential circuits running through outages and shifting usage away from peak rates.",
    href: "/residential-solutions/whole-home-battery-storage",
  },
  {
    eyebrow: "Commercial",
    title: "Commercial Microgrids",
    summary:
      "Solar-plus-storage systems for commercial properties, pairing on-site generation with battery controls that support demand management and resilience.",
    href: "/residential-solutions/commercial-microgrids",
  },
];

function TileContent({ tile, large }: { tile: Tile; large?: boolean }) {
  return (
    <span className="flex h-full min-w-0 flex-col">
      <span className="mb-3 inline-flex max-w-full items-center gap-2">
        <span className="inline-flex max-w-full items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[var(--color-foreground)]/80">
          {tile.eyebrow}
        </span>
      </span>
      <span
        className={`font-display font-semibold tracking-tight text-[var(--color-foreground)] ${
          large ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
        }`}
      >
        {tile.title}
      </span>
      <span
        className={`mt-3 font-normal leading-relaxed text-[var(--color-foreground)]/70 ${
          large ? "text-base md:text-lg max-w-[52ch]" : "text-sm md:text-base"
        }`}
      >
        {tile.summary}
      </span>
      <span
        className={`mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-[var(--color-primary)] ${
          large ? "md:text-base" : ""
        }`}
      >
        Explore
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </span>
    </span>
  );
}

export default function WlrTemplatesServiceAreasServiceBento() {
  return (
    <section
      id="area-systems"
      aria-labelledby="area-systems-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 md:mb-12">
          <p className="text-sm font-medium text-[var(--color-primary)]">
            What we build
          </p>
          <h2
            id="area-systems-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]"
          >
            Solar and Storage Options
          </h2>
          <p className="mt-3 max-w-[60ch] text-base font-normal leading-relaxed text-[var(--color-foreground)]/70">
            Every system starts with the property. From custom roof arrays to
            commercial microgrids, each option is designed, engineered, and
            installed for the way your building uses power.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:grid-rows-2">
          <Link
            href={largeTile.href}
            aria-label={largeTile.title}
            className="group relative flex min-w-0 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-8 transition-colors hover:border-[var(--color-primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] md:row-span-2 md:p-10"
          >
            <TileContent tile={largeTile} large />
          </Link>

          {companionTiles.map((tile) => (
            <Link
              key={tile.href}
              href={tile.href}
              aria-label={tile.title}
              className="group relative flex min-w-0 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-8 transition-colors hover:border-[var(--color-primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <TileContent tile={tile} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
