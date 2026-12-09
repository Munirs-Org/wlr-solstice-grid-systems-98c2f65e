export default function CommercialMicrogridsPhotoBento() {
  return (
    <section
      id="installation-gallery"
      aria-labelledby="installation-gallery-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Installation details</p>
          <h2
            id="installation-gallery-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Where the Equipment Fits
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Roof layout, equipment placement, and vehicle access shape how a system fits the property.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:grid-rows-2">
          <figure className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] md:row-span-2">
            <div className="aspect-[4/3] w-full md:h-full md:min-h-[420px]">
              <img
                src="/assets/images/home__product-grid__card-image.jpg"
                alt="Rows of solar panels viewed diagonally across a commercial roof."
                loading="eager"
                decoding="sync"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm font-normal text-[var(--muted-foreground)]">
              Rooftop array
            </figcaption>
          </figure>

          <figure className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
            <div className="aspect-[16/9] w-full">
              <img
                src="/assets/images/residential__features__card-image-2.jpg"
                alt="Battery cabinets and conduit installed along a commercial building wall."
                loading="eager"
                decoding="sync"
                width={800}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm font-normal text-[var(--muted-foreground)]">
              Battery equipment
            </figcaption>
          </figure>

          <figure className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
            <div className="aspect-[16/9] w-full">
              <img
                src="/assets/images/home__product-grid__card-image-3.jpg"
                alt="EV charging stations beside marked parking bays outside a commercial building."
                loading="eager"
                decoding="sync"
                width={800}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm font-normal text-[var(--muted-foreground)]">
              EV charging
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
