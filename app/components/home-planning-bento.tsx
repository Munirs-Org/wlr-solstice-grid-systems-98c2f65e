import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Tile = {
  badge: string;
  title: string;
  copy: string;
  href: string;
  image: string;
  alt: string;
};

const largeTile: Tile = {
  badge: "Residential",
  title: "Architectural Solar Arrays",
  copy: "Low-profile roof arrays planned around the planes, setbacks, and sightlines of the home, so the system reads as part of the architecture.",
  href: "/residential-solutions/architectural-solar-arrays",
  image: "/assets/images/home__product-grid__card-image.jpg",
  alt: "Residential solar array seen from the driveway",
};

const companionTiles: Tile[] = [
  {
    badge: "Storage",
    title: "Whole Home Battery Storage",
    copy: "Lithium storage sized to the household load, keeping essential circuits running through outages and peak-rate windows.",
    href: "/residential-solutions/whole-home-battery-storage",
    image: "/assets/images/home__product-grid__card-image-2.jpg",
    alt: "Home exterior showing the roof planes above the front entry",
  },
  {
    badge: "Commercial",
    title: "Commercial Microgrids",
    copy: "Solar-plus-storage systems for commercial properties, with EV charging bays integrated into the same design.",
    href: "/residential-solutions/commercial-microgrids",
    image: "/assets/images/home__product-grid__card-image-3.jpg",
    alt: "Commercial building with rooftop solar and an EV charging bay",
  },
];

function TileContent({ tile }: { tile: Tile }) {
  return (
    <div className="flex h-full min-w-0 flex-col p-6 md:p-8">
      <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-muted-foreground">
        {tile.badge}
      </span>
      <h3 className="text-balance text-xl font-semibold tracking-tight text-foreground md:text-2xl">
        {tile.title}
      </h3>
      <p className="mt-2 text-base font-normal leading-relaxed text-muted-foreground">
        {tile.copy}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 group-hover:underline group-focus-visible:underline">
          Explore
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <button
          type="button"
          data-open-quote={tile.title}
          data-quote-mode="quote"
          className="relative z-10 ml-auto inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-primary px-5 text-sm font-medium text-[var(--primary-foreground,#14161a)] transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          Request Quote
        </button>
      </div>
    </div>
  );
}

export default function HomePlanningBento() {
  return (
    <section
      id="planning-paths"
      aria-labelledby="planning-paths-heading"
      className="bg-[var(--background,#101317)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Planning Paths</p>
          <h2
            id="planning-paths-heading"
            className="mt-2 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            Explore Architectural Solar In Austin
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-muted-foreground">
            Start with the property you own or the one you&rsquo;re planning.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-2">
          {/* Large tile spans two rows on the left */}
          <Link
            href={largeTile.href}
            className="group relative flex min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-card/85 backdrop-blur-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 md:row-span-2"
          >
            <div className="relative hidden min-h-[240px] w-1/2 shrink-0 md:block">
              <img
                src={largeTile.image}
                alt={largeTile.alt}
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <TileContent tile={largeTile} />
            </div>
            <div className="relative h-48 w-full md:hidden">
              <img
                src={largeTile.image}
                alt=""
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Link>

          {/* Two companion cards stacked on the right, copy beside image */}
          {companionTiles.map((tile) => (
            <Link
              key={tile.href}
              href={tile.href}
              className="group relative flex min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-card/85 backdrop-blur-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <div className="relative hidden h-full min-h-[200px] w-2/5 shrink-0 sm:block">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <TileContent tile={tile} />
              </div>
              <div className="relative h-44 w-full sm:hidden">
                <img
                  src={tile.image}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
