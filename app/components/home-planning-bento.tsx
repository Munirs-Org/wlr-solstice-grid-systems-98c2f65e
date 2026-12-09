import Link from "next/link";

const tiles = [
  {
    href: "/residential-solutions/architectural-solar-arrays",
    badge: "Residential",
    title: "Architectural Solar Arrays",
    copy: "Roof-integrated arrays planned around the planes, setbacks, and sightlines of the home.",
    image: "/assets/images/home__product-grid__card-image.jpg",
    alt: "Residential solar array seen from the driveway",
    large: true,
  },
  {
    href: "/residential-solutions/whole-home-battery-storage",
    badge: "Storage",
    title: "Whole Home Battery Storage",
    copy: "Lithium storage sized to keep essential circuits running through outages and peak hours.",
    image: "/assets/images/home__product-grid__card-image-2.jpg",
    alt: "Home exterior showing the roof planes above the front entry",
    large: false,
  },
  {
    href: "/residential-solutions/commercial-microgrids",
    badge: "Commercial",
    title: "Commercial Microgrids",
    copy: "Solar-plus-storage systems for commercial properties, including EV charging bays.",
    image: "/assets/images/home__product-grid__card-image-3.jpg",
    alt: "Commercial building with rooftop solar and an EV charging bay",
    large: false,
  },
];

export default function HomePlanningBento() {
  return (
    <section
      id="planning-paths"
      aria-labelledby="planning-paths-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Planning paths
          </p>
          <h2
            id="planning-paths-heading"
            className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Explore Architectural Solar In Austin
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[#a7b0ba]">
            Start with the property you own or the one you&rsquo;re planning.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-2">
          {tiles.map((tile) => (
            <Link
              key={tile.href}
              href={tile.href}
              className={`group relative flex min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[#2e3238] bg-[var(--surface)] transition-colors hover:border-[#f2a33c]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] ${
                tile.large ? "md:row-span-2 flex-col" : "flex-col sm:flex-row"
              }`}
            >
              <div
                className={`relative min-h-[180px] w-full shrink-0 overflow-hidden ${
                  tile.large
                    ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px]"
                    : "sm:w-2/5"
                }`}
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-6">
                <span className="mb-1.5 inline-flex max-w-full items-center truncate rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[#a7b0ba]">
                  {tile.badge}
                </span>
                <h3 className="text-balance text-xl font-semibold tracking-tight text-[var(--foreground)]">
                  {tile.title}
                </h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-[#a7b0ba]">
                  {tile.copy}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] underline-offset-4 group-hover:underline group-focus-visible:underline">
                  View details
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
