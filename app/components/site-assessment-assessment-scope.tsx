import { Home, Plug, BatteryCharging, Zap } from "lucide-react";

const rows = [
  {
    icon: Home,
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
    icon: Zap,
    title: "Backup priorities",
    body: "Discuss what needs to stay powered during an outage.",
  },
];

export default function SiteAssessmentAssessmentScope() {
  return (
    <section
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
            className="mt-3 max-w-[26ch] text-balance text-3xl font-semibold text-white md:text-4xl"
          >
            What an Austin Solar Site Assessment Covers
          </h2>
          <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-[var(--muted-foreground,theme(colors.slate.400))]">
            Solstice reviews your property and energy goals to inform
            residential solar and storage or commercial solar-plus-storage
            planning.
          </p>
        </div>

        <div className="mt-10 rounded-[var(--radius-lg,14px)] border border-[var(--border,#2e3238)] bg-[var(--surface,#171b20)] p-6 md:p-10">
          <h3 className="text-lg font-semibold text-white">What we evaluate</h3>
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-10">
            {rows.map((row) => (
              <li
                key={row.title}
                className="flex items-start gap-4 border-t border-[var(--border,#2e3238)] pt-6 first:border-t-0 first:pt-0 md:[&:nth-child(2)]:border-t-0 md:[&:nth-child(2)]:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md,10px)] border border-[var(--primary,#f2a33c)]/30 bg-[var(--primary,#f2a33c)]/10 text-[var(--primary,#f2a33c)]"
                >
                  <row.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-white">{row.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted-foreground,theme(colors.slate.400))]">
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
