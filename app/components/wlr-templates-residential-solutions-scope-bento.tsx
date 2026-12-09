import Link from "next/link";

const companions = [
  {
    title: "Array Design",
    body: "Plan module placement around the roofline and your energy goals, keeping the array aligned with the architecture of the home.",
  },
  {
    title: "Battery and EV Integration",
    body: "Consider whole-home lithium storage and EV charging together with the solar design so the system works as one.",
  },
];

export default function WlrTemplatesResidentialSolutionsScopeBento() {
  return (
    <section
      id="solution-scope"
      aria-labelledby="solution-scope-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Residential Scope</p>
          <h2
            id="solution-scope-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            What We Design Around
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-border)] text-[#a8b0ba]">
            Every residential system starts with the property itself. We assess the roof,
            plan the array, and integrate storage and charging as one coordinated design.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-5 md:grid-rows-2 [&>*:first-child]:md:col-span-3 [&>*:first-child]:md:row-span-2 [&>*:not(:first-child)]:md:col-span-2">
          {/* Lead panel: site assessment, whole-card link */}
          <Link
            href="/site-assessment"
            className="group flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-white/10 bg-card/85 p-8 backdrop-blur-sm transition-colors outline-none hover:border-[var(--primary)]/40 focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:p-10"
          >
            <span
              aria-hidden="true"
              className="mb-4 inline-block h-2.5 w-2.5 rounded-full bg-[var(--primary)]"
            />
            <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)] md:text-2xl">
              Roof Assessment
            </h3>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#a8b0ba]">
              Review roof shape, shade and usable area before planning the array. The
              assessment establishes what the property can support and where the design
              should go next.
            </p>
            <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-[var(--primary)]">
              See what an assessment covers
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              >
                <path
                  d="M2 8h11M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

          {/* Companion panels: static cards */}
          {companions.map((item) => (
            <div
              key={item.title}
              className="flex h-full min-w-0 flex-col rounded-[var(--radius-lg)] border border-white/10 bg-card/85 p-8 backdrop-blur-sm"
            >
              <span
                aria-hidden="true"
                className="mb-4 inline-block h-2.5 w-2.5 rounded-full bg-[var(--primary)]"
              />
              <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-4 text-base font-normal leading-relaxed text-[#a8b0ba]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
