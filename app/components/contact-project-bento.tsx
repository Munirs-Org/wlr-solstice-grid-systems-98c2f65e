import type { Metadata } from "next";

const tiles = [
  {
    src: "/assets/images/home__product-grid__card-image.jpg",
    alt: "Solar panels arranged across a sloped residential roof.",
    caption: "Rooftop arrays shaped to the roof plane",
    large: true,
  },
  {
    src: "/assets/images/home__features__card-image-3.jpg",
    alt: "A home battery and EV charger mounted in a garage.",
    caption: "Home backup and EV charging in one system",
    large: false,
  },
  {
    src: "/assets/images/about__features-2__card-image.jpg",
    alt: "Battery enclosures beside a commercial building with rooftop solar.",
    caption: "Commercial storage paired with rooftop generation",
    large: false,
  },
];

export default function ContactProjectBento() {
  const [large, ...companions] = tiles;

  return (
    <section
      id="system-context"
      aria-labelledby="system-context-heading"
      className="w-full bg-[#1f242b] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="system-context-heading"
            className="text-2xl font-semibold text-[#edf1f5] md:text-3xl"
          >
            Solar and Storage in Context
          </h2>
          <p className="mt-3 text-base font-normal text-[#edf1f5]/70">
            See where rooftop arrays, home backup, EV charging, and commercial
            storage fit into a property.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:grid-rows-2">
          <figure className="overflow-hidden rounded-[14px] border border-[#2e3238] bg-[#171b20] md:row-span-2">
            <div className="aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[520px]">
              <img
                src={large.src}
                alt={large.alt}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm font-medium text-[#edf1f5]/80">
              {large.caption}
            </figcaption>
          </figure>

          {companions.map((tile) => (
            <figure
              key={tile.src}
              className="overflow-hidden rounded-[14px] border border-[#2e3238] bg-[#171b20]"
            >
              <div className="aspect-[16/9] w-full">
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-medium text-[#edf1f5]/80">
                {tile.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
