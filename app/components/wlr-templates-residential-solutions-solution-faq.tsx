import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What makes a roof suitable for architectural solar?",
    a: "Roof condition, usable area and shade help determine where an array can fit. During a site assessment we review orientation, structural condition and any obstructions before recommending a layout.",
  },
  {
    q: "Can solar provide power during an outage?",
    a: "Backup requires a system designed to operate during an outage. Pairing solar with battery storage and the right transfer equipment lets selected circuits keep running when the grid is down.",
  },
  {
    q: "Can EV charging be part of the design?",
    a: "Yes. Your charging needs and your home's electrical capacity help guide how the array, storage and charger are sized and integrated together.",
  },
  {
    q: "How long does a typical residential installation take?",
    a: "Most residential projects move from design to activation over several weeks, with the on-roof work itself usually finished in a few days once permits and equipment are in place.",
  },
  {
    q: "Do you handle permitting and utility interconnection?",
    a: "Yes. We prepare the permit set, coordinate with the local authority and manage utility interconnection paperwork so the process stays on one track.",
  },
];

export default function WlrTemplatesResidentialSolutionsSolutionFaq() {
  return (
    <section
      id="solution-questions"
      aria-labelledby="solution-questions-heading"
      className="w-full bg-[var(--color-surface-alt)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-4 md:col-start-9 md:row-start-1">
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Answers before you commit
            </p>
            <h2
              id="solution-questions-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl"
            >
              Residential Solar Questions
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#aeb6bf]">
              Straightforward answers to the questions homeowners ask most
              before designing an array.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-1 md:row-start-1">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-[var(--color-foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    <span className="min-w-0">{item.q}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[#aeb6bf]">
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
