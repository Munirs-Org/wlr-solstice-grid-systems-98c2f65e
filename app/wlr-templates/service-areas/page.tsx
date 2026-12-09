import type { Metadata } from "next";

import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceBento from "../../components/wlr-templates-service-areas-service-bento";
import WlrTemplatesServiceAreasCoverageFaq from "../../components/wlr-templates-service-areas-coverage-faq";
import WlrTemplatesServiceAreasCta from "../../components/wlr-templates-service-areas-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Architectural Solar in Austin | Solstice Grid Systems",
  description:
    "Explore custom solar roof arrays, whole-home battery storage, EV charging integration, and commercial solar-plus-storage in Austin.",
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