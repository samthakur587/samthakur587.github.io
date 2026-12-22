import { AboutSection } from "@/components/portfolio/about-section";
import { BeyondSection } from "@/components/portfolio/beyond-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { LuxuryScrollThread } from "@/components/portfolio/luxury-motion";
import { Navbar } from "@/components/portfolio/navbar";
import { OpenSourceSection } from "@/components/portfolio/open-source-section";
import { PapersSection } from "@/components/portfolio/papers-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ShaderProvider } from "@/components/portfolio/shader-backdrop";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { WritingSection } from "@/components/portfolio/writing-section";

export default function Home() {
  return (
    <ShaderProvider>
      <LuxuryScrollThread />
      <div className="relative z-10 min-h-full text-foreground">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <PapersSection />
          <WritingSection />
          <OpenSourceSection />
          <SkillsSection />
          <BeyondSection />
          <ContactSection />
        </main>
      </div>
    </ShaderProvider>
  );
}
