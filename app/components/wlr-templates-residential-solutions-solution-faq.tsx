import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What makes a roof suitable for architectural solar?",
    answer:
      "Roof condition, usable area and shade help determine where an array can fit. During a site assessment we review orientation, structural condition and any obstructions before recommending a layout.",
  },
  {
    question: "Can solar provide power during an outage?",
    answer:
      "Backup requires a system designed to operate during an outage. Pairing solar with whole-home battery storage and the right transfer equipment allows selected circuits or the full home to stay powered.",
  },
  {
    question: "Can EV charging be part of the design?",
    answer:
      "Yes. Your charging needs and the home's electrical capacity help guide how the array, storage and charger are sized together so daily driving and household loads stay balanced.",
  },
  {
    question: "How long does a typical residential installation take?",
    answer:
      "Most projects move from signed design to energized system in a few weeks, with permitting and utility approval driving much of the timeline. We confirm a schedule after the site assessment.",
  },
  {
    question: "Do you handle permits and utility interconnection?",
    answer:
      "We prepare and submit permitting and interconnection paperwork for you and coordinate inspections, so the process stays on one accountable team from design through activation.",
  },
];

export default function WlrTemplatesResidentialSolutionsSolutionFaq() {
  return (
    <section
      id="solution-questions"
      aria-labelledby="solution-questions-heading"
      className="w-full bg-[#1f242b] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-4 md:col-start-9 md:row-start-1">
            <p className="text-sm font-medium text-[#f2a33c]">Residential Solar</p>
            <h2
              id="solution-questions-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#edf1f5] md:text-4xl"
            >
              Residential Solar Questions
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[#edf1f5]/70">
              Straight answers to what homeowners ask most before designing an
              array and storage system.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-1 md:row-start-1">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-[#edf1f5] hover:no-underline hover:text-[#f2a33c] focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f242b]">
                    <span className="min-w-0">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[#edf1f5]/70">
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
