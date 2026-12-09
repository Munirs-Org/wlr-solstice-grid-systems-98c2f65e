import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogEditorialBento from "../components/blog-editorial-bento";
import BlogEditorialChecklist from "../components/blog-editorial-checklist";
import BlogCta from "../components/blog-cta";

export const metadata: Metadata = {
  title: "Architectural Solar Blog: Solstice Grid Systems HQ",
  description:
    "Discover architectural solar blog with Solstice Grid Systems. Featuring verified standards and dedicated client care in Austin. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogEditorialBento />
      <BlogEditorialChecklist />
      <BlogCta />
    </>
  );
}
