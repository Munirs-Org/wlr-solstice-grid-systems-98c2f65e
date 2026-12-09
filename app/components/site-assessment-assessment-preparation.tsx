import { Check } from "lucide-react";

const materials = [
  "Roof drawings or plans, if available",
  "A recent utility bill",
  "Site notes and a list of equipment you want to keep powered",
];

export default function SiteAssessmentAssessmentPreparation() {
  return (
    <section
      id="assessment-preparation"
      aria-labelledby="assessment-preparation-heading"
      className="wlr-bg-editorial-rules bg-surface-alt py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
              Before the visit
            </p>
            <h2
              id="assessment-preparation-heading"
              className="mt-3 text-3xl font-semibold text-white md:text-4xl"
            >
              Useful Materials
            </h2>
            <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-foreground/70">
              Bring what you have. System size, backup runtime, and cost depend
              on what we find at the site.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-6">
            {materials.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 rounded-[var(--radius-lg)] border border-white/10 bg-card/85 p-5 backdrop-blur-sm"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/15 text-[var(--primary)]"
                >
                  <Check className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="text-base font-normal leading-relaxed text-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
