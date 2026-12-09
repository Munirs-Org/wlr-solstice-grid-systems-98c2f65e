import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogEditorialBento() {
  return (
    <section
      id="explore-architectural-solar"
      aria-labelledby="explore-architectural-solar-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Planning guides
          </p>
          <h2
            id="explore-architectural-solar-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Explore Architectural Solar Blog
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,theme(colors.slate.400))]">
            Start with what your roof can support, what needs backup power, and
            where EV charging fits.
          </p>
        </div>

        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-[var(--radius-md)] px-5 h-10 font-medium whitespace-nowrap shrink-0 border border-white/10 bg-transparent text-[var(--foreground)] transition-colors hover:bg-[var(--surface-alt,#1f242b)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Bring your questions to a site assessment
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
