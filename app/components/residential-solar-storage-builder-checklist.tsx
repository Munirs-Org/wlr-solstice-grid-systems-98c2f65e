import Link from "next/link";
import { ArrowRight, BatteryCharging, Cable, LayoutGrid, Wrench } from "lucide-react";

const checklist = [
  { icon: LayoutGrid, label: "Roof layout and array placement" },
  { icon: BatteryCharging, label: "Battery and charger locations" },
  { icon: Cable, label: "Electrical pathways" },
  { icon: Wrench, label: "Service access" },
];

export default function ResidentialSolarStorageBuilderChecklist() {
  return (
    <section
      id="builder-planning"
      aria-labelledby="builder-planning-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">For Builders</p>
            <h2
              id="builder-planning-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Start With the Roof
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Coordinate the solar layout, equipment placement, and electrical routing before
              roof and garage details are finalized.
            </p>
          </div>

          <div className="min-w-0">
            <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {checklist.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="text-base font-normal text-[var(--foreground)]">{label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border border-[var(--border)] rounded-[var(--radius-lg)]">
              <Link
                href="/commercial-microgrids"
                className="group flex items-center justify-between gap-4 rounded-[var(--radius-lg)] px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                <span className="text-base font-medium text-white">
                  Explore Commercial Solar and Storage
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
