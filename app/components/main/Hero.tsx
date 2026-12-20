"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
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
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 50, active: false });
  const marqueeSlides = [...slides, ...slides];

  // Inclinación 3D magnética muy sutil al mover el cursor
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setSheenPos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSheenPos((prev) => ({ ...prev, active: false }));
  };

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
            <h1 className="text-[#1d1d1f] text-[2.6rem] sm:text-5xl md:text-[3.75rem] xl:text-[4.25rem] font-extrabold leading-[1.04] tracking-tight mb-5">
              Cumplimiento SST.
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Hecho Simple.
              </span>
            </h1>

            <p className="text-[#86868b] text-base sm:text-lg leading-relaxed max-w-lg mb-8">
              Implementamos, auditamos y fortalecemos tu sistema de seguridad y salud en el trabajo
              con precisión técnica y sin reprocesos.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://wa.link/l2whb7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm sm:text-[15px] px-7 py-3.5 shadow-[0_10px_28px_rgba(37,99,235,0.26)] transition-all"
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

          {/* Derecha: Imagen limpia con inclinación 3D sutil, reflejo de luz y esquinas arquitectónicas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="lg:col-span-6 w-full [perspective:1200px]"
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative group"
            >
              {/* 4 esquinas arquitectónicas finas (visor técnico minimalista) */}
              <span className="pointer-events-none absolute -top-2.5 -left-2.5 h-4 w-4 border-t-[1.5px] border-l-[1.5px] border-gray-300 group-hover:border-blue-500 rounded-tl-sm transition-colors duration-500" />
              <span className="pointer-events-none absolute -top-2.5 -right-2.5 h-4 w-4 border-t-[1.5px] border-r-[1.5px] border-gray-300 group-hover:border-cyan-500 rounded-tr-sm transition-colors duration-500" />
              <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-4 w-4 border-b-[1.5px] border-l-[1.5px] border-gray-300 group-hover:border-blue-600 rounded-bl-sm transition-colors duration-500" />
              <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-4 w-4 border-b-[1.5px] border-r-[1.5px] border-gray-300 group-hover:border-cyan-500 rounded-br-sm transition-colors duration-500" />

              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative w-full aspect-[16/10] rounded-[1.75rem] overflow-hidden bg-[#F5F5F7] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] will-change-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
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

                {/* Reflejo especular suave que sigue el cursor */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    opacity: sheenPos.active ? 1 : 0,
                    background: `radial-gradient(420px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(255,255,255,0.22), transparent 60%)`,
                  }}
                />
              </motion.div>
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
                      ? "border-blue-600 ring-2 ring-blue-500/25 opacity-100"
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
