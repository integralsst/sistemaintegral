"use client";

import Hero from "../components/main/Hero";
import Services from "../components/main/Services";
import PortfolioShowcase from "../components/main/PortfolioShowcase";
import ProcessSteps from "../components/main/ProcessSteps";
import PainPoints from "../components/main/PainPoints";
import StatsBanner from "../components/main/StatsBanner";
import InstitutionalBanners from "../components/main/InstitutionalBanners";
import FaqSection from "../components/main/FaqSection";
import BlogCarousel from "../components/main/BlogCarousel";

export default function Home() {
  return (
    <main className="w-full flex flex-col bg-white">
      <Hero />
      
      <Services />

      {/* Portafolio visual en campo */}
      <PortfolioShowcase />
      
      {/* Nuestra Metodología (Cómo lo hacemos) */}
      <ProcessSteps />
      
      {/* El costo de no actuar (Crear urgencia) */}
      <PainPoints />
      
      {/* Autoridad y números */}
      <StatsBanner />

      {/* Banners institucionales y alianza */}
      <InstitutionalBanners />
      
      {/* Resolución de objeciones */}
      <FaqSection />

      <BlogCarousel/>
      
    </main>
  );
}