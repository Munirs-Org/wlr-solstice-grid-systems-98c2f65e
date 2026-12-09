import type { Metadata } from "next";
import WlrTemplatesResidentialSolutionsHero from "../../components/wlr-templates-residential-solutions-hero";
import WlrTemplatesResidentialSolutionsScopeBento from "../../components/wlr-templates-residential-solutions-scope-bento";
import WlrTemplatesResidentialSolutionsSolutionFaq from "../../components/wlr-templates-residential-solutions-solution-faq";
import WlrTemplatesResidentialSolutionsConversionBand from "../../components/wlr-templates-residential-solutions-conversion-band";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Solstice: Wlr Templates/Residential Solutions (HQ)",
  description:
    "Discover wlr templates/residential solutions with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call today.",
};

export default function ResidentialSolutionsPage() {
  return (
    <>
      <WlrTemplatesResidentialSolutionsHero />
      <WlrTemplatesResidentialSolutionsScopeBento />
      <WlrTemplatesResidentialSolutionsSolutionFaq />
      <WlrTemplatesResidentialSolutionsConversionBand />
    </>
  );
}