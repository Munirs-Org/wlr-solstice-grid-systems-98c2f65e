import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, PlugZap, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";

export interface LocalServiceData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaLink?: string };
  sections?: Array<{
    id?: string;
    eyebrow?: string;
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    stats?: Array<{ value: string; label: string }>;
    table?: { headers?: string[]; rows?: string[][] };
    layoutHint?: string;
  }>;
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string; title?: string };
  parentArea?: { label?: string; href?: string; title?: string };
  cta?: { headline?: string; description?: string; buttonText?: string; buttonLink?: string };
  content?: Record<string, any>;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

export function LocalServiceTemplate({ data }: { data: LocalServiceData }) {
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
  const processSteps = Array.isArray((data.process ?? content.process)?.steps)
    ? (data.process ?? content.process).steps
    : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : Array.isArray(content.faqs) ? content.faqs : [];
  const cta = data.cta ?? content.cta ?? {};

  const title = data.title ?? "Local Service";
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentService = data.parentService ?? null;
  const parentArea = data.parentArea ?? null;

  // Backward-compatible synthesis from overview/features/process when sections are missing.
  const resolvedSections: NonNullable<LocalServiceData["sections"]> =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [{ heading: `Overview of ${title}`, paragraphs: overview }]
            : []),
          ...(features.length > 0
            ? [
                {
                  heading: "Capabilities & System Options",
                  paragraphs: [],
                  bullets: features.map((f) => [f.title, f.description].filter(Boolean).join(" — ")),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  heading: "From Site Assessment to Energization",
                  paragraphs: [],
                  bullets: processSteps.map(
                    (s: { stepNumber?: number; title?: string; description?: string }) =>
                      `${s.stepNumber ? `Step ${s.stepNumber}. ` : ""}${s.title ?? ""}${s.description ? ` — ${s.description}` : ""}`
                  ),
                },
              ]
            : []),
        ];

  const heroHeadline: string = hero.headline ?? title;
  const heroSub: string = hero.subheadline ?? "";
  const heroCtaText: string = hero.ctaText ?? "Request a Site Assessment";
  const heroCtaLink: string = hero.ctaLink ?? "/contact";
  const featuredImage = safeImage(data.featuredImageUrl);
  const ctaHeadline: string = cta.headline ?? `Plan Your ${title} Project`;
  const ctaDescription: string = cta.description ?? "";
  const ctaButtonText: string = cta.buttonText ?? "Get a Free Quote";
  const ctaButtonLink: string = cta.buttonLink ?? "/contact";

  const kpis = [
    { icon: Sun, value: "25-Year", label: "Array performance warranty" },
    { icon: BatteryCharging, value: "Whole-Home", label: "Lithium backup storage" },
    { icon: PlugZap, value: "EV-Ready", label: "Microgrid integration" },
  ];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HERO — asymmetric editorial split */}
      <section className="relative w-full overflow-hidden bg-[var(--background)] wlr-bg-editorial-rules">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              {data.category ? (
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  {data.category}
                </p>
              ) : null}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-[var(--foreground)]">
                {heroHeadline}
              </h1>
              {heroSub ? (
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">{heroSub}</p>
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
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
                >
                  Talk to a Solar Architect
                </Link>
              </div>
              {tags.length > 0 ? (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {tags.slice(0, 6).map((tag, i) => (
                    <li
                      key={`${tag}-${i}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs text-[var(--muted-foreground)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl shadow-black/40">
                {featuredImage ? (
                  <img
                    src={featuredImage}
                    alt={`${title} — architectural solar installation by Solstice Grid Systems`}
                    loading="eager"
                    decoding="sync"
                    className="h-64 w-full rounded-lg object-cover sm:h-80 lg:h-96"
                  />
                ) : (
                  <div className="flex h-64 w-full items-center justify-center rounded-lg bg-[var(--surface-alt)] sm:h-80 lg:h-96">
                    <Sun className="h-16 w-16 text-[var(--primary)]" aria-hidden="true" />
                  </div>
                )}
                <div className="grid grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)]">
                  {kpis.map((kpi) => (
                    <div key={kpi.label} className="flex flex-col items-center gap-1 px-2 py-4 text-center">
                      <kpi.icon className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[var(--foreground)]">{kpi.value}</span>
                      <span className="text-[11px] leading-tight text-[var(--muted-foreground)]">{kpi.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TELEMETRY / HIGHLIGHTS STRIP */}
      <section className="w-full border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 divide-y divide-[var(--border)] px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-10">
          {[
            "Custom-engineered roof-integrated arrays — no bolt-on racking aesthetics",
            "UL-listed lithium storage sized to your actual load profile",
            "Permitting, interconnection, and utility rebate handling in-house",
          ].map((line) => (
            <p key={line} className="flex items-start gap-3 py-5 text-sm text-[var(--muted-foreground)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
              <span>{line}</span>
            </p>
          ))}
        </div>
      </section>

      {/* BREADCRUMB CONTEXT */}
      {(parentService || parentArea) && (
        <nav aria-label="Service context" className="mx-auto w-full max-w-7xl px-6 pt-10 lg:px-10">
          <ul className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]">
            {parentService?.href ? (
              <li>
                <Link href={parentService.href} className="underline-offset-4 hover:text-[var(--primary)] hover:underline">
                  {parentService.label ?? parentService.title}
                </Link>
              </li>
            ) : null}
            {parentService && parentArea ? <li aria-hidden="true">/</li> : null}
            {parentArea?.href ? (
              <li>
                <Link href={parentArea.href} className="underline-offset-4 hover:text-[var(--primary)] hover:underline">
                  {parentArea.label ?? parentArea.title}
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>
      )}

      {/* LONG-FORM SECTIONS — left-rail eyebrow + sticky heading */}
      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="space-y-20">
          {resolvedSections.map((section, sIdx) => {
            const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets = Array.isArray(section.bullets) ? section.bullets : [];
            const stats = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders = section.table?.headers ?? [];
            const tableRows = section.table?.rows ?? [];
            const headingId = section.id ?? `section-${sIdx}`;
            return (
              <article key={headingId} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-24">
                    {section.eyebrow ? (
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                        {section.eyebrow}
                      </p>
                    ) : null}
                    <h2
                      id={headingId}
                      className="text-2xl font-semibold leading-snug tracking-tight text-[var(--foreground)] sm:text-3xl"
                    >
                      {section.heading}
                    </h2>
                    <div className="mt-4 h-px w-16 bg-[var(--primary)]" aria-hidden="true" />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="space-y-5">
                    {paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-base leading-relaxed text-[var(--muted-foreground)]">
                        {para}
                      </p>
                    ))}
                  </div>

                  {stats.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {stats.map((stat, stIdx) => (
                        <div
                          key={stIdx}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
                        >
                          <p className="text-2xl font-semibold text-[var(--primary)]">{stat.value}</p>
                          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {bullets.length > 0 ? (
                    <ul className="mt-8 space-y-3">
                      {bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3 text-base text-[var(--muted-foreground)]">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-8 overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                            {tableHeaders.map((h, hIdx) => (
                              <th
                                key={hIdx}
                                scope="col"
                                className="px-4 py-3 font-semibold text-[var(--foreground)]"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="border-b border-[var(--border)] last:border-b-0 bg-[var(--surface)]"
                            >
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
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQ ACCORDION */}
      {faqs.length > 0 ? (
        <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto w-full max-w-4xl px-6 py-16 lg:py-24">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]">
              {faqs.map((faq, fIdx) => (
                <details key={fIdx} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[var(--foreground)] marker:hidden">
                    {faq.question}
                    <span
                      className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* RELATED LINKS & SERVICES */}
      {(relatedLinks.length > 0 || availableServices.length > 0) && (
        <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {relatedLinks.length > 0 ? (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Explore Nearby Service Areas</h2>
                <ul className="mt-4 space-y-2">
                  {relatedLinks.map((link, i) =>
                    link.href ? (
                      <li key={i}>
                        <Link
                          href={link.href}
                          className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] underline-offset-4 hover:text-[var(--primary)] hover:underline"
                        >
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                          {link.label ?? link.href}
                        </Link>
                      </li>
                    ) : null
                  )}
                </ul>
              </div>
            ) : null}
            {availableServices.length > 0 ? (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Related Services</h2>
                <ul className="mt-4 space-y-2">
                  {availableServices.map((svc, i) =>
                    svc.href ? (
                      <li key={i}>
                        <Link
                          href={svc.href}
                          className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] underline-offset-4 hover:text-[var(--primary)] hover:underline"
                        >
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                          {svc.label ?? svc.href}
                        </Link>
                      </li>
                    ) : null
                  )}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* RELATED LOCAL SERVICES FEED */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">Related Local Services</h2>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="local-services"
              contextual={{ currentSlug: data.slug, tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* CLOSING CTA BAND */}
      <section className="w-full bg-[var(--primary)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-6 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--primary-foreground)] sm:text-3xl">
              {ctaHeadline}
            </h2>
            {ctaDescription ? (
              <p className="mt-3 text-base leading-relaxed text-[#3a2a10]">{ctaDescription}</p>
            ) : null}
          </div>
          <Link
            href={ctaButtonLink || "/contact"}
            data-open-quote={data.title}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#14161a] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {ctaButtonText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LocalServiceTemplate;
