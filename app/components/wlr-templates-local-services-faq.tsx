import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What does a site assessment involve?",
    answer:
      "A designer visits the property, documents roof planes, shading, and electrical capacity, then reviews usage patterns with you. The visit produces a layout recommendation and a clear basis for pricing, with no obligation to proceed.",
  },
  {
    question: "How long does a typical installation take?",
    answer:
      "Most residential projects are installed within a few days once permits and utility approvals are in place. Design and permitting timelines vary by jurisdiction, and we give you a schedule specific to your property before work begins.",
  },
  {
    question: "Do you work on both homes and commercial buildings?",
    answer:
      "Yes. We design architectural solar arrays and battery storage for residences, and solar-plus-storage systems and microgrids for commercial properties across the Austin area.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We design and install throughout Austin, TX, West Lake Hills, Round Rock, and Cedar Park. If your property sits just outside these areas, reach out through the contact form and we will confirm availability.",
  },
];

export default function WlrTemplatesLocalServicesFaq() {
  return (
    <section
      id="local-service-faq"
      aria-labelledby="local-service-faq-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <p className="text-sm font-medium text-[var(--primary)]">FAQ</p>
            <h2
              id="local-service-faq-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-white"
            >
              Common Questions
            </h2>
            <p className="mt-4 max-w-sm text-base font-normal leading-relaxed text-muted-foreground">
              Straightforward answers about how we design, quote, and install
              solar and storage systems.
            </p>
          </div>

          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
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
