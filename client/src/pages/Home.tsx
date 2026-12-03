/*
 * Home: the resume page, built in Hallmark's Studio theme (see studio.css for the stamp).
 * Order: the name measured, the work, the document, the record, the toolkit, the ventures, the contact.
 * Testimonials are not rendered: the quotes were placeholders (TestimonialsSection.tsx is kept for real ones).
 */

import "@/studio.css";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import VenturesSection from "@/components/VenturesSection";
import CertificationsSection from "@/components/CertificationsSection";
import BeyondSection from "@/components/BeyondSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="studio">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <section id="skills" className="section section--paper-2" aria-labelledby="skills-title">
          <div className="container">
            <SkillsSection />
            <CertificationsSection />
          </div>
        </section>
        <section id="ventures" className="section section--l" aria-labelledby="ventures-title">
          <div className="container">
            <VenturesSection />
            <BeyondSection />
          </div>
        </section>
      </main>
      <ContactSection />
    </div>
  );
}
