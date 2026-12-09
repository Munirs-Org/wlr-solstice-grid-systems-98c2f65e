import Link from "next/link";

const steps = [
  {
    title: "Site Assessment",
    description:
      "We walk the property, measure the roof planes, and review shading, orientation, and electrical capacity on site.",
    href: "/site-assessment",
  },
  {
    title: "System Design",
    description:
      "Array layout, storage sizing, and equipment selection are drafted around the architecture and your energy goals.",
    href: "/residential-solutions/architectural-solar-arrays",
  },
  {
    title: "Install and Monitor",
    description:
      "Permitting, installation, and ongoing monitoring are handled by the same team that designed the system.",
    href: "/residential-solutions/solar-maintenance-and-monitoring",
  },
];

export default function AboutPlanningCards() {
  return (
    <section
      id="about-planning-cards"
      aria-labelledby="about-planning-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
              Planning
            </p>
            <h2
              id="about-planning-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              How Planning Begins
            </h2>
            <p className="mt-4 max-w-[60ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Start with the building and what you want the system to power.
            </p>
          </div>
          <div className="min-w-0">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
              <img
                src="/assets/images/about__features-2__card-image.jpg"
                alt="Commercial property with rooftop solar and an outdoor battery enclosure"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3">
          {steps.map((step) => (
            <Link
              key={step.title}
              href={step.href}
              className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]/85 p-6 backdrop-blur-sm transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <span
                aria-hidden="true"
                className="mb-4 inline-block h-px w-10 bg-[var(--primary)]"
              />
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {step.description}
              </p>
              <span className="mt-auto pt-5 text-sm font-medium text-[var(--primary)]">
                Learn more
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
