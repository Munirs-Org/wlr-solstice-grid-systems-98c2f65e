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
      className="wlr-bg-editorial-rules bg-[var(--surface-alt,#1f242b)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#f2a33c]">
              Before the visit
            </p>
            <h2
              id="assessment-preparation-heading"
              className="mt-3 text-3xl font-semibold md:text-4xl text-white"
            >
              Useful Materials
            </h2>
            <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-[#edf1f5]/70">
              Bring what you have. System size, backup runtime, and cost depend
              on what we find at the site.
            </p>
          </div>
          <ul className="space-y-4">
            {materials.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[var(--radius-lg,14px)] border border-[#2e3238] bg-[#171b20]/85 p-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2a33c]/15 text-[#f2a33c]"
                >
                  <Check className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="text-base font-normal leading-relaxed text-[#edf1f5]">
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
