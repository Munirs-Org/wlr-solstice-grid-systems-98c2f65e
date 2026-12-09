import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceBento from "../../components/wlr-templates-service-areas-service-bento";
import WlrTemplatesServiceAreasCoverageFaq from "../../components/wlr-templates-service-areas-coverage-faq";
import WlrTemplatesServiceAreasCta from "../../components/wlr-templates-service-areas-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas: Solstice Grid Systems",
  description:
    "Discover wlr templates/service areas with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceBento />
      <WlrTemplatesServiceAreasCoverageFaq />
      <WlrTemplatesServiceAreasCta />
    </>
  );
}