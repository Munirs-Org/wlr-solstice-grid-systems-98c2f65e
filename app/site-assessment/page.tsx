import type { Metadata } from "next";

import SiteAssessmentHero from "../components/site-assessment-hero";
import SiteAssessmentAssessmentScope from "../components/site-assessment-assessment-scope";
import SiteAssessmentAssessmentPreparation from "../components/site-assessment-assessment-preparation";
import SiteAssessmentBookingDialog from "../components/site-assessment-booking-dialog";
import SiteAssessmentCta from "../components/site-assessment-cta";

export const metadata: Metadata = {
  title: "Solstice | Solar Site Assessment Austin (Overview)",
  description:
    "Discover solar site assessment austin with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function SiteAssessmentPage() {
  return (
    <>
      <SiteAssessmentHero />
      <SiteAssessmentAssessmentScope />
      <SiteAssessmentAssessmentPreparation />
      <SiteAssessmentBookingDialog />
      <SiteAssessmentCta />
    </>
  );
}
