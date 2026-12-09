import type { ReactElement } from "react";

const items: { label: string; description: string }[] = [
  {
    label: "Roof alignment",
    description: "Fit the array to the roof's geometry.",
  },
  {
    label: "Backup priorities",
    description: "Identify what needs power during an outage.",
  },
  {
    label: "EV charging",
    description: "Plan for charging alongside the property's other electrical loads.",
  },
];

export default function ProjectsFeatureStrip(): ReactElement {
  return (
    <section
      id="design-priorities"
      aria-labelledby="design-priorities-heading"
      className="wlr-bg-editorial-rules bg-[#1f242b] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="design-priorities-heading"
          className="text-3xl font-semibold tracking-tight text-[#edf1f5]"
        >
          What Shapes the Design
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {items.map((item, index) => (
            <li
              key={item.label}
              className={
                index > 0
                  ? "border-t border-[#2e3238] pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0"
                  : ""
              }
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#f2a33c]"
                />
                <div>
                  <p className="text-sm font-medium tracking-wide text-[#f2a33c]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-base font-normal leading-relaxed text-[#edf1f5]/80">
                    {item.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
