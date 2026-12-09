import type { Metadata } from "next";
import ProjectsHero from "../components/projects-hero";
import ProjectsProjectEditorials from "../components/projects-project-editorials";
import ProjectsFeatureStrip from "../components/projects-feature-strip";
import ProjectsCtaBand from "../components/projects-cta-band";

export const metadata: Metadata = {
  title: "Solstice | Architectural Solar Projects (Overview)",
  description:
    "Discover architectural solar projects with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsProjectEditorials />
      <ProjectsFeatureStrip />
      <ProjectsCtaBand />
    </>
  );
}
