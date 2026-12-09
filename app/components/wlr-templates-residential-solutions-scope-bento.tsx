import Link from "next/link";
import { ArrowRight } from "lucide-react";

const companions = [
  {
    title: "Array Design",
    body: "Plan module placement around the roofline and your energy goals, keeping the array visually quiet from the street.",
  },
  {
    title: "Battery and EV Integration",
    body: "Consider whole-home lithium storage and EV charging together with the solar design from day one.",
  },
];

export default function WlrTemplatesResidentialSolutionsScopeBento() {
  return (
    <section
      id="solution-scope"
      aria-labelledby="solution-scope-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="solution-scope-heading"
          className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl"
        >
          What We Design Around
        </h2>
        <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-[var(--color-foreground)]/70">
          Every residential system starts with the property itself. We shape the
          array, storage and charging plan around what the roof and the site can
          actually support.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-5 md:grid-rows-2 [&>*:first-child]:md:col-span-3 [&>*:first-child]:md:row-span-2 [&>*:not(:first-child)]:md:col-span-2">
          {/* Lead panel: whole-card link to /site-assessment */}
          <Link
            href="/site-assessment"
            className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-8 transition-colors hover:border-[var(--color-primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] md:p-10"
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                <h3 className="text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Roof Assessment
                </h3>
              </div>
              <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]/70">
                Review roof shape, shade and usable area before planning the
                array. A site assessment tells you how much of the roofline can
                work, where shade falls through the day, and what the structure
                can carry, so the design starts from measured facts rather than
                assumptions.
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary)]">
              See what an assessment covers
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>

          {/* Companion panels: static cards */}
          {companions.map((item) => (
            <div
              key={item.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-alt)] p-8"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                <h3 className="text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
