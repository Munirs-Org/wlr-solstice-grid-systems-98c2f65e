import Link from "next/link";

const tiles = [
  {
    src: "/assets/images/about__hero__background.jpg",
    alt: "Street-facing home with a solar array spanning its main roof slope.",
    lead: true,
  },
  {
    src: "/assets/images/home__features__card-image.jpg",
    alt: "Angled view of solar panels aligned with the roof slope.",
    lead: false,
  },
  {
    src: "/assets/images/home__hero__background.jpg",
    alt: "Close view of solar module edges and mounting above the roof.",
    lead: false,
  },
];

export default function ProjectsHero() {
  return (
    <section
      id="projects-hero"
      aria-labelledby="projects-hero-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[var(--background)]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,72px))] max-w-7xl flex-col justify-center px-6 py-6 md:px-12 md:py-8">
        <div className="relative z-10 max-w-3xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Architectural Solar Projects
          </p>
          <h1
            id="projects-hero-heading"
            className="mt-3 max-w-[19ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--foreground)] md:text-6xl"
          >
            Solar and Storage Projects
          </h1>
          <p className="mt-4 max-w-[56ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Explore architectural solar arrays, home battery storage, EV
            charging, and commercial solar-plus-storage systems designed for
            Austin-area properties.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
            <Link
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--border)] px-5 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              What an assessment covers
            </Link>
          </div>
        </div>

        <div className="mt-8 grid min-h-0 flex-1 grid-cols-1 gap-3 md:mt-10 md:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)] md:grid-rows-[repeat(2,minmax(0,1fr))] md:gap-4">
          {tiles.map((tile) => (
            <div
              key={tile.src}
              className={`relative min-h-[180px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] ${
                tile.lead ? "md:row-span-2" : ""
              }`}
            >
              <img
                src={tile.src}
                alt={tile.alt}
                loading="eager"
                decoding="sync"
                {...(tile.lead ? { fetchPriority: "high" as const } : {})}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
