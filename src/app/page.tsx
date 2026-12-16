import { CampusTimeline } from "@/components/campus/campus-timeline";
import { ContactSection } from "@/components/contact/contact-section";
import { HeroSection } from "@/components/hero/hero-section";
import { ProjectsSection } from "@/components/projects/projects-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StackSection } from "@/components/stack/stack-section";
import { getProjects } from "@/lib/services/project-service";
import { siteConfig } from "@/lib/site";

export const revalidate = 300;

export default async function HomePage() {
  const { projects, meta } = await getProjects();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "B.Tech Computer Science Student",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.university,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
    },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
    knowsAbout: [
      "Full-stack engineering",
      "Distributed systems",
      "PostgreSQL",
      "Next.js",
      "Systems programming",
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <ProjectsSection projects={projects} meta={meta} />
        <CampusTimeline />
        <StackSection />
        <ContactSection />
      </main>
      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
