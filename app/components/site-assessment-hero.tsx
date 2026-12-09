export default function SiteAssessmentHero() {
  return (
    <section
      id="site-assessment-hero"
      className="wlr-bg-editorial-rules relative bg-[var(--background)] text-[var(--foreground)]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,64px))] max-w-7xl flex-col justify-center px-6 pt-6 pb-8 md:px-12 md:pt-8 md:pb-8">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
            Solstice Grid Systems
          </p>
          <h1 className="mx-auto mt-3 max-w-[18ch] text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            Austin Solar Site Assessment
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground,#9aa3ad)]">
            Find out what fits your property, from rooftop solar to battery
            storage and EV charging.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              aria-haspopup="dialog"
              data-open-quote="Solar Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground,#14161a)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
          </div>
        </div>

        <div className="mt-8 grid min-w-0 grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-2 lg:gap-4 [&>*:first-child]:col-span-2">
          <div className="relative min-h-[220px] min-w-0 overflow-hidden rounded-[var(--radius-lg,14px)] border border-[var(--border,#2e3238)] lg:row-span-2">
            <img
              src="/assets/images/about__hero__background.jpg"
              alt="Street-facing view of a property with solar panels across its roof"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="relative min-h-[140px] min-w-0 overflow-hidden rounded-[var(--radius-lg,14px)] border border-[var(--border,#2e3238)]">
            <img
              src="/assets/images/home__features__card-image.jpg"
              alt="Angled view of a solar array beside the roof ridge"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="relative min-h-[140px] min-w-0 overflow-hidden rounded-[var(--radius-lg,14px)] border border-[var(--border,#2e3238)]">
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
