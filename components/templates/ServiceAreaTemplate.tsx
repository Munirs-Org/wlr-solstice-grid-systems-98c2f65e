import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, MapPin, ArrowRight, ChevronRight, Zap, Home } from "lucide-react";

export interface ServiceAreaData {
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
    stats?: Array<{ value: string; label: string }>;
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
  content?: Record<string, any>;
}

function isSafeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/")) return null;
  if (url.includes("localhost")) return null;
  return url;
}

function linkLabel(item: { label?: string; href?: string } | string, fallback: string): { label: string; href: string } {
  if (typeof item === "string") return { label: item, href: "/contact" };
  return {
    label: item.label || fallback,
    href: item.href || "/contact",
  };
}

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = data.hero ?? content.hero ?? {};
  const sections =
    Array.isArray(data.sections) && data.sections.length > 0
      ? data.sections
      : Array.isArray(content.sections)
      ? content.sections
      : [];
  const overview = Array.isArray(data.overview) ? data.overview : Array.isArray(content.overview) ? content.overview : [];
  const features = Array.isArray(data.features) ? data.features : Array.isArray(content.features) ? content.features : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : Array.isArray(content.faqs) ? content.faqs : [];
  const cta = data.cta ?? content.cta ?? {};

  const processSteps = Array.isArray(content.process?.steps) ? content.process.steps : [];

  // Backward-compatible synthesis for older drafts
  const resolvedSections: NonNullable<ServiceAreaData["sections"]> =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [
                {
                  id: "overview",
                  eyebrow: "Local Overview",
                  heading: `${data.title ?? "This Service Area"}: Design Context & Grid Conditions`,
                  paragraphs: overview,
                },
              ]
            : []),
          ...(features.length > 0
            ? [
                {
                  id: "offerings",
                  eyebrow: "Offerings",
                  heading: "Architectural Solar & Storage Capabilities Here",
                  paragraphs: [],
                  bullets: features.map((f) => `${f.title ?? ""}${f.title && f.description ? " — " : ""}${f.description ?? ""}`),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  id: "process",
                  eyebrow: "Engagement",
                  heading: "From Site Survey to Commissioning",
                  paragraphs: [],
                  bullets: processSteps.map(
                    (s: { stepNumber?: number; title?: string; description?: string }) =>
                      `${s.stepNumber ? `${String(s.stepNumber).padStart(2, "0")}. ` : ""}${s.title ?? ""}${s.title && s.description ? " — " : ""}${s.description ?? ""}`
                  ),
                },
              ]
            : []),
        ];

  const heroHeadline = hero.headline || data.title || "Architectural Solar & Home Battery Storage";
  const heroSub = hero.subheadline || "";
  const heroCtaText = hero.ctaText || "Request a Site Assessment";
  const heroCtaLink = hero.ctaLink || "/contact";
  const imageUrl = isSafeImage(data.featuredImageUrl);

  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const tags = Array.isArray(data.tags) ? data.tags : [];

  const ctaHeadline = cta.headline || `Plan Your ${data.title ?? "Property"} Solar Installation`;
  const ctaDescription =
    cta.description ||
    "Speak with a Solstice Grid Systems design engineer about architectural solar arrays, lithium battery storage, and EV microgrid integration for your property.";
  const ctaButtonText = cta.buttonText || "Schedule a Consultation";
  const ctaButtonLink = cta.buttonLink || "/contact";

  const parentServiceLink = data.parentService ? linkLabel(data.parentService, "Parent Service") : null;
  const parentAreaLink = data.parentArea ? linkLabel(data.parentArea, "Parent Area") : null;

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ————— Hero band ————— */}
      <section className="relative w-full overflow-hidden wlr-bg-editorial-rules border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 pt-14 pb-10 md:pt-20 md:pb-14">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
            <Link href="/" className="hover:text-[var(--primary)] transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link href="/service-areas" className="hover:text-[var(--primary)] transition-colors">Service Areas</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-[var(--foreground)]">{data.title ?? "Service Area"}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              {data.category ? (
                <p className="mb-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  {data.category}
                </p>
              ) : null}
              <h1 className="text-3xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-white max-w-2xl">
                {heroHeadline}
              </h1>
              {heroSub ? (
                <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[var(--muted-foreground)]">
                  {heroSub}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={heroCtaLink || "/contact"}
                  data-open-quote={data.title}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                >
                  {heroCtaText}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  Talk to a Design Engineer
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`Architectural solar installation by Solstice Grid Systems in ${data.title ?? "the service area"}`}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-72 xl:h-80 object-cover rounded-lg border border-[var(--border)]"
                />
              ) : (
                <div className="w-full h-72 xl:h-80 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between">
                  <div className="flex items-center gap-3">
                    <Sun className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
                    <span className="text-sm font-medium text-white">Solstice Grid Systems</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-[var(--muted-foreground)]">
                      <BatteryCharging className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                      Whole-home lithium storage
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[var(--muted-foreground)]">
                      <Zap className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                      EV microgrid integration
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[var(--muted-foreground)]">
                      <Home className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                      Architectural roof arrays
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ————— Numbered chapter rail: sections ————— */}
      {resolvedSections.length > 0 ? (
        <section className="w-full" aria-label="Area deep dives">
          {resolvedSections.map((section, idx) => {
            const heading = section.heading || "";
            const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets = Array.isArray(section.bullets) ? section.bullets : [];
            const stats = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders = section.table?.headers ?? [];
            const tableRows = section.table?.rows ?? [];
            const hasTable = tableHeaders.length > 0 || tableRows.length > 0;
            const chapterNumber = String(idx + 1).padStart(2, "0");
            const tinted = idx % 2 === 1;

            return (
              <article
                key={section.id ?? `section-${idx}`}
                id={section.id}
                className={`w-full border-b border-[var(--border)] ${tinted ? "bg-[var(--surface)]" : "bg-[var(--background)]"}`}
              >
                <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16 md:py-20">
                  <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
                    {/* Chapter rail */}
                    <div className="lg:sticky lg:top-10 lg:self-start">
                      <span className="block text-4xl md:text-5xl font-semibold tracking-tight text-[var(--primary)]">
                        {chapterNumber}
                      </span>
                      <div className="mt-3 h-px w-16 bg-[var(--border)]" aria-hidden="true" />
                      {section.eyebrow ? (
                        <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                          {section.eyebrow}
                        </p>
                      ) : null}
                    </div>

                    {/* Body */}
                    <div className="min-w-0">
                      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white max-w-2xl">
                        {heading}
                      </h2>

                      {paragraphs.length > 0 ? (
                        <div className="mt-6 space-y-4 max-w-2xl">
                          {paragraphs.map((para, pIdx) => (
                            <p key={pIdx} className="text-[15px] md:text-base leading-relaxed text-[var(--muted-foreground)]">
                              {para}
                            </p>
                          ))}
                        </div>
                      ) : null}

                      {stats.length > 0 ? (
                        <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-px border border-[var(--border)] bg-[var(--border)] rounded-md overflow-hidden">
                          {stats.map((stat, sIdx) => (
                            <div key={sIdx} className="bg-[var(--surface-alt)] p-5">
                              <dt className="text-xs uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                                {stat.label ?? ""}
                              </dt>
                              <dd className="mt-2 text-2xl font-semibold text-white">{stat.value ?? ""}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      {bullets.length > 0 ? (
                        <ul className="mt-8 space-y-3 max-w-2xl">
                          {bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex gap-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {hasTable ? (
                        <div className="mt-8 overflow-x-auto rounded-md border border-[var(--border)]">
                          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                            {tableHeaders.length > 0 ? (
                              <thead>
                                <tr className="bg-[var(--surface-alt)]">
                                  {tableHeaders.map((h, hIdx) => (
                                    <th
                                      key={hIdx}
                                      scope="col"
                                      className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white border-b border-[var(--border)]"
                                    >
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                            ) : null}
                            {tableRows.length > 0 ? (
                              <tbody>
                                {tableRows.map((row, rIdx) => (
                                  <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[var(--surface)]" : ""}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`px-4 py-3 border-b border-[var(--border)] last:border-b-0 ${
                                          cIdx === 0 ? "font-medium text-[var(--foreground)]" : "text-[var(--muted-foreground)]"
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            ) : null}
                          </table>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : null}

      {/* ————— Contextual cross-links ————— */}
      {(relatedLinks.length > 0 || availableServices.length > 0 || parentServiceLink || parentAreaLink) ? (
        <section className="w-full bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-14">
            <div className="grid gap-10 md:grid-cols-2">
              {availableServices.length > 0 ? (
                <div>
                  <h2 className="text-lg font-semibold text-white">Available in {data.title ?? "This Area"}</h2>
                  <ul className="mt-4 space-y-2">
                    {availableServices.map((svc, i) => {
                      const link = linkLabel(svc, `Service ${i + 1}`);
                      return (
                        <li key={i}>
                          <Link
                            href={link.href}
                            className="group inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                          >
                            <ChevronRight className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}

              {relatedLinks.length > 0 ? (
                <div>
                  <h2 className="text-lg font-semibold text-white">Nearby &amp; Related Pages</h2>
                  <ul className="mt-4 space-y-2">
                    {relatedLinks.map((rl, i) => {
                      const link = linkLabel(rl, `Related ${i + 1}`);
                      return (
                        <li key={i}>
                          <Link
                            href={link.href}
                            className="group inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                          >
                            <ChevronRight className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}

              {(parentServiceLink || parentAreaLink) ? (
                <div className="md:col-span-2">
                  <div className="flex flex-wrap gap-3">
                    {parentServiceLink ? (
                      <Link
                        href={parentServiceLink.href}
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                      >
                        {parentServiceLink.label}
                      </Link>
                    ) : null}
                    {parentAreaLink ? (
                      <Link
                        href={parentAreaLink.href}
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors"
                      >
                        {parentAreaLink.label}
                      </Link>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ————— FAQ ————— */}
      {faqs.length > 0 ? (
        <section className="w-full bg-[var(--background)] border-b border-[var(--border)]">
          <div className="mx-auto w-full max-w-3xl px-6 md:px-10 py-16 md:py-20">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Questions from {data.title ?? "Local"} Property Owners
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] border border-[var(--border)] rounded-md overflow-hidden">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group bg-[var(--surface)] open:bg-[var(--surface-alt)]">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-[15px] font-medium text-[var(--foreground)] marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question ?? ""}</span>
                    <span
                      className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer ?? ""}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ————— Related service areas ————— */}
      <section className="w-full bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-14">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white">Related Service Areas</h2>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Neighboring communities served by Solstice Grid Systems across Central Texas.
          </p>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="service-areas"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* ————— Closing conversion band ————— */}
      <section className="w-full wlr-bg-editorial-rules bg-[var(--surface-alt)]">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-16 md:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">{ctaHeadline}</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">{ctaDescription}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={ctaButtonLink || "/contact"}
                data-open-quote={data.title}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                {ctaButtonText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-7 py-3.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                Get a Custom Design Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServiceAreaTemplate;
