// components/templates/ResidentialSolutionTemplate.tsx
// Canonical shared layout component for Residential Solution post type.
import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export interface ResidentialSolutionData {
  id?: string;
  title: string;
  slug: string;
  category?: string | null;
  tags?: string[];
  featuredImageUrl?: string | null;
  content?: Record<string, unknown>;
  overview?: string[];
  serviceAreas?: string[];
  phone?: string;
  relatedLinks?: Array<{ label: string; href: string; kind?: string }>;
  hero?: {
    headline: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  features?: Array<{ title: string; description: string; icon?: string }>;
  process?: {
    headline?: string;
    steps: Array<{ stepNumber: number; title: string; description: string }>;
  };
  faqs?: Array<{ question: string; answer: string }>;
  cta?: {
    headline: string;
    description?: string;
    buttonText: string;
    buttonLink: string;
  };
  seoMetadata?: {
    metaTitle?: string;
    metaDescription?: string;
    firstH2?: string;
  };
  [key: string]: unknown;
}



export function ResidentialSolutionTemplate({ data }: { data: ResidentialSolutionData }) {
  const content = (data.content && typeof data.content === "object" ? data.content : {}) as Record<string, unknown>;
  const rawHero = (data.hero ?? content.hero ?? {}) as {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  const hero = {
    headline: rawHero.headline || data.title,
    subheadline:
      rawHero.subheadline ||
      (typeof content.excerpt === "string" ? content.excerpt : "") ||
      data.seoMetadata?.metaDescription ||
      "",
    ctaText: rawHero.ctaText || "Request a Quote",
    ctaLink: rawHero.ctaLink || `/contact?service=${encodeURIComponent(data.title)}`,
  };
  const overview = (
    Array.isArray(data.overview)
      ? data.overview
      : Array.isArray(content.overview)
        ? content.overview
        : []
  ).filter((p): p is string => typeof p === "string" && p.trim().length > 0);
  const features = (
    Array.isArray(data.features)
      ? data.features
      : Array.isArray(content.features)
        ? content.features
        : []
  ) as Array<{ title: string; description: string; icon?: string }>;
  const rawProcess = (data.process ?? content.process) as
    | { headline?: string; steps?: Array<{ stepNumber?: number; title: string; description: string }> }
    | undefined;
  const processSteps = Array.isArray(rawProcess?.steps) ? rawProcess!.steps : [];
  const faqs = (
    Array.isArray(data.faqs)
      ? data.faqs
      : Array.isArray(content.faqs)
        ? content.faqs
        : []
  ) as Array<{ question: string; answer: string }>;
  const cta = (data.cta ?? content.cta) as
    | { headline?: string; description?: string; buttonText?: string; buttonLink?: string }
    | undefined;
  const serviceAreas = (
    Array.isArray(data.serviceAreas)
      ? data.serviceAreas
      : Array.isArray(content.serviceAreas)
        ? content.serviceAreas
        : []
  ).filter((a): a is string => typeof a === "string" && a.trim().length > 0);
  const relatedLinks = (
    Array.isArray(data.relatedLinks)
      ? data.relatedLinks
      : Array.isArray(content.relatedLinks)
        ? content.relatedLinks
        : []
  ) as Array<{ label: string; href: string; kind?: string }>;
  const phone =
    typeof data.phone === "string" && data.phone.trim()
      ? data.phone.trim()
      : typeof content.phone === "string" && content.phone.trim()
        ? content.phone.trim()
        : "";
  const safeFeaturedImg =
    data.featuredImageUrl &&
    !data.featuredImageUrl.startsWith("/api/sites/") &&
    !data.featuredImageUrl.startsWith("http://localhost") &&
    !data.featuredImageUrl.startsWith("https://localhost")
      ? data.featuredImageUrl
      : typeof content.featuredImageUrl === "string" &&
          content.featuredImageUrl &&
          !content.featuredImageUrl.startsWith("/api/sites/")
        ? content.featuredImageUrl
        : null;
  const firstH2 = data.seoMetadata?.firstH2 || `About ${data.title}`;

  return (
    <div className="flex-1 min-h-screen bg-background text-foreground flex flex-col">


      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 px-6 sm:px-12 bg-card/50 border-b border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-12">
          <div className="flex-1 min-w-0 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/15 text-primary">
              {data.category || "Residential Solution"}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-[1.12]">
              {hero.headline}
            </h1>
            {hero.subheadline ? (
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {hero.subheadline}
              </p>
            ) : null}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote={data.title}
                data-quote-mode="quote"
                className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity bg-primary text-primary-foreground hover:opacity-90 h-11 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {hero.ctaText || "Request a Quote"}
              </button>
              {phone ? (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-border bg-background text-foreground hover:border-primary h-11 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Call {phone}
                </a>
              ) : (
                <Link
                  href={hero.ctaLink || "/contact"}
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-border bg-background text-foreground hover:border-primary h-11 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Schedule Consultation
                </Link>
              )}
            </div>
          </div>
          {safeFeaturedImg ? (
            <div className="flex-1 w-full max-w-lg aspect-[4/3] relative rounded-xl overflow-hidden shadow-xl border border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={safeFeaturedImg}
                alt={data.title}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
          ) : null}
        </div>
      </section>

      {/* SEO Overview Section */}
      {overview.length > 0 ? (
        <section className="py-16 px-6 sm:px-12 border-b border-border/60">
          <div className="max-w-4xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">{firstH2}</h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              {overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Features / Deliverables Section */}
      {features.length > 0 ? (
        <section className="py-16 sm:py-20 px-6 sm:px-12">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                What&apos;s Included with {data.title}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Clear scope, verified craft standards, and dependable follow-through on every detail.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feat, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-border bg-card space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-primary">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-balance">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Dynamic Process Steps */}
      {processSteps.length > 0 ? (
        <section className="py-16 sm:py-20 px-6 sm:px-12 bg-card/40 border-y border-border">
          <div className="max-w-6xl mx-auto space-y-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              {rawProcess?.headline || "How Our Process Works"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {processSteps.map((st, idx) => (
                <div key={idx} className="relative p-6 rounded-xl border border-border bg-card space-y-3">
                  <span className="w-8 h-8 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center tabular-nums">
                    {st.stepNumber || idx + 1}
                  </span>
                  <h3 className="font-semibold text-lg text-balance">{st.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}



      {/* Service Area & Supporting Cross-Links */}
      {relatedLinks.length > 0 || serviceAreas.length > 0 ? (
        <section className="py-16 px-6 sm:px-12 border-b border-border/60 bg-card/30">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                {relatedLinks.length > 0 ? `Where We Offer ${data.title}` : "Areas We Serve"}
              </h2>
              <p className="text-sm text-muted-foreground">
                Explore localized {data.title} availability and standards across our verified service areas.
              </p>
            </div>
            {relatedLinks.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedLinks.map((lnk, idx) => (
                  <Link
                    key={idx}
                    href={lnk.href}
                    className="group rounded-xl border border-border bg-card p-5 flex items-center justify-between gap-3 hover:border-primary transition-colors"
                  >
                    <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                      {lnk.label}
                    </span>
                    <span className="text-xs font-semibold text-primary shrink-0">View →</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                {serviceAreas.map((area, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {area}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : null}

      {/* FAQs Section */}
      {faqs.length > 0 ? (
        <section className="py-16 sm:py-20 px-6 sm:px-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Answers to common questions about {data.title}.
              </p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group py-5" open={idx === 0}>
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base font-semibold text-foreground text-balance">
                    <span>{faq.question}</span>
                    <span className="text-primary text-lg leading-none shrink-0">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related Sibling Feed (Mode B Contextual Auto-Match) */}
      <section className="py-16 px-6 sm:px-12 bg-card/30 border-t border-border">
        <div className="max-w-6xl mx-auto space-y-8">
          <h2 className="text-2xl font-bold tracking-tight">Related Residential Solutions</h2>
          <DynamicPostFeed
            postTypeSlug="residential-solutions"
            contextual={{
              category: data.category ?? undefined,
              tags: data.tags ?? [],
              currentSlug: data.slug,
            }}
            limit={3}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 px-6 sm:px-12 bg-primary text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance">
            {cta?.headline || "Ready to Schedule " + data.title + "?"}
          </h2>
          {cta?.description ? (
            <p className="text-primary-foreground/85 max-w-xl mx-auto text-base">
              {cta.description}
            </p>
          ) : null}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote={data.title}
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity bg-background text-foreground hover:opacity-90 h-11 px-7 shadow-md"
            >
              {cta?.buttonText || "Request a Quote"}
            </button>
            <Link
              href={cta?.buttonLink || "/contact"}
              className="inline-flex items-center justify-center rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 h-11 px-6"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
