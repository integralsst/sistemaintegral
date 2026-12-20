"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants, Transition } from "framer-motion";
import { ShieldCheck, BadgeCheck, Building2 } from "lucide-react";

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

const APPLE_EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 28, opacity: 0, scale: 0.97 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: APPLE_EASE },
  },
};

const buttonSpring: Transition = { type: "spring", stiffness: 400, damping: 25 };

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState<Slide>(slides[0]);
  const marqueeSlides = [...slides, ...slides];

  return (
    <section className="relative w-full min-h-[100svh] bg-white overflow-hidden font-sans flex flex-col justify-between pt-32 pb-10 md:pt-36 md:pb-12">
      {/* Fondo decorativo sutil sobre blanco */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(#2ab7f6_1px,transparent_1px)] [background-size:30px_30px] opacity-20 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_65%,transparent_100%)]" />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.3, 0.18] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 right-0 w-[340px] h-[340px] md:w-[560px] md:h-[560px] bg-gradient-to-br from-[#2ab7f6]/25 to-[#080a9c]/15 rounded-full blur-[100px] translate-x-1/4 will-change-transform"
        />
        <div className="absolute bottom-16 left-0 w-[320px] h-[240px] bg-[#080a9c]/8 blur-[120px] rounded-full -translate-x-1/4" />
      </div>

      {/* Grid principal: Izquierda copy + Derecha composición orbital */}
      <div className="relative z-20 flex-1 flex items-center px-6 md:px-12 lg:px-16 container mx-auto">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* COLUMNA IZQUIERDA */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 w-full flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.h1
              variants={itemVariants}
              className="text-[#0A0A0B] text-[2.75rem] leading-[1.05] sm:text-5xl md:text-6xl xl:text-[4.75rem] font-extrabold md:leading-[1.03] tracking-tight md:tracking-tighter mb-5 md:mb-6"
            >
              <span className="block">Cumplimiento SST.</span>
              <span className="block mt-1 md:mt-2 bg-clip-text text-transparent bg-gradient-to-r from-[#080a9c] via-blue-700 to-[#2ab7f6]">
                Hecho Simple.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-[16px] sm:text-lg md:text-xl font-medium leading-relaxed max-w-[95%] md:max-w-xl mx-auto lg:mx-0 mb-8 md:mb-10"
            >
              Simplificamos la implementación y auditoría de tu sistema.
              <span className="hidden md:inline">
                {" "}
                Protege a tu equipo humano y asegura el cumplimiento legal de tu empresa sin reprocesos.
              </span>
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 md:gap-5 w-full sm:w-auto items-center"
            >
              <motion.a
                href="https://wa.link/l2whb7"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={buttonSpring}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#0A0A0B] hover:bg-[#080a9c] text-white font-bold text-[15px] md:text-base shadow-[0_12px_30px_rgba(8,10,156,0.18)] transition-colors"
              >
                Solicitar Asesoría
              </motion.a>
              <motion.a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" });
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={buttonSpring}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 hover:border-gray-300 font-semibold text-[15px] md:text-base shadow-sm transition-colors"
              >
                Conocer Servicios
              </motion.a>
            </motion.div>
          </motion.div>

          {/* COLUMNA DERECHA — Composición orbital SIS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, type: "spring", stiffness: 45 }}
            className="lg:col-span-6 relative h-[320px] sm:h-[380px] lg:h-[460px] flex items-center justify-center mt-4 lg:mt-0"
          >
            <div className="relative w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] lg:w-[360px] lg:h-[360px]">
              {/* Anillo orbital interior punteado */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-18px] sm:inset-[-22px] rounded-full border-[1.5px] border-dashed border-[#080a9c]/25 opacity-70 will-change-transform"
              />

              {/* Anillo orbital exterior con punto luminoso */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-36px] sm:inset-[-44px] rounded-full border border-[#2ab7f6]/35 will-change-transform"
              >
                <div className="absolute top-6 right-8 w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#080a9c] to-[#2ab7f6] shadow-[0_0_12px_#2ab7f6]" />
                <div className="absolute bottom-8 left-6 w-2 h-2 rounded-full bg-[#080a9c]/70 shadow-[0_0_10px_#080a9c]" />
              </motion.div>

              {/* Marco principal flotante con imagen destacada */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-[2.5rem] sm:rounded-[3.5rem] border-[4px] border-white shadow-[0_25px_55px_-12px_rgba(8,10,156,0.22)] overflow-hidden z-20 group will-change-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: APPLE_EASE }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={activeSlide.image}
                      alt={activeSlide.label}
                      fill
                      priority
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 320px, 380px"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080a9c]/45 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#0A0A0B] shadow-sm">
                    {activeSlide.label}
                  </span>
                </div>
              </motion.div>

              {/* Insignia flotante 1 — Normativa Decreto 1072 */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0, y: [0, 8, 0], rotate: [0, 1.5, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  opacity: { duration: 0.8, delay: 0.7 },
                }}
                className="absolute top-1/4 -left-10 sm:-left-16 lg:-left-20 bg-white/95 backdrop-blur-xl px-3 py-2.5 sm:p-3.5 rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] border border-gray-100 z-30 pointer-events-none will-change-transform"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-50 to-sky-100 rounded-xl">
                    <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#080a9c]" />
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                      Normativa
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-gray-950 whitespace-nowrap">
                      Decreto 1072
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Insignia flotante 2 — Estándares Res. 0312 */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0, y: [0, -8, 0], rotate: [0, -1.5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  opacity: { duration: 0.8, delay: 0.9 },
                }}
                className="absolute -top-4 -right-6 sm:top-4 sm:-right-12 bg-white/95 backdrop-blur-xl px-3 py-2.5 sm:p-3.5 rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] border border-gray-100 z-30 pointer-events-none will-change-transform"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="p-2 bg-gradient-to-br from-sky-50 to-cyan-100 rounded-xl">
                    <BadgeCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#2ab7f6]" />
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                      Estándares
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-gray-950 whitespace-nowrap">
                      Resolución 0312
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Insignia flotante 3 — Cobertura ARL y Empresas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [0, 7, 0], rotate: [0, -1.5, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  opacity: { duration: 0.8, delay: 1.1 },
                }}
                className="absolute -bottom-6 -left-6 sm:-bottom-5 sm:-left-12 bg-white/95 backdrop-blur-xl px-3 py-2.5 sm:p-3.5 rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] border border-gray-100 z-30 pointer-events-none will-change-transform"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="p-2 bg-gradient-to-br from-indigo-50 to-blue-100 rounded-xl">
                    <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#080a9c]" />
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                      Cobertura
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-gray-950 whitespace-nowrap">
                      ARL y Empresas
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carrusel flotante de mini-tarjetas (al hacer clic cambia la imagen orbital) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease: APPLE_EASE }}
        className="relative z-20 mt-8 md:mt-10 w-full"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden py-4">
          <div className="flex w-max gap-4 sm:gap-5 animate-sis-marquee will-change-transform">
            {marqueeSlides.map((slide, idx) => {
              const floatOffset = idx % 2 === 0 ? "-translate-y-1" : "translate-y-1";
              const isSelected = activeSlide.id === slide.id;
              return (
                <motion.button
                  key={`${slide.id}-${idx}`}
                  type="button"
                  onClick={() => setActiveSlide(slide)}
                  whileHover={{ y: -6, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`group relative w-40 h-24 sm:w-48 sm:h-28 md:w-56 md:h-32 shrink-0 rounded-2xl overflow-hidden border bg-white text-left cursor-pointer transition-shadow ${
                    isSelected
                      ? "border-[#2ab7f6] ring-2 ring-[#2ab7f6]/40 shadow-[0_16px_38px_rgba(42,183,246,0.22)]"
                      : "border-black/8 shadow-[0_14px_34px_rgba(15,23,42,0.1)]"
                  } ${floatOffset}`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.label}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 160px, 224px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 flex items-center justify-between">
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-wide text-white drop-shadow">
                      {slide.label}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isSelected
                          ? "bg-[#2ab7f6] shadow-[0_0_10px_#2ab7f6]"
                          : "bg-white/60"
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
