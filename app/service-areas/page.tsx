import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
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
      
      <section data-wlr-cpt-hub-feed="service-areas" className="mx-auto max-w-6xl px-6 py-12">
        <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
      </section>
<ServiceAreasCta />
    </>
  );
}
