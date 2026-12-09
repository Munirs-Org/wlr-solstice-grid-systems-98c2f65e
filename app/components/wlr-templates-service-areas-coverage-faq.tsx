import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const serviceAreas = [
  { name: "Austin, TX", href: "/service-areas/austin-tx", current: true },
  { name: "West Lake Hills", href: "/service-areas/west-lake-hills", current: false },
  { name: "Round Rock", href: "/service-areas/round-rock", current: false },
  { name: "Cedar Park", href: "/service-areas/cedar-park", current: false },
];

const faqs = [
  {
    q: "Which areas around Austin do you serve?",
    a: "We design and install architectural solar and battery storage in Austin, West Lake Hills, Round Rock, and Cedar Park. If your property sits just outside these areas, reach out through the contact form and we will confirm whether a site visit makes sense.",
  },
  {
    q: "How does a site assessment work?",
    a: "A site assessment reviews roof orientation, shading, structural condition, and your electrical service. We use those findings to propose an array layout and, where relevant, battery storage sized to your actual usage patterns.",
  },
  {
    q: "Can solar be integrated with battery storage and EV charging?",
    a: "Yes. We regularly pair roof arrays with whole-home lithium battery storage and EV charger integration so stored solar energy covers evening loads and vehicle charging instead of exporting everything to the grid.",
  },
  {
    q: "Do you work on commercial properties as well as homes?",
    a: "We do. Alongside residential work, we design commercial solar-plus-storage systems and microgrid configurations for businesses across the Austin metro area.",
  },
  {
    q: "What happens after the design is approved?",
    a: "Once the design and proposal are approved, we handle permitting, installation, and inspection coordination, then walk you through monitoring so you can see production and storage from day one.",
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
          {/* Coverage rail */}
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
              We currently serve four verified areas across the Austin metro.
              The highlighted area matches this page.
            </p>
            <ul className="mt-8 space-y-4">
              {serviceAreas.map((area) => (
                <li key={area.name} className="min-w-0">
                  <a
                    href={area.href}
                    className="group flex items-start gap-3 rounded-[var(--radius-md)] px-3 py-2 -mx-3 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                        area.current
                          ? "bg-[var(--color-primary)]"
                          : "bg-[#4a5058] group-hover:bg-[var(--color-primary)]/70"
                      }`}
                    />
                    <span className="min-w-0">
                      <span
                        className={`block text-base font-medium ${
                          area.current
                            ? "text-[var(--color-foreground)]"
                            : "text-[#c6ccd4] group-hover:text-[var(--color-foreground)]"
                        }`}
                      >
                        {area.name}
                      </span>
                      {area.current ? (
                        <span className="mt-0.5 block text-sm text-[var(--color-primary)]">
                          This service area
                        </span>
                      ) : null}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ accordion */}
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
