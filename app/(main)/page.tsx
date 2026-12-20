"use client";

import { useState } from "react";
import { Layers, RotateCcw } from "lucide-react";
import Hero from "../components/main/Hero";
import Services from "../components/main/Services";
import VideoShowcase from "../components/main/VideoShowcase";
import PortfolioShowcase from "../components/main/PortfolioShowcase";
import ProcessSteps from "../components/main/ProcessSteps";
import PainPoints from "../components/main/PainPoints";
import InstitutionalBanners from "../components/main/InstitutionalBanners";
import TrabajaConNosotros from "../components/main/TrabajaConNosotros";
import FaqSection from "../components/main/FaqSection";
import BlogCarousel from "../components/main/BlogCarousel";
import IntersaludCloneView from "../components/main/IntersaludCloneView";

export default function Home() {
  const [technicalMode, setTechnicalMode] = useState(false);

  const handleToggle = () => {
    setTechnicalMode((prev) => !prev);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="w-full flex flex-col bg-white relative">
      {technicalMode ? (
        <IntersaludCloneView />
      ) : (
        <>
          <Hero />
          <Services />
          <VideoShowcase />
          <PortfolioShowcase />
          <ProcessSteps />
          <PainPoints />
          <InstitutionalBanners />
          <TrabajaConNosotros />
          <FaqSection />
          <BlogCarousel />
        </>
      )}

      {/* Botón flotante para alternar entre versión actual y vista técnica referencia */}
      <button
        type="button"
        onClick={handleToggle}
        className="fixed bottom-5 right-5 z-[130] inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0A0A0B]/95 backdrop-blur-2xl px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] hover:bg-gradient-to-r hover:from-blue-600 hover:via-blue-500 hover:to-cyan-500 transition-all cursor-pointer"
      >
        {technicalMode ? (
          <>
            <RotateCcw className="h-4 w-4 text-cyan-300" />
            <span>Volver a vista original</span>
          </>
        ) : (
          <>
            <Layers className="h-4 w-4 text-cyan-300" />
            <span>Ver versión técnica SG-SST</span>
          </>
        )}
      </button>
    </main>
  );
}
