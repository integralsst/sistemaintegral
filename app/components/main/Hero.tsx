"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  label: string;
}

const slides: Slide[] = [
  { id: 1, image: "/images/Banner1.png", label: "Gestión Documental" },
  { id: 2, image: "/images/portafolio/vr-simulacion.jpg", label: "Realidad Virtual & PESV" },
  { id: 3, image: "/images/portafolio/emergencias-extintores.jpg", label: "Control de Incendios" },
  { id: 4, image: "/images/Banner2.png", label: "Intervención Operativa" },
  { id: 5, image: "/images/portafolio/brigada-rcp.jpg", label: "Brigadas y Primeros Auxilios" },
  { id: 6, image: "/images/portafolio/riesgo-electrico.jpg", label: "Riesgo Eléctrico" },
  { id: 7, image: "/images/Banner3.png", label: "Gestión a Emergencias" },
  { id: 8, image: "/images/portafolio/espacio-cardioprotegido.jpg", label: "Espacio Cardioprotegido" },
  { id: 9, image: "/images/portafolio/seguridad-industrial.jpg", label: "Seguridad Industrial" },
  { id: 10, image: "/images/Banner4.png", label: "Gestión Especializada" },
  { id: 11, image: "/images/portafolio/ludicas-pesv.jpg", label: "Actividades Lúdicas" },
  { id: 12, image: "/images/portafolio/capacitacion-juridica.jpg", label: "Formación Corporativa" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState<Slide>(slides[0]);
  const marqueeSlides = [...slides, ...slides];

  return (
    <section className="relative w-full min-h-[94svh] bg-white overflow-hidden font-sans flex flex-col justify-between pt-32 pb-8 md:pt-36 md:pb-10">
      {/* Contenido principal limpio en 2 columnas */}
      <div className="flex-1 flex items-center px-6 md:px-12 lg:px-16 container mx-auto">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Izquierda: Copy minimalista */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50/70 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-gray-600 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2ab7f6]" />
              SG-SST · PESV · Riesgos Laborales
            </div>

            <h1 className="text-[#0A0A0B] text-[2.6rem] sm:text-5xl md:text-[3.75rem] xl:text-[4.25rem] font-extrabold leading-[1.04] tracking-tight mb-5">
              Cumplimiento SST.
              <span className="block text-[#080a9c]">Hecho Simple.</span>
            </h1>

            <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg mb-8">
              Implementamos, auditamos y fortalecemos tu sistema de seguridad y salud en el trabajo
              con precisión técnica y sin reprocesos.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.link/l2whb7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0A0B] hover:bg-[#080a9c] text-white font-semibold text-sm sm:text-[15px] px-7 py-3.5 transition-colors"
              >
                Solicitar Asesoría
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-900 font-semibold text-sm sm:text-[15px] px-7 py-3.5 transition-colors"
              >
                Conocer Servicios
              </a>
            </div>
          </motion.div>

          {/* Derecha: Marco editorial único sin ruido visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative w-full aspect-[16/10] rounded-[2rem] overflow-hidden border border-gray-200/80 bg-[#F5F5F7] shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={activeSlide.image}
                    alt={activeSlide.label}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-gray-900 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2ab7f6]" />
                  {activeSlide.label}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Cinta minimalista de miniaturas (clic para cambiar la imagen principal) */}
      <div className="relative mt-10 w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden py-2">
          <div className="flex w-max gap-3 animate-sis-marquee will-change-transform">
            {marqueeSlides.map((slide, idx) => {
              const isSelected = activeSlide.id === slide.id;
              return (
                <button
                  key={`${slide.id}-${idx}`}
                  type="button"
                  onClick={() => setActiveSlide(slide)}
                  aria-label={slide.label}
                  className={`relative w-28 h-16 sm:w-36 sm:h-20 shrink-0 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#080a9c] ring-2 ring-[#080a9c]/20 opacity-100"
                      : "border-gray-200/80 opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.label}
                    fill
                    className="object-cover object-center"
                    sizes="144px"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
