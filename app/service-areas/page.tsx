import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasServiceAreaList from "../components/service-areas-service-area-list";
import ServiceAreasPhotoBento from "../components/service-areas-photo-bento";
import ServiceAreasCta from "../components/service-areas-cta";

export const metadata: Metadata = {
  title: "Architectural Solar Service Areas by Solstice - HQ",
  description:
    "Discover architectural solar service areas with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasServiceAreaList />
      <ServiceAreasPhotoBento />
      <ServiceAreasCta />
    </>
  );
}
