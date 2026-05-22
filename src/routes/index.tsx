import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import AmbientBackground from "@/components/AmbientBackground";
import About from "@/components/sections/About";
import TechnicalDiagram from "@/components/sections/TechnicalDiagram";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import LiveDemo from "@/components/sections/LiveDemo";
import CreativeShowcase from "@/components/sections/CreativeShowcase";
import DashboardPreview from "@/components/sections/DashboardPreview";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import SiteFooter from "@/components/sections/SiteFooter";
import Pricing from "@/components/sections/Pricing";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Apex.ai — Generative Visual AI & Multimodal Creative Intelligence" },
      { name: "description", content: "The Generative Visual AI & Multimodal Creative Intelligence Platform." },
      { property: "og:title", content: "Apex.ai — Generative Visual AI & Multimodal Creative Intelligence" },
      { property: "og:description", content: "Transform prompts, ideas, and creative intent into intelligent visual systems powered by multimodal AI." },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen text-foreground">
      <Navbar />
      <AmbientBackground />
      <Hero />
      
      {/* Cinematic Slide-over wrapper for subsequent content */}
      <div className="relative z-20 bg-background shadow-[0_-30px_60px_rgba(0,0,0,0.8)]">
        <div className="relative">
          <div className="glow-divider" />
          <About />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <TechnicalDiagram />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <Features />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <HowItWorks />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <LiveDemo />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <CreativeShowcase />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <DashboardPreview />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <Pricing />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <Testimonials />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <FAQ />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <Contact />
        </div>
        
        <div className="relative">
          <div className="glow-divider" />
          <SiteFooter />
        </div>
      </div>
    </main>
  );
}
