import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, Zap, ArrowRight, MapPin, Check, ChevronDown } from "lucide-react";

export interface LocalServiceData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string } | string;
  parentArea?: { label?: string; href?: string } | string;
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
    stats?: Array<{ value?: string; label?: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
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
  if (url.includes("/api/sites/")) return null;
  if (url.includes("localhost")) return null;
  return url;
}

function linkHref(link?: string): string {
  if (!link || typeof link !== "string") return "/contact";
  return link;
}

function linkLabel(label: unknown, fallback: string): string {
  if (typeof label === "string" && label.trim().length > 0) return label;
  return fallback;
}

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
  const content = ((data as unknown as { content?: Record<string, unknown> }).content ||
    {}) as Record<string, unknown>;

  const hero = (data.hero ?? (content.hero as LocalServiceData["hero"]) ?? {}) as NonNullable<
    LocalServiceData["hero"]
  >;
  const rawSections = Array.isArray(data.sections) && data.sections.length > 0
    ? data.sections
    : Array.isArray(content.sections)
      ? (content.sections as LocalServiceData["sections"])
      : undefined;
  const rawOverview = Array.isArray(data.overview)
    ? data.overview
    : Array.isArray(content.overview)
      ? (content.overview as string[])
      : undefined;
  const rawFeatures = Array.isArray(data.features)
    ? data.features
    : Array.isArray(content.features)
      ? (content.features as LocalServiceData["features"])
      : undefined;
  const rawProcess = (data.process ?? (content.process as LocalServiceData["process"]) ?? undefined) as
    | LocalServiceData["process"]
    | undefined;
  const rawFaqs = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
      ? (content.faqs as LocalServiceData["faqs"])
      : undefined;
  const cta = (data.cta ?? (content.cta as LocalServiceData["cta"]) ?? {}) as NonNullable<
    LocalServiceData["cta"]
  >;

  const title = typeof data.title === "string" && data.title.length > 0 ? data.title : "Local Service";
  const slug = typeof data.slug === "string" ? data.slug : "";
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const featuredImage = safeImage(data.featuredImageUrl);

  // Backward-compatible synthesis from overview + features + process steps
  let sections: NonNullable<LocalServiceData["sections"]> = [];
  if (Array.isArray(rawSections) && rawSections.length > 0) {
    sections = rawSections;
  } else {
    const synthesized: NonNullable<LocalServiceData["sections"]> = [];
    const overview = Array.isArray(rawOverview) ? rawOverview : [];
    if (overview.length > 0) {
      synthesized.push({
        id: "overview",
        eyebrow: "Overview",
        heading: `Why ${title} Matters`,
        paragraphs: overview,
      });
    }
    const features = Array.isArray(rawFeatures) ? rawFeatures : [];
    if (features.length > 0) {
      synthesized.push({
        id: "capabilities",
        eyebrow: "Capabilities",
        heading: "Engineering Capabilities",
        bullets: features
          .map((f) =>
            f && typeof f === "object" && typeof f.title === "string"
              ? typeof f.description === "string"
                ? `${f.title} — ${f.description}`
                : f.title
              : ""
          )
          .filter((b): b is string => b.length > 0),
      });
    }
    const steps = rawProcess && Array.isArray(rawProcess.steps) ? rawProcess.steps : [];
    if (steps.length > 0) {
      synthesized.push({
        id: "process",
        eyebrow: "Process",
        heading: "From Site Survey to Energization",
        bullets: steps
          .map((s) =>
            s && typeof s === "object" && typeof s.title === "string"
              ? typeof s.description === "string"
                ? `${s.stepNumber ? `${s.stepNumber}. ` : ""}${s.title} — ${s.description}`
                : s.title
              : ""
          )
          .filter((b): b is string => b.length > 0),
      });
    }
    sections = synthesized;
  }

  const faqs = Array.isArray(rawFaqs) ? rawFaqs : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];

  const heroHeadline =
    typeof hero.headline === "string" && hero.headline.length > 0
      ? hero.headline
      : title;
  const heroSub =
    typeof hero.subheadline === "string" ? hero.subheadline : "";
  const heroCtaText =
    typeof hero.ctaText === "string" && hero.ctaText.length > 0
      ? hero.ctaText
      : "Request a Site Assessment";
  const heroCtaLink = linkHref(hero.ctaLink);

  const ctaHeadline =
    typeof cta.headline === "string" && cta.headline.length > 0
      ? cta.headline
      : "Ready to Design Your Solar-Plus-Storage System?";
  const ctaDescription = typeof cta.description === "string" ? cta.description : "";
  const ctaButtonText =
    typeof cta.buttonText === "string" && cta.buttonText.length > 0
      ? cta.buttonText
      : "Get a Custom Quote";
  const ctaButtonLink = linkHref(cta.buttonLink);

  const parentServiceLabel =
    data.parentService && typeof data.parentService === "object"
      ? typeof data.parentService.label === "string"
        ? data.parentService.label
        : ""
      : typeof data.parentService === "string"
        ? data.parentService
        : "";
  const parentAreaLabel =
    data.parentArea && typeof data.parentArea === "object"
      ? typeof data.parentArea.label === "string"
        ? data.parentArea.label
        : ""
      : typeof data.parentArea === "string"
        ? data.parentArea
        : "";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ── Asymmetric editorial hero ─────────────────────────── */}
      <section className="relative w-full overflow-hidden wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0e12] via-[var(--background)] to-transparent pointer-events-none" />
        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10 pt-16 pb-14 lg:pt-20 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-xs font-medium tracking-wide uppercase text-[var(--muted-foreground)]">
                <Sun className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                Solstice Grid Systems
              </span>
              {typeof data.category === "string" && data.category.length > 0 ? (
                <span className="inline-flex items-center rounded-full bg-[var(--primary)] px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-[var(--primary-foreground)]">
                  {data.category}
                </span>
              ) : null}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[var(--foreground)]">
              {heroHeadline}
            </h1>
            {heroSub ? (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted-foreground)]">
                {heroSub}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={heroCtaLink}
                data-open-quote={title}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                {heroCtaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                Talk to an Engineer
              </Link>
            </div>
            {parentServiceLabel || parentAreaLabel ? (
              <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
                <MapPin className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                {parentServiceLabel ? <span>{parentServiceLabel}</span> : null}
                {parentServiceLabel && parentAreaLabel ? <span aria-hidden="true">·</span> : null}
                {parentAreaLabel ? <span>{parentAreaLabel}</span> : null}
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl shadow-black/40">
              {featuredImage ? (
                <img
                  src={featuredImage}
                  alt={`${heroHeadline} — featured project by Solstice Grid Systems`}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-64 lg:h-80 object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-64 lg:h-80 rounded-lg bg-[var(--surface-alt)] flex items-center justify-center">
                  <BatteryCharging className="h-16 w-16 text-[var(--primary)]" aria-hidden="true" />
                </div>
              )}
              <div className="grid grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)] mt-2 pt-0">
                {[
                  { icon: Sun, value: "25 yr", label: "Array Warranty" },
                  { icon: BatteryCharging, value: "40+ kWh", label: "Storage Capacity" },
                  { icon: Zap, value: "UL 9540", label: "Certified Systems" },
                ].map((kpi) => (
                  <div key={kpi.label} className="px-3 py-4 text-center">
                    <kpi.icon className="mx-auto h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                    <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{kpi.value}</p>
                    <p className="text-[11px] text-[var(--muted-foreground)]">{kpi.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Telemetry / highlights strip ──────────────────────── */}
      {tags.length > 0 ? (
        <div className="w-full border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
              Service Coverage
            </span>
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 text-sm text-[var(--muted-foreground)]"
              >
                <Check className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {/* ── Long-form sections: left-rail eyebrow + sticky heading ── */}
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 py-16 lg:py-24">
        <div className="space-y-20 lg:space-y-28">
          {sections.map((section, idx) => {
            const heading = typeof section.heading === "string" ? section.heading : "";
            const eyebrow = typeof section.eyebrow === "string" ? section.eyebrow : "";
            const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets = Array.isArray(section.bullets) ? section.bullets : [];
            const stats = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders = section.table?.headers ?? [];
            const tableRows = section.table?.rows ?? [];
            const sectionId =
              typeof section.id === "string" && section.id.length > 0
                ? section.id
                : `section-${idx}`;
            if (!heading && paragraphs.length === 0 && bullets.length === 0 && stats.length === 0 && tableRows.length === 0) {
              return null;
            }
            return (
              <section key={sectionId} id={sectionId} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-24">
                    {eyebrow ? (
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-3">
                        {eyebrow}
                      </p>
                    ) : null}
                    <h2 className="text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-[var(--foreground)]">
                      {heading}
                    </h2>
                    <div className="mt-4 h-px w-16 bg-[var(--primary)]" aria-hidden="true" />
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-6">
                  {paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-[var(--muted-foreground)]">
                      {para}
                    </p>
                  ))}
                  {stats.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      {stats.map((stat, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
                        >
                          <p className="text-2xl font-semibold text-[var(--primary)]">
                            {typeof stat.value === "string" ? stat.value : ""}
                          </p>
                          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                            {typeof stat.label === "string" ? stat.label : ""}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {bullets.length > 0 ? (
                    <ul className="space-y-3 pt-2">
                      {bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          <span className="text-base leading-relaxed text-[var(--foreground)]">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {tableRows.length > 0 ? (
                    <div className="overflow-x-auto rounded-lg border border-[var(--border)] pt-0">
                      <table className="w-full min-w-[560px] text-left text-sm">
                        {tableHeaders.length > 0 ? (
                          <thead>
                            <tr className="bg-[var(--surface-alt)]">
                              {tableHeaders.map((h, hIdx) => (
                                <th
                                  key={hIdx}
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
                          {tableRows.map((row, rIdx) => (
                            <tr key={rIdx} className="border-b border-[var(--border)] last:border-b-0">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-[var(--muted-foreground)]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* ── Contextual links ──────────────────────────────────── */}
      {relatedLinks.length > 0 || availableServices.length > 0 ? (
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedLinks.length > 0 ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4">Nearby Service Areas</h2>
                <ul className="space-y-2">
                  {relatedLinks.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={linkHref(link.href)}
                        className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {linkLabel(link.label, "View service area")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {availableServices.length > 0 ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4">Related Services</h2>
                <ul className="space-y-2">
                  {availableServices.map((svc, idx) => (
                    <li key={idx}>
                      <Link
                        href={linkHref(svc.href)}
                        className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                      >
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {linkLabel(svc.label, "View service")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* ── FAQ accordion ─────────────────────────────────────── */}
      {faqs.length > 0 ? (
        <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto max-w-4xl px-6 lg:px-10 py-16 lg:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-3">
              Answers
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] open:border-[var(--primary)]/50"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm sm:text-base font-medium text-[var(--foreground)] list-none">
                    {typeof faq.question === "string" ? faq.question : ""}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {typeof faq.answer === "string" ? faq.answer : ""}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── Related local services feed ───────────────────────── */}
      <section className="w-full border-t border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-2">
                Explore Further
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                Related Local Services
              </h2>
            </div>
          </div>
          <DynamicPostFeed
            postTypeSlug="local-services"
            contextual={{ currentSlug: slug, tags }}
            limit={3}
          />
        </div>
      </section>

      {/* ── High-contrast closing CTA band ────────────────────── */}
      <section className="w-full bg-[var(--primary)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--primary-foreground)]">
              {ctaHeadline}
            </h2>
            {ctaDescription ? (
              <p className="mt-3 text-base leading-relaxed text-[var(--primary-foreground)]/85">
                {ctaDescription}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href={ctaButtonLink}
              data-open-quote={title}
              className="inline-flex items-center gap-2 rounded-md bg-[#14161a] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-[#14161a]/40 px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#14161a]/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LocalServiceTemplate;
