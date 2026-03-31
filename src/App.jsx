import { Navbar, ScrollProgress } from './components/Navbar';
import { HeroSection } from './components/Hero';
import { AboutSection } from './components/About';
import { SkillsSection } from './components/Skills';
import { ExperienceSection } from './components/Experience';
import { ProjectsSection } from './components/Projects';
import { CertificationsSection } from './components/Certifications';
import { ContactSection, Footer } from './components/Contact';

export default function App() {
  return (
    <div className="noise-overlay">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
