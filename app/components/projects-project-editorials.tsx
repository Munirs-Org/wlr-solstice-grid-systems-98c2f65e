import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Editorial = {
  href: string;
  badge: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  imageSide: "left" | "right";
};

const editorials: Editorial[] = [
  {
    href: "/residential-solar-storage",
    badge: "Residential",
    title: "Architectural Solar for the Home",
    copy: "Roof planes, setbacks, and backup priorities shape each residential array. We design solar and whole-home battery storage around the way the property is actually used.",
    image: "/assets/images/home__features__card-image-3.jpg",
    alt: "Wall-mounted home battery and EV charger inside a residential garage.",
    imageSide: "left",
  },
  {
    href: "/commercial-microgrids",
    badge: "Commercial",
    title: "Commercial Solar and Battery Storage",
    copy: "Larger loads and demand charges call for a different approach. We plan commercial solar-plus-storage systems that pair production with the storage capacity a facility needs.",
    image: "/assets/images/about__features-2__card-image.jpg",
    alt: "Commercial building with a solar array and adjacent battery equipment.",
    imageSide: "right",
  },
];

export default function ProjectsProjectEditorials() {
  return (
    <section
      id="explore-projects"
      aria-labelledby="explore-projects-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Projects</p>
          <h2
            id="explore-projects-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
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
              className="group grid grid-cols-1 gap-6 overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]/85 backdrop-blur-sm transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              <div
                className={
                  item.imageSide === "left"
                    ? "min-w-0 md:col-span-5 md:order-1"
                    : "min-w-0 md:col-span-5 md:order-2"
                }
              >
                <div className="aspect-[4/3] h-full w-full overflow-hidden md:aspect-auto md:min-h-[280px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div
                className={
                  item.imageSide === "left"
                    ? "flex min-w-0 flex-col justify-center p-6 md:col-span-7 md:order-2 md:p-10"
                    : "flex min-w-0 flex-col justify-center p-6 md:col-span-7 md:order-1 md:p-10"
                }
              >
                <span className="mb-1.5 inline-flex max-w-full items-center rounded-[var(--radius-sm)] border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--primary)]">
                  {item.badge}
                </span>
                <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-white group-hover:underline md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-prose text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                  {item.copy}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)]">
                  View details
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
