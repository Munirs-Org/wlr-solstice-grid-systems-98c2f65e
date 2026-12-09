import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogEditorialBento() {
  return (
    <section
      id="explore-architectural-solar"
      aria-labelledby="explore-architectural-solar-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-[var(--primary)]">Planning guides</p>
        <h2
          id="explore-architectural-solar-heading"
          className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
        >
          Explore Architectural Solar Blog
        </h2>
        <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-[var(--muted-foreground,#9aa3ad)]">
          Start with what your roof can support, what needs backup power, and
          where EV charging fits.
        </p>

        <div className="mt-10 min-w-0">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
