/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Solstice Grid Systems",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Residential Solar Storage","href":"/residential-solar-storage"},{"label":"Commercial Microgrids","href":"/commercial-microgrids"},{"label":"Projects","href":"/projects"},{"label":"Site Assessment","href":"/site-assessment"}] },
    cta: {"label":"Book a Site Assessment","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    headerBackground: "#101317",
    navAlignment: "center",
  },
  footer: {
    siteName: "Solstice Grid Systems",
    columns: [{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Austin, TX","href":"/contact?area=austin"},{"label":"West Lake Hills","href":"/contact?area=west-lake-hills"},{"label":"Round Rock","href":"/contact?area=round-rock"},{"label":"Cedar Park","href":"/contact?area=cedar-park"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]},{"title":"Explore","links":[{"label":"Residential Solar Storage","href":"/residential-solar-storage"},{"label":"Commercial Microgrids","href":"/commercial-microgrids"},{"label":"Projects","href":"/projects"},{"label":"Site Assessment","href":"/site-assessment"}]}],
    footerVariants: [],
    backgroundColor: "#171b20",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"serviceAreas":["Austin, TX","West Lake Hills","Round Rock","Cedar Park"]},
    legal: "© 2026 Solstice Grid Systems. All rights reserved.",
  },
};
