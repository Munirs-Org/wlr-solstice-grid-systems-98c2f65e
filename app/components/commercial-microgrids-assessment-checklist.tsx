import {
  Clock,
  BatteryCharging,
  Boxes,
  Cable,
} from "lucide-react";

const items = [
  {
    icon: Clock,
    term: "Operating schedules",
    description: "When the property uses power.",
  },
  {
    icon: BatteryCharging,
    term: "Critical loads",
    description: "Which equipment needs to keep running during an outage.",
  },
  {
    icon: Boxes,
    term: "Equipment space",
    description: "Where panels, batteries, and controls could fit.",
  },
  {
    icon: Cable,
    term: "Electrical infrastructure",
    description: "How the existing service and distribution are configured.",
  },
];

export default function CommercialMicrogridsAssessmentChecklist() {
  return (
    <section
      id="site-feasibility"
      aria-labelledby="site-feasibility-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--color-surface-alt)] py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Site feasibility
            </p>
            <h2
              id="site-feasibility-heading"
              className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl"
            >
              What We Review Before Sizing a System
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-foreground)]/70">
              Capacity, backup runtime, and cost estimates depend on the
              property and its operating needs.
            </p>
          </div>

          <dl className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
            {items.map(({ icon: Icon, term, description }) => (
              <div
                key={term}
                className="flex items-start gap-4 py-6 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10"
                >
                  <Icon className="h-5 w-5 text-[var(--color-primary)]" />
                </span>
                <div className="min-w-0">
                  <dt className="text-base font-medium text-[var(--color-foreground)]">
                    {term}
                  </dt>
                  <dd className="mt-1 text-base font-normal leading-relaxed text-[var(--color-foreground)]/70">
                    {description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
