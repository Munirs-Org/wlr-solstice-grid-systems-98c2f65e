import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactForm from "../components/contact-form";
import ContactProjectBento from "../components/contact-project-bento";
import ContactServiceCoverage from "../components/contact-service-coverage";
import ContactCta from "../components/contact-cta";

export const metadata: Metadata = {
  title: "Contact Solstice Grid Systems by Solstice - Center",
  description:
    "Discover contact solstice grid systems with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactProjectBento />
      <ContactServiceCoverage />
      <ContactCta />
    </>
  );
}
