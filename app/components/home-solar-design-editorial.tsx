import Link from "next/link";

const highlights = [
  "Array layouts that follow the roofline",
  "Whole-home lithium battery storage and EV charging",
  "Solar-plus-storage for commercial properties",
];

export default function HomeSolarDesignEditorial() {
  return (
    <section
      id="design-details"
      aria-labelledby="design-details-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-[var(--primary)]">Design Details</p>
        <h2
          id="design-details-heading"
          className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
        >
          Why the Panels Go There
        </h2>
        <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-[var(--color-surface-alt)] text-muted-foreground">
          Roof geometry, shade, and electrical needs shape the layout.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[2fr_1fr] md:gap-8">
          <figure className="min-w-0">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--color-surface)]">
              <img
                src="/assets/images/home__features__card-image.jpg"
                alt="Elevated view of solar panels aligned on a roof plane"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Panels set in a single plane along the main roof slope, keeping the
              array flush with the architecture.
            </figcaption>
          </figure>

          <figure className="min-w-0">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--color-surface)]">
              <img
                src="/assets/images/home__features__card-image-2.jpg"
                alt="Installer securing solar panel mounting hardware"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Mounting hardware set and flashed before any module goes down.
            </figcaption>
          </figure>
        </div>

        <figure className="mt-8 min-w-0">
          <div className="aspect-[21/9] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--color-surface)]">
            <img
              src="/assets/images/home__features__card-image-3.jpg"
              alt="Wall-mounted home battery and EV charger in a garage"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A garage wall pairing whole-home battery storage with EV charging,
            tied back to the roof array.
          </figcaption>
        </figure>

        <ul className="mt-10 space-y-3">
          {highlights.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
              />
              <span className="text-base leading-relaxed text-[var(--foreground)]">
                {point}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href="/projects"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
