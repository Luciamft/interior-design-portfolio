import { AboutSection } from "./components/sections/AboutSection";
import { ContactSection } from "./components/sections/ContactSection";
import { HeroSection } from "./components/sections/HeroSection";
import { MarqueeSection } from "./components/sections/MarqueeSection";
import { PortfolioDownloadSection } from "./components/sections/PortfolioDownloadSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ServicesSection } from "./components/sections/ServicesSection";

export default function App() {
  return (
    <main className="overflow-x-clip bg-[#ebe7df]">
      <HeroSection />
      <AboutSection />
      <MarqueeSection />
      <ServicesSection />
      <ProjectsSection />
      <PortfolioDownloadSection />
      <ContactSection />
    </main>
  );
}
