import { Sun, BatteryCharging, CircuitBoard } from "lucide-react";

const stages = [
  {
    icon: Sun,
    label: "Solar array",
    copy: "Generates electricity from sunlight.",
  },
  {
    icon: BatteryCharging,
    label: "Battery storage",
    copy: "Stores electricity for later use.",
  },
  {
    icon: CircuitBoard,
    label: "Microgrid controls",
    copy: "Coordinate power sources and designated loads.",
  },
];

export default function CommercialMicrogridsSystemOverview() {
  return (
    <section
      id="system-overview"
      aria-labelledby="system-overview-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-[var(--primary)]">
          Conceptual system overview
        </p>
        <h2
          id="system-overview-heading"
          className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
        >
          How Commercial Solar and Storage Work Together
        </h2>
        <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#9aa3ad)]">
          A site assessment helps determine how solar, storage, and controls
          could work together at your Austin-area property.
        </p>

        <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <li key={stage.label} className="relative flex flex-col">
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-alt)]"
                    >
                      <Icon className="h-5 w-5 text-[var(--primary)]" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-[var(--border)] md:block"
                    />
                    <span
                      aria-hidden="true"
                      className="hidden h-2 w-2 rotate-45 border-r border-t border-[var(--border)] md:block"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
                      Stage {index + 1}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-[var(--foreground)]">
                      {stage.label}
                    </h3>
                    <p className="mt-2 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#9aa3ad)]">
                      {stage.copy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--color-muted-foreground,#9aa3ad)]">
            This is a conceptual overview, not a wiring plan or a promise of
            backup performance. System design is confirmed during a site
            assessment.
          </p>
        </div>
      </div>
    </section>
  );
}
