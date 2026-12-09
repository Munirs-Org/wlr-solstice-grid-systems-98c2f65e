import { Sun, BatteryCharging, Cpu } from "lucide-react";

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
    icon: Cpu,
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
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Conceptual system overview
          </p>
          <h2
            id="system-overview-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            How Commercial Solar and Storage Work Together
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            A site assessment helps determine how solar, storage, and controls
            could work together at your Austin-area property.
          </p>
        </div>

        <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10">
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <li key={stage.label} className="relative flex flex-col">
                  <div
                    aria-hidden="true"
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-alt)]"
                  >
                    <Icon className="h-5 w-5 text-[var(--primary)]" />
                  </div>
                  <p
                    aria-hidden="true"
                    className="mb-2 text-xs font-medium tabular-nums text-[var(--muted-foreground)]"
                  >
                    Stage {index + 1}
                  </p>
                  <h3 className="text-lg font-semibold text-white">
                    {stage.label}
                  </h3>
                  <p className="mt-2 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                    {stage.copy}
                  </p>
                  {index < stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[22px] top-[52px] hidden h-[calc(100%-1rem)] w-px bg-[var(--border)] md:hidden"
                    />
                  )}
                  {index < stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute right-[-1.25rem] top-[22px] hidden h-px w-8 bg-[var(--border)] md:block"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-6 text-sm font-normal leading-relaxed text-[var(--muted-foreground)]">
          This is a conceptual overview, not a wiring plan or a promise of
          backup performance. A site assessment determines the right
          configuration for your property.
        </p>
      </div>
    </section>
  );
}
