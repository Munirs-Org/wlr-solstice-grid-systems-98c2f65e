const items = [
  "Roof condition, pitch, and shade",
  "Recent electricity bills and planned new loads",
  "Circuits or equipment that need backup",
  "Possible battery and EV charger locations",
];

export default function BlogEditorialChecklist() {
  return (
    <section
      aria-labelledby="quote-shapes-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-8">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Cost inputs
            </p>
            <h2
              id="quote-shapes-heading"
              className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl"
            >
              What shapes a solar quote?
            </h2>
            <p className="mt-4 max-w-[45ch] text-base font-normal leading-relaxed text-[#b8bfc7]">
              Bring these details to a conversation about a home system or
              commercial solar plus storage.
            </p>
          </div>

          <ul className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item}
                className="flex min-w-0 items-start gap-3 border-t border-[var(--color-border)] pt-5"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                />
                <span className="text-base font-normal leading-relaxed text-[var(--color-ink)]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
