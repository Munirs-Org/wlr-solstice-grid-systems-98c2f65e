export default function SiteAssessmentHero() {
  return (
    <section className="wlr-bg-editorial-rules bg-[var(--background)] pt-6 pb-8 md:pt-8 md:pb-8">
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,72px))] max-w-7xl flex-col px-6 md:px-12">
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center md:py-14">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
            Solstice Grid Systems
          </p>
          <h1 className="mx-auto mt-4 max-w-[18ch] text-balance text-4xl font-semibold tracking-tight text-[var(--foreground)] md:text-6xl">
            Austin Solar Site Assessment
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground,theme(colors.slate.400))]">
            Find out what fits your property, from rooftop solar to battery
            storage and EV charging.
          </p>
          <div className="mt-8">
            <button
              type="button"
              aria-haspopup="dialog"
              data-open-quote="Solar Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--accent-contrast,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-2 gap-3 pb-6 [&>*:first-child]:col-span-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-2 lg:gap-4">
          <div className="relative min-h-[220px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] lg:row-span-2 lg:min-h-[320px]">
            <img
              src="/assets/images/about__hero__background.jpg"
              alt="Street-facing view of a property with solar panels across its roof"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="relative min-h-[140px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
            <img
              src="/assets/images/home__features__card-image.jpg"
              alt="Angled view of a solar array beside the roof ridge"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="relative min-h-[140px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
            <img
              src="/assets/images/home__features__card-image-3.jpg"
              alt="Battery storage and an EV charger mounted on a garage wall"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
