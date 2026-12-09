import { Ruler, Plug, BatteryCharging, ShieldCheck } from "lucide-react";

const rows = [
  {
    icon: Ruler,
    title: "Roof geometry and shade",
    body: "Review usable roof area and obstructions.",
  },
  {
    icon: Plug,
    title: "Electrical setup",
    body: "Review existing service and EV charging goals.",
  },
  {
    icon: BatteryCharging,
    title: "Equipment placement",
    body: "Identify potential locations for batteries and related equipment.",
  },
  {
    icon: ShieldCheck,
    title: "Backup priorities",
    body: "Discuss what needs to stay powered during an outage.",
  },
];

export default function SiteAssessmentAssessmentScope() {
  return (
    <section
      id="assessment-scope"
      aria-labelledby="assessment-scope-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
            Property review
          </p>
          <h2
            id="assessment-scope-heading"
            className="mt-3 max-w-[26ch] text-balance text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
          >
            What an Austin Solar Site Assessment Covers
          </h2>
          <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Solstice reviews your property and energy goals to inform
            residential solar and storage or commercial solar-plus-storage
            planning.
          </p>
        </div>

        <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
          <h3 className="text-lg font-semibold text-[var(--foreground)]">
            What we evaluate
          </h3>
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {rows.map((row) => (
              <li
                key={row.title}
                className="flex items-start gap-4 border-t border-[var(--border)] pt-6 first:border-t-0 first:pt-0 md:[&:nth-child(2)]:border-t-0 md:[&:nth-child(2)]:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--primary)]"
                >
                  <row.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="text-base font-medium text-[var(--foreground)]">
                    {row.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {row.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
