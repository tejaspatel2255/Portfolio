import { Header } from "@/components/ui/Header";
import { MotionEffects } from "@/components/ui/MotionEffects";
import { LayersCanvasLoader } from "@/components/canvas/LayersCanvasLoader";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProofStripSection } from "@/components/sections/ProofStripSection";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { HowIBuildSection } from "@/components/sections/HowIBuildSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { MoreProjectsSection } from "@/components/sections/MoreProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:text-accent-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium rounded-sm"
      >
        Skip to content
      </a>
      <Header />
      <MotionEffects />
      <LayersCanvasLoader />
      <main id="main-content">
        <HeroSection />
        <ProofStripSection />
        <FeaturedWorkSection />
        <HowIBuildSection />
        <ExperienceSection />
        <MoreProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
}
