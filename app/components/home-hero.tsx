export default function HomeHero() {
  return (
    <section
      id="home-hero"
      aria-labelledby="home-hero-heading"
      className="wlr-bg-editorial-rules relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[var(--background)] pt-6 pb-12 md:pt-8 md:pb-16"
    >
      <img
        src="/assets/images/home__hero__background.jpg"
        alt="Solar panels aligned with the roof of a brick home"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"
      />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <p className="text-sm font-medium text-white/80">
          Solstice Grid Systems
        </p>
        <h1
          id="home-hero-heading"
          className="mt-4 max-w-[15ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl"
        >
          Architectural Solar in Austin
        </h1>
        <p className="mt-5 max-w-[42ch] text-base font-normal leading-relaxed text-white/90 md:text-lg">
          Solstice Grid Systems designs solar around your roofline and battery
          backup around what you need to keep running.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Site Assessment"
            data-quote-mode="book"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Book a Site Assessment
          </button>
          <a
            href="/residential-solar-storage"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Explore Residential Solar
          </a>
        </div>
      </div>
    </section>
  );
}
