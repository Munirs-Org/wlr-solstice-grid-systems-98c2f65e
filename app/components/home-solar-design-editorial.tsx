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
          className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
        >
          Why the Panels Go There
        </h2>
        <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
          Roof geometry, shade, and electrical needs shape the layout.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-[2fr_1fr]">
          <figure className="min-w-0">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/assets/images/home__features__card-image.jpg"
                alt="Elevated view of solar panels aligned on a roof plane"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-[var(--muted-foreground)]">
              An oblique view of the array following the roof plane on a recent Austin installation.
            </figcaption>
          </figure>

          <figure className="min-w-0">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/assets/images/home__features__card-image-2.jpg"
                alt="Installer securing solar panel mounting hardware"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-[var(--muted-foreground)]">
              Mounting hardware set flush to the roofline before panel placement.
            </figcaption>
          </figure>
        </div>

        <figure className="mt-8 min-w-0">
          <div className="aspect-[21/9] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
            <img
              src="/assets/images/home__features__card-image-3.jpg"
              alt="Wall-mounted home battery and EV charger in a garage"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm font-normal leading-relaxed text-[var(--muted-foreground)]">
            A whole-home battery and EV charger integrated into a garage wall.
          </figcaption>
        </figure>

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {highlights.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
              />
              <span className="text-base font-normal leading-relaxed text-[var(--foreground)]">
                {point}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href="/projects"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
