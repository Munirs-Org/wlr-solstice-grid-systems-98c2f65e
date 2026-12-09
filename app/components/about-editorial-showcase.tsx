export default function AboutEditorialShowcase() {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
              Our Approach
            </p>
            <h2
              id="about-story-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[var(--foreground)] md:text-4xl"
            >
              About Solstice Grid Systems Story
            </h2>
            <p className="mt-4 max-w-[62ch] text-base font-normal leading-relaxed text-[var(--color-muted-foreground,theme(colors.slate.400))] text-muted-foreground">
              The property shapes the system. Roof geometry guides the array
              layout, while backup priorities guide storage planning.
            </p>
          </div>

          <figure className="overflow-hidden rounded-[var(--radius-lg,14px)] border border-[var(--border)] bg-[var(--surface)]">
            <div className="aspect-[16/7] w-full min-h-[220px]">
              <img
                src="/assets/images/home__features__card-image.jpg"
                alt="Angled view of rooftop solar panels aligned with a sloped roof"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t border-[var(--border)] px-5 py-4 text-sm leading-relaxed text-muted-foreground">
              Rooftop array aligned to the slope of the roof, designed around
              the property rather than imposed on it.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
