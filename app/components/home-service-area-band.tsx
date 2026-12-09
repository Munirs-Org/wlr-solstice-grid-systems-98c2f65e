import Link from "next/link";

const areas = [
  { name: "Austin, TX", href: "/service-areas/austin-tx" },
  { name: "West Lake Hills", href: "/service-areas/west-lake-hills" },
  { name: "Round Rock", href: "/service-areas/round-rock" },
  { name: "Cedar Park", href: "/service-areas/cedar-park" },
];

export default function HomeServiceAreaBand() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="w-full bg-[var(--surface-alt,#1f242b)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="text-center">
          <p className="text-sm font-medium text-[#f2a33c]">Service Areas</p>
          <h2
            id="service-areas-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            Where We Design and Install
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-normal leading-relaxed text-[#edf1f5]/70">
            We design and install architectural solar and storage systems across
            the greater Austin region, working with the character of each
            property.
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#2e3238]">
          {areas.map((area) => (
            <li
              key={area.name}
              className="min-w-0 border-b border-[#2e3238] pb-6 text-center md:border-b-0 md:pb-0 md:px-6"
            >
              <Link
                href={area.href}
                className="inline-block min-w-0 text-base font-medium text-white transition-colors hover:text-[#f2a33c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f242b]"
              >
                {area.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            href="/service-areas"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[#f2a33c] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#f2a33c]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2a33c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f242b]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
