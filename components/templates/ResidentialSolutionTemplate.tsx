import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Sun, BatteryCharging, PlugZap, Building2, ArrowRight, Check } from "lucide-react";

export interface ResidentialSolutionData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: Record<string, unknown>;
  sections?: SectionBlock[];
  overview?: string[];
  features?: FeatureItem[];
  process?: { steps?: ProcessStep[] };
  faqs?: FaqItem[];
  cta?: Record<string, unknown>;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: string[];
  availableServices?: string[];
  parentService?: string;
  parentArea?: string;
  content?: Record<string, any>;
}

interface SectionBlock {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value: string; label: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

interface FeatureItem {
  title?: string;
  description?: string;
}

interface ProcessStep {
  stepNumber?: number;
  title?: string;
  description?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

function safeImage(url?: string): string | null {
  if (!url || typeof url !== "string") return null;
  if (url.includes("/api/sites/") || url.includes("localhost")) return null;
  return url;
}

function asString(v: unknown, fallback = ""): string {
  return typeof v === "string" && v.length > 0 ? v : fallback;
}

export function ResidentialSolutionTemplate({ data }: { data: ResidentialSolutionData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = (data.hero ?? content.hero ?? {}) as Record<string, unknown>;
  const sections: SectionBlock[] =
    Array.isArray(data.sections) && data.sections.length > 0
      ? data.sections
      : Array.isArray(content.sections)
      ? (content.sections as SectionBlock[])
      : [];
  const overview: string[] = Array.isArray(data.overview)
    ? data.overview
    : Array.isArray(content.overview)
    ? content.overview
    : [];
  const features: FeatureItem[] = Array.isArray(data.features)
    ? data.features
    : Array.isArray(content.features)
    ? content.features
    : [];
  const processSteps: ProcessStep[] = Array.isArray((data.process as { steps?: ProcessStep[] })?.steps)
    ? ((data.process as { steps?: ProcessStep[] }).steps as ProcessStep[])
    : Array.isArray((content.process as { steps?: ProcessStep[] })?.steps)
    ? ((content.process as { steps?: ProcessStep[] }).steps as ProcessStep[])
    : [];
  const faqs: FaqItem[] = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
    ? content.faqs
    : [];
  const cta = (data.cta ?? content.cta ?? {}) as Record<string, unknown>;

  const title = asString(data.title, "Residential Solution");
  const category = asString(data.category);
  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const featuredImage = safeImage(data.featuredImageUrl);

  const heroHeadline = asString(hero.headline, title);
  const heroSubheadline = asString(hero.subheadline);
  const heroCtaText = asString(hero.ctaText, "Request a Site Assessment");
  const heroCtaLink = asString(hero.ctaLink, "/contact");

  const ctaHeadline = asString(cta.headline, "Ready to power your property with Solstice?");
  const ctaDescription = asString(cta.description);
  const ctaButtonText = asString(cta.buttonText, "Book a Consultation");
  const ctaButtonLink = asString(cta.buttonLink, "/contact");

  // Backward-compatible synthesis from overview + features + process
  const resolvedSections: SectionBlock[] =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [{ heading: `Understanding ${title}`, paragraphs: overview }]
            : []),
          ...(features.length > 0
            ? [
                {
                  eyebrow: "Deliverables",
                  heading: `What ${title} Delivers`,
                  bullets: features.map((f: FeatureItem) =>
                    `${asString(f.title, "Capability")}${f.description ? ` — ${f.description}` : ""}`
                  ),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  eyebrow: "Deployment",
                  heading: "From Survey to Switch-On",
                  bullets: processSteps.map(
                    (s: ProcessStep) =>
                      `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${asString(s.title, "Phase")}${
                        s.description ? ` — ${s.description}` : ""
                      }`
                  ),
                },
              ]
            : []),
        ];

  const relatedLinks: string[] = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices: string[] = Array.isArray(data.availableServices)
    ? data.availableServices
    : [];

  const iconSet = [Sun, BatteryCharging, PlugZap, Building2];

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HERO — asymmetric editorial split */}
      <section className="relative w-full overflow-hidden border-b border-[var(--border)] wlr-bg-editorial-rules">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 pt-14 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-20 lg:pb-20">
          <div className="flex flex-col justify-center">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              {category ? (
                <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium uppercase tracking-widest text-[var(--muted-foreground)]">
                  {category}
                </span>
              ) : null}
              <span className="text-xs font-medium uppercase tracking-widest text-[var(--primary)]">
                Solstice Grid Systems
              </span>
            </div>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.4rem]">
              {heroHeadline}
            </h1>
            {heroSubheadline ? (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]">
                {heroSubheadline}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={heroCtaLink || "/contact"}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
                data-open-quote={title}
              >
                {heroCtaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                Talk to an Engineer
              </Link>
            </div>
            {tags.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-2">
                {tags.map((t: string) => (
                  <li
                    key={t}
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--muted-foreground)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Featured media / KPI proof frame */}
          <div className="relative flex flex-col justify-center">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {featuredImage ? (
                <img
                  src={featuredImage}
                  alt={`${title} installation by Solstice Grid Systems`}
                  loading="eager"
                  decoding="sync"
                  className="h-64 w-full object-cover lg:h-80"
                />
              ) : (
                <div className="flex h-64 w-full items-center justify-center bg-[var(--surface-alt)] lg:h-80">
                  <Sun className="h-16 w-16 text-[var(--primary)]" aria-hidden="true" />
                </div>
              )}
              <div className="grid grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)]">
                {[
                  { value: "25yr", label: "Array Warranty" },
                  { value: "99.2%", label: "Uptime Fleet-Wide" },
                  { value: "48h", label: "Quote Turnaround" },
                ].map((kpi) => (
                  <div key={kpi.label} className="px-3 py-4 text-center">
                    <p className="text-lg font-semibold text-[var(--primary)]">{kpi.value}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-wide text-[var(--muted-foreground)]">
                      {kpi.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry / highlights strip */}
      <section className="w-full border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-px px-6 py-8 sm:grid-cols-4">
          {iconSet.map((Icon, i) => (
            <div key={i} className="flex items-center gap-3 px-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--surface-alt)] text-[var(--primary)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-sm text-[var(--muted-foreground)]">
                {
                  [
                    "Architectural roof integration",
                    "Lithium whole-home storage",
                    "EV microgrid ready",
                    "Commercial scale-out",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Long-form sections — sticky left rail */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-24">
          {resolvedSections.map((section: SectionBlock, idx: number) => {
            const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
            const stats: Array<{ value: string; label: string }> = Array.isArray(section.stats)
              ? section.stats
              : [];
            const tableHeaders: string[] = Array.isArray(section.table?.headers)
              ? (section.table?.headers as string[])
              : [];
            const tableRows: string[][] = Array.isArray(section.table?.rows)
              ? (section.table?.rows as string[][])
              : [];
            return (
              <div
                key={section.id ?? idx}
                className="grid grid-cols-1 gap-8 border-t border-[var(--border)] py-14 first:border-t-0 first:pt-0 lg:grid-cols-[260px_1fr] lg:gap-16"
              >
                <div className="lg:sticky lg:top-24 lg:self-start">
                  {section.eyebrow ? (
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
                      {section.eyebrow}
                    </p>
                  ) : null}
                  <h2 className="text-2xl font-semibold leading-snug tracking-tight text-[var(--foreground)] lg:text-[1.7rem]">
                    {section.heading}
                  </h2>
                </div>
                <div className="max-w-3xl">
                  {paragraphs.map((p: string, pi: number) => (
                    <p key={pi} className="mb-4 text-base leading-relaxed text-[var(--muted-foreground)]">
                      {p}
                    </p>
                  ))}

                  {stats.length > 0 ? (
                    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {stats.map((s: { value: string; label: string }, si: number) => (
                        <div
                          key={si}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
                        >
                          <p className="text-2xl font-semibold text-[var(--primary)]">{s.value}</p>
                          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {bullets.length > 0 ? (
                    <ul className="my-6 space-y-3">
                      {bullets.map((b: string, bi: number) => (
                        <li key={bi} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]">
                            <Check className="h-3 w-3 text-[var(--primary-foreground)]" aria-hidden="true" />
                          </span>
                          <span className="text-sm leading-relaxed text-[var(--foreground)]">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="my-6 overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="bg-[var(--surface-alt)]">
                            {tableHeaders.map((h: string, hi: number) => (
                              <th
                                key={hi}
                                className="border-b border-[var(--border)] px-4 py-3 font-semibold text-[var(--foreground)]"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], ri: number) => (
                            <tr key={ri} className="bg-[var(--surface)]">
                              {row.map((cell: string, ci: number) => (
                                <td
                                  key={ci}
                                  className="border-b border-[var(--border)] px-4 py-3 text-[var(--muted-foreground)]"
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
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contextual links */}
      {(relatedLinks.length > 0 || availableServices.length > 0 || data.parentService || data.parentArea) ? (
        <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto w-full max-w-7xl px-6 py-10">
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {data.parentService ? (
                <span className="text-[var(--muted-foreground)]">
                  Part of <span className="text-[var(--foreground)]">{data.parentService}</span>
                </span>
              ) : null}
              {data.parentArea ? (
                <span className="text-[var(--muted-foreground)]">
                  Serving <span className="text-[var(--foreground)]">{data.parentArea}</span>
                </span>
              ) : null}
              {relatedLinks.map((l: string, i: number) => (
                <span key={`rl-${i}`} className="text-[var(--muted-foreground)]">
                  {l}
                </span>
              ))}
              {availableServices.map((s: string, i: number) => (
                <span key={`as-${i}`} className="text-[var(--muted-foreground)]">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQ accordion */}
      {faqs.length > 0 ? (
        <section className="w-full border-t border-[var(--border)]">
          <div className="mx-auto w-full max-w-4xl px-6 py-16 lg:py-24">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Questions, Answered Straight
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              {faqs.map((faq: FaqItem, i: number) => (
                <details key={i} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-[var(--foreground)]">
                    {faq.question}
                    <span className="text-[var(--primary)] transition-transform group-open:rotate-45" aria-hidden="true">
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

      {/* Related feed */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto w-full max-w-7xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Related Residential Solutions
          </h2>
          <div className="mt-8">
            <DynamicPostFeed
              postTypeSlug="residential-solutions"
              contextual={{ currentSlug: data.slug, tags: tags }}
              limit={3}
            />
          </div>
        </div>
      </section>

      {/* Closing CTA band */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--primary)]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-6 py-16 text-[var(--primary-foreground)] lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">{ctaHeadline}</h2>
            {ctaDescription ? (
              <p className="mt-3 text-base leading-relaxed opacity-90">{ctaDescription}</p>
            ) : null}
          </div>
          <Link
            href={ctaButtonLink || "/contact"}
            data-open-quote={title}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#14161a] px-7 py-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {ctaButtonText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ResidentialSolutionTemplate;
