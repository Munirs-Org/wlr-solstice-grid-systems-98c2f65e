import HomeHero from "./components/home-hero";
import HomePlanningBento from "./components/home-planning-bento";
import HomeSolarDesignEditorial from "./components/home-solar-design-editorial";
import HomeAssessmentChecklist from "./components/home-assessment-checklist";
import HomeServiceAreaBand from "./components/home-service-area-band";
import HomeAssessmentCta from "./components/home-assessment-cta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomePlanningBento />
      <HomeSolarDesignEditorial />
      <HomeAssessmentChecklist />
      <HomeServiceAreaBand />
      <HomeAssessmentCta />
    </>
  );
}
