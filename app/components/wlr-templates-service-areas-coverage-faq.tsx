import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const areas = [
  { name: "Austin, TX", href: "/service-areas/austin-tx", current: true },
  { name: "West Lake Hills", href: "/service-areas/west-lake-hills", current: false },
  { name: "Round Rock", href: "/service-areas/round-rock", current: false },
  { name: "Cedar Park", href: "/service-areas/cedar-park", current: false },
];

const faqs = [
  {
    q: "Which properties do you work with in Austin?",
    a: "We design architectural solar arrays and battery storage for modern homes and commercial buildings across Austin, from contemporary new builds to retrofit projects on older roofs.",
  },
  {
    q: "How does a site assessment work?",
    a: "A site assessment reviews roof orientation, shading, structural condition, and electrical capacity. We use those findings to recommend an array layout, storage sizing, and a realistic project scope.",
  },
  {
    q: "Do you install battery storage alongside solar?",
    a: "Yes. Whole-home lithium battery storage is a core part of our work, and we size it against your usage patterns so stored energy supports evening loads and outages.",
  },
  {
    q: "Can you integrate EV charging into the system?",
    a: "We plan EV charger integration as part of the overall energy design, coordinating the charger, storage, and solar production so the whole system works together.",
  },
  {
    q: "What areas around Austin do you serve?",
    a: "We design and install in Austin, West Lake Hills, Round Rock, and Cedar Park. If your property is nearby, a site assessment is the best first step.",
  },
];

export default function WlrTemplatesServiceAreasCoverageFaq() {
  return (
    <section
      id="area-coverage-faq"
      aria-labelledby="area-coverage-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-10">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Coverage
            </p>
            <h2
              id="area-coverage-faq-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]"
            >
              Local Coverage and FAQs
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#a8b0ba]">
              We design and install across four verified service areas in the
              Austin region. The current area is Austin, TX.
            </p>
            <ul className="mt-8 space-y-4">
              {areas.map((area) => (
                <li key={area.name} className="min-w-0">
                  <Link
                    href={area.href}
                    className="group flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <span className="min-w-0 truncate text-base font-medium text-[var(--color-foreground)]">
                      {area.name}
                    </span>
                    {area.current ? (
                      <span className="ml-auto shrink-0 text-xs font-medium text-[var(--color-primary)]">
                        This service area
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[#a8b0ba]">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
