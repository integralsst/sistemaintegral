"use client";

import Image from "next/image";
import { motion, Variants, Transition } from "framer-motion";

interface Slide {
  id: number;
  image: string;
  label: string;
}

const slides: Slide[] = [
  { id: 1, image: "/images/Banner1.png", label: "Gestión Documental" },
  { id: 2, image: "/images/Banner2.png", label: "Intervención Operativa" },
  { id: 3, image: "/images/Banner3.png", label: "Gestión a Emergencias" },
  { id: 4, image: "/images/Banner4.png", label: "Gestión Especializada" },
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
  const marqueeSlides = [...slides, ...slides];

  return (
    <section className="relative w-full min-h-[100svh] bg-white overflow-hidden font-sans flex flex-col justify-between pt-32 pb-12 md:pt-36 md:pb-14">
      {/* Iluminación ambiental sutil sobre blanco */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] bg-[#2ab7f6]/12 blur-[130px] rounded-full" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-[420px] h-[260px] bg-[#080a9c]/8 blur-[120px] rounded-full" />

      {/* Contenido principal */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-6 md:px-16 container mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl w-full flex flex-col items-center text-center md:items-start md:text-left"
        >
          <motion.h1
            variants={itemVariants}
            className="text-[#0A0A0B] text-[2.9rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-[5.25rem] font-extrabold md:leading-[1.02] tracking-tight md:tracking-tighter mb-5 md:mb-6"
          >
            <span className="block">Cumplimiento SST.</span>
            <span className="block mt-1 md:mt-2 bg-clip-text text-transparent bg-gradient-to-r from-[#080a9c] via-blue-700 to-[#2ab7f6]">
              Hecho Simple.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-gray-600 text-[16px] sm:text-lg md:text-xl font-medium leading-relaxed max-w-[95%] md:max-w-2xl mx-auto md:mx-0 mb-8 md:mb-10"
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
      </div>

      {/* Carrusel flotante de mini-tarjetas dentro del Hero */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: APPLE_EASE }}
        className="relative z-20 mt-10 md:mt-12 w-full"
      >
        {/* Difuminado suave en los bordes laterales hacia blanco */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden py-5">
          <div className="flex w-max gap-4 sm:gap-5 animate-sis-marquee will-change-transform">
            {marqueeSlides.map((slide, idx) => {
              const floatOffset = idx % 2 === 0 ? "-translate-y-1.5" : "translate-y-1.5";
              return (
                <motion.div
                  key={`${slide.id}-${idx}`}
                  whileHover={{ y: -8, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`group relative w-44 h-28 sm:w-56 sm:h-34 md:w-64 md:h-36 shrink-0 rounded-2xl overflow-hidden border border-black/8 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.12)] ${floatOffset}`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.label}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 176px, 256px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 flex items-center justify-between">
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-wide text-white drop-shadow">
                      {slide.label}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2ab7f6] shadow-[0_0_8px_#2ab7f6]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
