import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutEditorialShowcase from "../components/about-editorial-showcase";
import AboutPlanningCards from "../components/about-planning-cards";
import AboutConversionBand from "../components/about-conversion-band";

export const metadata: Metadata = {
  title: "About Solstice Grid Systems: Solstice Grid Systems",
  description:
    "Discover about solstice grid systems with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutEditorialShowcase />
      <AboutPlanningCards />
      <AboutConversionBand />
    </>
  );
}
