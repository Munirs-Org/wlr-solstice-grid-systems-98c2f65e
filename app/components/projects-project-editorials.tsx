import Link from "next/link";
import { ArrowRight } from "lucide-react";

const editorials = [
  {
    href: "/residential-solar-storage",
    badge: "Residential",
    title: "Architectural Solar and Home Storage",
    description:
      "Roof planes, backup priorities, and equipment placement shape how an array and battery come together on a home.",
    image: "/assets/images/home__features__card-image-3.jpg",
    alt: "Wall-mounted home battery and EV charger inside a residential garage.",
    imageSide: "left" as const,
  },
  {
    href: "/commercial-microgrids",
    badge: "Commercial",
    title: "Commercial Solar and Battery Storage",
    description:
      "Load profiles, roof area, and battery siting guide solar-plus-storage systems designed for commercial properties.",
    image: "/assets/images/about__features-2__card-image.jpg",
    alt: "Commercial building with a solar array and adjacent battery equipment.",
    imageSide: "right" as const,
  },
];

export default function ProjectsProjectEditorials() {
  return (
    <section
      id="explore-projects"
      aria-labelledby="explore-projects-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Projects</p>
          <h2
            id="explore-projects-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Explore Architectural Solar Projects
          </h2>
          <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            See how roof shape, backup needs, and equipment placement guide
            solar and storage design.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 [&>a]:md:grid [&>a]:md:grid-cols-12">
          {editorials.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative grid grid-cols-1 gap-6 overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]/85 backdrop-blur-sm transition-colors hover:border-[var(--primary)]/40 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] md:col-span-12 md:grid-cols-12"
            >
              <div
                className={`min-w-0 md:col-span-5 ${
                  item.imageSide === "right" ? "md:order-2" : "md:order-1"
                }`}
              >
                <div className="h-56 w-full overflow-hidden md:h-full md:min-h-[280px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div
                className={`flex min-w-0 flex-col justify-center p-6 md:p-10 md:col-span-7 ${
                  item.imageSide === "right" ? "md:order-1" : "md:order-2"
                }`}
              >
                <span className="mb-1.5 inline-flex max-w-full items-center truncate rounded-[var(--radius-sm)] border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
                  {item.badge}
                </span>
                <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-[var(--foreground)] group-hover:underline md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-prose text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                  {item.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)]">
                  View details
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
