import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ResidentialSolarStoragePhotoBento() {
  return (
    <section
      id="residential-systems"
      aria-labelledby="residential-systems-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Residential systems
          </p>
          <h2
            id="residential-systems-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Explore Architectural Solar and Home Storage
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,theme(colors.slate.400))]">
            Architectural solar, whole-home battery storage, and EV charging
            integration designed around the way your property is built.
          </p>
        </div>

        <div className="mt-10 md:mt-12">
          <DynamicPostFeed postTypeSlug="residential-solutions" limit={24} />
        </div>
      </div>
    </section>
  );
}
