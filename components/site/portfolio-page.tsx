import { AboutSection } from "./about-section";
import { BackgroundEffects } from "./background-effects";
import { ContactSection } from "./contact-section";
import { ExperienceSection } from "./experience-section";
import { HeroSection } from "./hero-section";
import { Navbar } from "./navbar";
import { PageLoader } from "./page-loader";
import { ProjectsSection } from "./projects-section";
import { SiteFooter } from "./site-footer";
import { SkillsSection } from "./skills-section";

export function PortfolioPage() {
  return (
    <>
      <PageLoader />
      <BackgroundEffects />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
