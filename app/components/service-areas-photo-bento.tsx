export default function ServiceAreasPhotoBento() {
  return (
    <section
      id="system-details"
      aria-labelledby="system-details-heading"
      className="bg-surface-alt py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary text-neutral-200">System Details</p>
          <h2
            id="system-details-heading"
            className="mt-3 text-balance text-3xl font-semibold text-white md:text-4xl"
          >
            Solar Designed Around the Property
          </h2>
          <p className="mt-4 text-sm font-normal leading-relaxed text-neutral-200">
            From roof arrays to battery storage, see how system components fit
            into homes and commercial properties.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-[3fr_2fr] md:grid-rows-2">
          <figure className="md:row-span-2">
            <div className="min-h-[240px] overflow-hidden rounded-[var(--radius-lg)] border border-border md:h-full">
              <img
                src="/assets/images/home__features__card-image.jpg"
                alt="Solar modules aligned with the planes of a residential roof."
                loading="eager"
                decoding="sync"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">
              Roof arrays shaped to follow the existing planes of the home.
            </figcaption>
          </figure>

          <figure>
            <div className="aspect-[16/9] min-h-[160px] overflow-hidden rounded-[var(--radius-lg)] border border-border">
              <img
                src="/assets/images/home__features__card-image-3.jpg"
                alt="Wall-mounted battery and EV charger in a residential garage."
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">
              Battery storage and EV charging integrated into the garage.
            </figcaption>
          </figure>

          <figure>
            <div className="aspect-[16/9] min-h-[160px] overflow-hidden rounded-[var(--radius-lg)] border border-border">
              <img
                src="/assets/images/about__features-2__card-image.jpg"
                alt="Battery cabinets beside a commercial building with rooftop solar."
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-muted-foreground">
              Commercial storage paired with rooftop solar generation.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
