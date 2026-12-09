import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What does a site assessment involve?",
    a: "A site assessment reviews your roof planes, shading, electrical service, and energy usage so the array and any battery storage are sized around how your property actually performs.",
  },
  {
    q: "Do you work on both homes and commercial buildings?",
    a: "Yes. Solstice Grid Systems designs architectural solar arrays and battery storage for residential properties as well as commercial solar-plus-storage and microgrid systems.",
  },
  {
    q: "Which areas do you serve?",
    a: "We design and install throughout Austin, TX, West Lake Hills, Round Rock, and Cedar Park.",
  },
  {
    q: "Can solar and battery storage be added together?",
    a: "They can. Many projects pair a roof array with whole-home lithium storage so essential loads stay powered during outages and excess production is stored rather than exported.",
  },
  {
    q: "How do I get started?",
    a: "Request a site assessment through our contact page. We will review your property details and schedule a time to evaluate the roof, electrical, and usage profile.",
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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
          <div>
            <p className="text-sm font-medium text-[var(--primary)]">
              FAQ
            </p>
            <h2
              id="local-service-faq-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]"
            >
              Common Questions
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Straightforward answers about how we design, assess, and install
              solar and storage systems for properties in the Austin area.
            </p>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-[var(--foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {item.a}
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
