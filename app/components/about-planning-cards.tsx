import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Site Assessment",
    description:
      "We walk the roof, review orientation and shading, and map the usable surface before any design work starts.",
    href: "/site-assessment",
    image: "/assets/images/about__features-2__card-image.jpg",
    alt: "Commercial property with rooftop solar and an outdoor battery enclosure",
  },
  {
    title: "Design and Engineering",
    description:
      "Array layout, storage sizing, and electrical planning are drawn around the architecture of the property.",
    href: "/residential-solutions/architectural-solar-arrays",
  },
  {
    title: "Install and Monitoring",
    description:
      "Permitting, installation, and long-term monitoring are handled by the same team from start to finish.",
    href: "/residential-solutions/solar-maintenance-and-monitoring",
  },
];

export default function AboutPlanningCards() {
  return (
    <section
      id="planning"
      aria-labelledby="planning-heading"
      className="bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
            Process
          </p>
          <h2
            id="planning-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            How Planning Begins
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Start with the building and what you want the system to power.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {card.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                  {card.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-[var(--primary)]">
                  Learn more
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
