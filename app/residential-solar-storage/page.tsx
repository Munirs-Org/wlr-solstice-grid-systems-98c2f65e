import type { Metadata } from "next";
import ResidentialSolarStorageHero from "../components/residential-solar-storage-hero";
import ResidentialSolarStoragePhotoBento from "../components/residential-solar-storage-photo-bento";
import ResidentialSolarStorageBuilderChecklist from "../components/residential-solar-storage-builder-checklist";
import ResidentialSolarStorageAssessmentOverview from "../components/residential-solar-storage-assessment-overview";
import ResidentialSolarStorageConversionBand from "../components/residential-solar-storage-conversion-band";

export const metadata: Metadata = {
  title: "Architectural Solar Residential Solar Storage — HQ",
  description:
    "Discover architectural solar residential solar storage with Solstice Grid Systems. Offering verified quality and support in Austin. Call us now.",
};

export default function ResidentialSolarStoragePage() {
  return (
    <>
      <ResidentialSolarStorageHero />
      <ResidentialSolarStoragePhotoBento />
      <ResidentialSolarStorageBuilderChecklist />
      <ResidentialSolarStorageAssessmentOverview />
      <ResidentialSolarStorageConversionBand />
    </>
  );
}
