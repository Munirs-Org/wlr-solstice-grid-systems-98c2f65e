import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesServiceBento from "../../components/wlr-templates-local-services-service-bento";
import WlrTemplatesLocalServicesFaq from "../../components/wlr-templates-local-services-faq";
import WlrTemplatesLocalServicesCta from "../../components/wlr-templates-local-services-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Solstice | Wlr Templates/Local Services (Overview)",
  description:
    "Discover wlr templates/local services with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesServiceBento />
      <WlrTemplatesLocalServicesFaq />
      <WlrTemplatesLocalServicesCta />
    </>
  );
}