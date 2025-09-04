import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import StartupSection from "@/components/startup-section";
import MusicSection from "@/components/music-section";
import { ContactSection } from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <StartupSection />
      <MusicSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
