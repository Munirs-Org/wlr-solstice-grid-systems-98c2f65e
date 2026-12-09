import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, MapPin, ArrowRight, Check } from "lucide-react";

export interface ServiceAreaData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  sections?: Array<{
    id?: string;
    eyebrow?: string;
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
    stats?: Array<{ value: string; label: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  faqs?: Array<{ question?: string; answer?: string }>;
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string };
  parentArea?: { label?: string; href?: string };
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  content?: Record<string, unknown>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = ((data as unknown as { content?: Record<string, unknown> }).content ||
    {}) as Record<string, unknown>;
  const hero = (data.hero ?? (content.hero as ServiceAreaData["hero"])) ?? {};
  const rawSections = Array.isArray(data.sections) && data.sections.length > 0
    ? data.sections
    : Array.isArray(content.sections)
      ? (content.sections as ServiceAreaData["sections"])
      : [];
  const overview = Array.isArray(data.overview)
    ? data.overview
    : Array.isArray(content.overview)
      ? (content.overview as string[])
      : [];
  const features = Array.isArray(data.features)
    ? data.features
    : Array.isArray(content.features)
      ? (content.features as ServiceAreaData["features"])
      : [];
  const processSteps = Array.isArray(
    (data.process ?? (content.process as ServiceAreaData["process"]))?.steps
  )
    ? ((data.process ?? (content.process as ServiceAreaData["process"])) as NonNullable<ServiceAreaData["process"]>).steps!
    : [];
  const faqs = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
      ? (content.faqs as ServiceAreaData["faqs"])
      : [];
  const cta = (data.cta ?? (content.cta as ServiceAreaData["cta"])) ?? {};

  // Backward-compatible synthesis for older drafts
  const sections: NonNullable<ServiceAreaData["sections"]> =
    rawSections && rawSections.length > 0
      ? rawSections
      : [
          ...(overview.length > 0
            ? [
                {
                  eyebrow: "Local Overview",
                  heading: `Architectural Solar in ${data.title ?? "Your Area"}`,
                  paragraphs: overview,
                },
              ]
            : []),
          ...(features && features.length > 0
            ? [
                {
                  eyebrow: "Capabilities",
                  heading: "Systems We Design & Install Here",
                  paragraphs: [],
                  bullets: features.map(
                    (f) => `${f.title ?? "System"} — ${f.description ?? ""}`.trim()
                  ),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  eyebrow: "Process",
                  heading: "From Site Survey to Energized Array",
                  paragraphs: [],
                  bullets: processSteps.map(
                    (s) =>
                      `${s.stepNumber ?? ""}. ${s.title ?? "Step"} — ${s.description ?? ""}`.trim()
                  ),
                },
              ]
            : []),
        ];

  const heroHeadline = hero.headline ?? data.title ?? "Service Area";
  const heroSub = hero.subheadline ?? "";
  const ctaText = hero.ctaText ?? "Request a Site Assessment";
  const ctaLink = hero.ctaLink ?? "/contact";
  const faqList = faqs ?? [];
  const relatedLinks = data.relatedLinks ?? [];
  const availableServices = data.availableServices ?? [];
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const featuredImage = safeImage(data.featuredImageUrl);

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Hero band */}
      <section className="relative w-full overflow-hidden wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e12] via-[var(--background)] to-transparent pointer-events-none" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-10 pt-16 pb-14 lg:pt-20 lg:pb-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)] border border-[var(--border)] rounded-full px-4 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
              Service Area — {data.title ?? "Texas Hill Country"}
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[var(--foreground)]">
              {heroHeadline}
            </h1>
            {heroSub ? (
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--muted-foreground)]">
                {heroSub}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={ctaLink || "/contact"}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                {ctaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                data-open-quote={data.title}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                Quick Inquiry
              </Link>
            </div>
          </div>
          <div className="relative">
            {featuredImage ? (
              <img
                src={featuredImage}
                alt={`Architectural solar installation by Solstice Grid Systems in ${data.title ?? "the service area"}`}
                loading="eager"
                decoding="sync"
                className="w-full h-64 lg:h-80 object-cover rounded-lg border border-[var(--border)]"
              />
            ) : (
              <div className="w-full h-64 lg:h-80 rounded-lg border border-[var(--border)] bg-[var(--surface)] grid grid-cols-2 gap-3 p-6">
                <div className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] flex flex-col items-center justify-center gap-2 p-4">
                  <Sun className="h-8 w-8 text-[var(--primary)]" aria-hidden="true" />
                  <span className="text-xs text-[var(--muted-foreground)] text-center">
                    Architectural Roof Arrays
                  </span>
                </div>
                <div className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] flex flex-col items-center justify-center gap-2 p-4">
                  <BatteryCharging className="h-8 w-8 text-[var(--primary)]" aria-hidden="true" />
                  <span className="text-xs text-[var(--muted-foreground)] text-center">
                    Whole-Home Battery Storage
                  </span>
                </div>
                <div className="col-span-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] flex items-center gap-3 p-4">
                  <Check className="h-5 w-5 text-[var(--primary)] shrink-0" aria-hidden="true" />
                  <span className="text-xs text-[var(--muted-foreground)]">
                    EV microgrid integration &amp; commercial solar-plus-storage
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chapter rail + deep dives */}
      {sections.length > 0 ? (
        <section className="w-full">
          <div className="mx-auto w-full max-w-6xl px-6 lg:px-10 py-16 lg:py-24 grid gap-12 lg:grid-cols-[80px_1fr]">
            {/* Numbered rail */}
            <nav aria-label="Section index" className="hidden lg:flex flex-col gap-4 pt-2">
              {sections.map((section, i) => {
                const heading = section.heading ?? `Section ${i + 1}`;
                return (
                  <a
                    key={section.id ?? `rail-${i}`}
                    href={`#${section.id ?? `section-${i + 1}`}`}
                    className="text-xs font-mono text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors border-l border-[var(--border)] pl-3 py-1"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </a>
                );
              })}
            </nav>

            <div className="flex flex-col gap-16 lg:gap-24">
              {sections.map((section, i) => {
                const heading = section.heading ?? `Section ${i + 1}`;
                const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
                const bullets = Array.isArray(section.bullets) ? section.bullets : [];
                const stats = Array.isArray(section.stats) ? section.stats : [];
                const tableHeaders = section.table?.headers ?? [];
                const tableRows = section.table?.rows ?? [];
                const hasTable = tableHeaders.length > 0 || tableRows.length > 0;
                const alt = i % 2 === 1;

                return (
                  <article
                    key={section.id ?? `section-${i}`}
                    id={section.id ?? `section-${i + 1}`}
                    className={`scroll-mt-24 rounded-xl border border-[var(--border)] p-6 sm:p-10 ${
                      alt ? "bg-[var(--surface-alt)]" : "bg-[var(--surface)]"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm text-[var(--primary)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.eyebrow ? (
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                          {section.eyebrow}
                        </p>
                      ) : null}
                    </div>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                      {heading}
                    </h2>

                    {paragraphs.length > 0 ? (
                      <div className="mt-5 space-y-4 max-w-3xl">
                        {paragraphs.map((p, pi) => (
                          <p
                            key={`p-${pi}`}
                            className="text-[15px] leading-relaxed text-[var(--muted-foreground)]"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    ) : null}

                    {stats.length > 0 ? (
                      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {stats.map((s, si) => (
                          <div
                            key={`stat-${si}`}
                            className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-5"
                          >
                            <p className="text-2xl font-semibold text-[var(--primary)]">
                              {s.value}
                            </p>
                            <p className="mt-1 text-xs text-[var(--muted-foreground)] leading-snug">
                              {s.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {bullets.length > 0 ? (
                      <ul className="mt-8 space-y-3 max-w-3xl">
                        {bullets.map((b, bi) => (
                          <li key={`b-${bi}`} className="flex items-start gap-3">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                              aria-hidden="true"
                            />
                            <span className="text-[15px] leading-relaxed text-[var(--foreground)]">
                              {b}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {hasTable ? (
                      <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full min-w-[480px] text-left text-sm">
                          {tableHeaders.length > 0 ? (
                            <thead className="bg-[var(--background)]">
                              <tr>
                                {tableHeaders.map((h, hi) => (
                                  <th
                                    key={`th-${hi}`}
                                    scope="col"
                                    className="px-4 py-3 font-semibold text-[var(--foreground)] border-b border-[var(--border)]"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          ) : null}
                          <tbody>
                            {tableRows.map((row, ri) => (
                              <tr
                                key={`tr-${ri}`}
                                className={ri % 2 === 1 ? "bg-[var(--background)]/50" : ""}
                              >
                                {row.map((cell, ci) => (
                                  <td
                                    key={`td-${ri}-${ci}`}
                                    className={`px-4 py-3 border-b border-[var(--border)] last:border-b-0 ${
                                      ci === 0
                                        ? "font-medium text-[var(--foreground)]"
                                        : "text-[var(--muted-foreground)]"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Contextual cross-links */}
      {(relatedLinks.length > 0 || availableServices.length > 0 || data.parentService || data.parentArea) ? (
        <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto w-full max-w-6xl px-6 lg:px-10 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {data.parentService?.href ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--foreground)]">
                  Parent Service
                </h2>
                <Link
                  href={data.parentService.href}
                  className="mt-3 inline-flex items-center gap-2 text-[var(--primary)] hover:underline"
                >
                  {data.parentService.label ?? "View Service"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : null}
            {data.parentArea?.href ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--foreground)]">
                  Parent Area
                </h2>
                <Link
                  href={data.parentArea.href}
                  className="mt-3 inline-flex items-center gap-2 text-[var(--primary)] hover:underline"
                >
                  {data.parentArea.label ?? "View Area"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : null}
            {availableServices.length > 0 ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--foreground)]">
                  Available Here
                </h2>
                <ul className="mt-3 space-y-2">
                  {availableServices.map((s, i) => (
                    <li key={`svc-${i}`}>
                      {s.href ? (
                        <Link
                          href={s.href}
                          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                        >
                          {s.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-[var(--muted-foreground)]">{s.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {relatedLinks.length > 0 ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--foreground)]">
                  Nearby Pages
                </h2>
                <ul className="mt-3 space-y-2">
                  {relatedLinks.map((l, i) => (
                    <li key={`rel-${i}`}>
                      {l.href ? (
                        <Link
                          href={l.href}
                          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                        >
                          {l.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-[var(--muted-foreground)]">{l.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {faqList.length > 0 ? (
        <section className="w-full border-t border-[var(--border)]">
          <div className="mx-auto w-full max-w-3xl px-6 lg:px-10 py-16 lg:py-20">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)] rounded-lg bg-[var(--surface)]">
              {faqList.map((faq, i) => (
                <details key={`faq-${i}`} className="group px-5 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-medium text-[var(--foreground)] list-none">
                    {faq.question ?? ""}
                    <span
                      className="text-[var(--primary)] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer ?? ""}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related service areas */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--surface-alt)]">
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-10 py-14">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Related Service Areas
          </h2>
          <div className="mt-6">
            <DynamicPostFeed
              postTypeSlug="service-areas"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="w-full border-t border-[var(--border)] bg-[#0b0e12] text-white">
        <div className="mx-auto w-full max-w-6xl px-6 lg:px-10 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {cta.headline ?? `Ready to bring architectural solar to ${data.title ?? "your property"}?`}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-200">
              {cta.description ??
                "Schedule a site assessment with Solstice Grid Systems and get a tailored solar-plus-storage design for your property."}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href={cta.buttonLink || "/contact"}
              data-open-quote={data.title}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              {cta.buttonText ?? "Request a Site Assessment"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[var(--primary)]"
            >
              Talk to a Designer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
