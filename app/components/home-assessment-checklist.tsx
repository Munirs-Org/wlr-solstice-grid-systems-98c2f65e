import Link from "next/link";
import { Check } from "lucide-react";

const checklistItems = [
  {
    title: "Roof planes and shade",
    body: "We map each usable roof plane, measure orientation and tilt, and note where shade from trees or neighboring structures cuts production across the day.",
  },
  {
    title: "Electrical service and equipment placement",
    body: "We review your main service panel, available breaker space, and where arrays, inverters, and batteries can sit cleanly without compromising the architecture.",
  },
  {
    title: "What you want to keep running during an outage",
    body: "We identify the circuits that matter most to you so a battery-backed system is sized around real priorities instead of generic assumptions.",
  },
  {
    title: "EV charging needs",
    body: "We look at parking, existing wiring, and daily driving patterns to plan charger placement and load management alongside solar and storage.",
  },
];

export default function HomeAssessmentChecklist() {
  return (
    <section
      id="assessment-scope"
      aria-labelledby="assessment-scope-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">
              Site Assessment
            </p>
            <h2
              id="assessment-scope-heading"
              className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
            >
              What a Site Assessment Can Tell You
            </h2>
            <p className="mt-4 max-w-sm text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Find out what fits your property before committing to a system
              design.
            </p>
            <Link
              href="/site-assessment"
              className="mt-8 inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              See What to Expect
            </Link>
          </div>

          <ul className="min-w-0 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {checklistItems.map((item) => (
              <li key={item.title} className="flex gap-4 py-6 first:pt-0 last:pb-0">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--primary)]/40 bg-[var(--primary)]/10"
                >
                  <Check className="h-3.5 w-3.5 text-[var(--primary)]" strokeWidth={2.5} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-medium text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                    {item.body}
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
