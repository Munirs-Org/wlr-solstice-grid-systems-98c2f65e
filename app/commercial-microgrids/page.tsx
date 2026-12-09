import type { Metadata } from "next";
import CommercialMicrogridsAssessmentChecklist from "../components/commercial-microgrids-assessment-checklist";
import CommercialMicrogridsConversionBand from "../components/commercial-microgrids-conversion-band";
import CommercialMicrogridsHero from "../components/commercial-microgrids-hero";
import CommercialMicrogridsPhotoBento from "../components/commercial-microgrids-photo-bento";
import CommercialMicrogridsSystemOverview from "../components/commercial-microgrids-system-overview";

export const metadata: Metadata = {
  title: "Commercial Solar Battery Storage Austin | Solstice",
  description:
    "Discover commercial solar battery storage austin with Solstice Grid Systems. Delivering dependable quality and verified care in Austin. Call us now.",
};

export default function CommercialMicrogridsPage() {
  return (
    <>
      <CommercialMicrogridsHero />
      <CommercialMicrogridsSystemOverview />
      <CommercialMicrogridsPhotoBento />
      <CommercialMicrogridsAssessmentChecklist />
      <CommercialMicrogridsConversionBand />
    </>
  );
}
