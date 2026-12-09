export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="wlr-bg-editorial-rules relative bg-[var(--background)] py-6 md:py-8"
    >
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-6 md:px-12">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
            Solstice Grid Systems
          </p>
          <h1 className="mx-auto mt-3 max-w-[18ch] text-balance text-4xl font-semibold leading-tight tracking-tight text-[var(--foreground)] md:text-6xl">
            About Solstice Grid Systems
          </h1>
          <p className="mx-auto mt-4 max-w-[58ch] text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground)] md:text-lg">
            We design solar roofs, home battery storage, EV microgrid
            integrations, and commercial solar-plus-storage systems for
            properties in the Austin area.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Site Assessment"
              data-quote-mode="book"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Book a Site Assessment
            </button>
            <a
              href="/site-assessment"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              How Assessments Work
            </a>
          </div>
        </div>

        <div className="mt-8 grid min-h-0 grid-cols-1 gap-4 md:mt-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:grid-rows-2">
          <figure className="relative min-h-[240px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] md:row-span-2">
            <img
              src="/assets/images/about__hero__background.jpg"
              alt="Street-facing home with a solar array on the front roof plane"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <figure className="relative min-h-[160px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
            <img
              src="/assets/images/about__hero__background-2.jpg"
              alt="Home battery mounted on a garage wall"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
          <figure className="relative min-h-[160px] min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
            <img
              src="/assets/images/about__hero__background-3.jpg"
              alt="Wall-mounted EV charger beside a parking bay"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
