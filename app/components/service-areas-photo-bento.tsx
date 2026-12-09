export default function ServiceAreasPhotoBento() {
  return (
    <section
      id="system-details"
      aria-labelledby="system-details-heading"
      className="w-full bg-[var(--surface-alt,#1f242b)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-[#f2a33c]">System Details</p>
        <h2
          id="system-details-heading"
          className="mt-2 max-w-2xl text-balance text-3xl font-semibold text-white md:text-4xl"
        >
          Solar Designed Around the Property
        </h2>
        <p className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-[#c3cad3]">
          From roof arrays to battery storage, see how system components fit
          into homes and commercial properties.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-[3fr_2fr] md:grid-rows-2">
          <figure className="md:row-span-2">
            <div className="h-64 w-full overflow-hidden rounded-[14px] border border-[#2e3238] md:h-full md:min-h-[420px]">
              <img
                src="/assets/images/home__features__card-image.jpg"
                alt="Solar modules aligned with the planes of a residential roof."
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-[#c3cad3]">
              Roof arrays laid out to follow the planes and proportions of the
              architecture.
            </figcaption>
          </figure>

          <figure>
            <div className="h-56 w-full overflow-hidden rounded-[14px] border border-[#2e3238]">
              <img
                src="/assets/images/home__features__card-image-3.jpg"
                alt="Wall-mounted battery and EV charger in a residential garage."
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-[#c3cad3]">
              Whole-home battery storage and EV charging integrated into the
              garage.
            </figcaption>
          </figure>

          <figure>
            <div className="h-56 w-full overflow-hidden rounded-[14px] border border-[#2e3238]">
              <img
                src="/assets/images/about__features-2__card-image.jpg"
                alt="Battery cabinets beside a commercial building with rooftop solar."
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-normal leading-relaxed text-[#c3cad3]">
              Commercial solar-plus-storage equipment sited beside the building.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
