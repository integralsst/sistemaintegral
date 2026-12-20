"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface ServiceSlide {
  id: string;
  indexLabel: string;
  href: string;
  titleTop: string;
  titleAccent: string;
  shortTitle: string;
  kicker: string;
  description: string;
  image: string;
  video?: string;
}

const SLIDES: ServiceSlide[] = [
  {
    id: "gestion-documental",
    indexLabel: "01",
    href: "/servicios/gestion-documental",
    titleTop: "Gestión Documental",
    titleAccent: "y Sistemas Integrados.",
    shortTitle: "Gestión Documental",
    kicker: "SG-SST · ISO 9001 · ISO 14001 · ISO 45001 · RUC · NORSOK",
    description:
      "Consultoría, documentación y auditoría normativa para blindar tu organización bajo el Decreto 1072 de 2015, Resolución 0312 y estándares internacionales.",
    image: "/images/gestion-documental.webp",
    video: "/videos/gestion-documental.mp4",
  },
  {
    id: "gestion-a-la-intervencion",
    indexLabel: "02",
    href: "/servicios/gestion-a-la-intervencion",
    titleTop: "Intervención",
    titleAccent: "Operativa en Campo.",
    shortTitle: "Intervención Operativa",
    kicker: "Alturas · Espacios Confinados · LOTO · PESV · PMT",
    description:
      "Control técnico de tareas de alto riesgo, bloqueo y etiquetado de energías peligrosas, señalización industrial e inspección vehicular PESV.",
    image: "/images/intervencion.webp",
    video: "/videos/habitos-seguros.mp4",
  },
  {
    id: "gestion-a-emergencias",
    indexLabel: "03",
    href: "/servicios/gestion-a-emergencias",
    titleTop: "Gestión a Emergencias",
    titleAccent: "y Contingencias.",
    shortTitle: "Gestión a Emergencias",
    kicker: "Brigadas · Red Contra Incendios · MATPEL · DEA",
    description:
      "Formación táctica de brigadas, inspección de redes contra incendios, Planes de Ayuda Mutua, espacios cardioprotegidos y simulacros de alta precisión.",
    image: "/images/portafolio/emergencias-extintores.jpg",
  },
  {
    id: "gestion-especializada",
    indexLabel: "04",
    href: "/servicios/gestion-especializada",
    titleTop: "Gestión Especializada",
    titleAccent: "e Interdisciplinaria.",
    shortTitle: "Gestión Especializada",
    kicker: "Psicología Ocupacional · Ingeniería Química · VR · Derecho Laboral",
    description:
      "Equipos especialistas en riesgo psicosocial, matrices de compatibilidad química, ergonomía, gestión ambiental, Realidad Virtual y soporte estratégico a ARL.",
    image: "/images/especializada.webp",
    video: "/videos/peligros-quimicos.mp4",
  },
];

const SLIDE_DURATION_MS = 7000;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const active = SLIDES[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section className="relative w-full bg-white pt-24 pb-8 sm:pt-28 sm:pb-12 md:pt-30 px-3 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-[1440px]">
        {/* Billboard Cinematográfico estilo Netflix */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full min-h-[640px] sm:min-h-[680px] lg:min-h-[720px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-[#06070A] shadow-[0_32px_90px_-20px_rgba(15,23,42,0.34)] flex flex-col justify-between"
        >
          {/* Capa de fondo inmersiva (Video o Imagen con transición suave) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute inset-0 z-0"
            >
              {active.video ? (
                <video
                  key={active.video}
                  src={active.video}
                  poster={active.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <Image
                  src={active.image}
                  alt={`${active.titleTop} ${active.titleAccent}`}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="100vw"
                />
              )}

              {/* Viñetas cinematográficas tipo Netflix para máxima legibilidad */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#06070A]/95 via-[#06070A]/65 to-[#06070A]/15" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06070A] via-[#06070A]/35 to-[#06070A]/20" />
            </motion.div>
          </AnimatePresence>

          {/* Contenido principal del servicio activo */}
          <div className="relative z-10 flex-1 flex items-center px-6 sm:px-10 md:px-14 lg:px-16 pt-12 sm:pt-16 pb-8">
            <div className="w-full max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="space-y-5 sm:space-y-6"
                >
                  {/* Línea técnica minimalista */}
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wide text-sky-300/95">
                    <span className="font-mono font-bold text-white">
                      {active.indexLabel} / 0{SLIDES.length}
                    </span>
                    <span className="h-3.5 w-px bg-white/25" />
                    <span className="truncate">{active.kicker}</span>
                  </div>

                  {/* Título monumental */}
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black tracking-tighter leading-[1.01] text-white">
                    {active.titleTop}
                    <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300">
                      {active.titleAccent}
                    </span>
                  </h1>

                  {/* Descripción técnica concisa */}
                  <p className="text-sm sm:text-base md:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                    {active.description}
                  </p>

                  {/* CTAs principales */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={active.href}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:brightness-110 text-white font-semibold text-sm sm:text-[15px] px-7 py-3.5 shadow-[0_14px_34px_rgba(37,99,235,0.4)] transition-all"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Explorar servicio</span>
                    </Link>

                    <a
                      href="https://wa.link/l2whb7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 transition-colors"
                    >
                      <span>Solicitar Asesoría</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Carrusel inferior interactivo estilo Netflix (hover previsualiza · clic redirige al servicio) */}
          <div className="relative z-10 px-5 sm:px-10 md:px-14 lg:px-16 pb-6 sm:pb-8">
            <div className="flex items-center justify-between mb-3.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300/80">
                Nuestros Servicios · Selecciona para ingresar
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Servicio anterior"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente servicio"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex lg:grid lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Link
                    key={slide.id}
                    href={slide.href}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`group relative w-[240px] sm:w-[270px] lg:w-full shrink-0 snap-start rounded-2xl overflow-hidden border transition-all duration-300 ${
                      isActive
                        ? "border-sky-400/70 bg-white/12 shadow-[0_14px_35px_rgba(0,0,0,0.45)] scale-[1.01]"
                        : "border-white/10 bg-white/[0.05] opacity-75 hover:opacity-100 hover:border-white/30"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={slide.image}
                        alt={slide.shortTitle}
                        fill
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 270px, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06070A]/90 via-[#06070A]/30 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-bold tracking-widest text-sky-300">
                            {slide.indexLabel}
                          </span>
                          <span className="block text-sm sm:text-[15px] font-bold text-white leading-tight truncate">
                            {slide.shortTitle}
                          </span>
                        </div>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md group-hover:bg-white group-hover:text-[#06070A] transition-colors">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* Barra de progreso Netflix en el servicio activo */}
                    <div className="h-[3px] w-full bg-white/10 overflow-hidden">
                      {isActive ? (
                        <motion.div
                          key={`${slide.id}-${isPaused ? "paused" : "playing"}`}
                          initial={{ width: "0%" }}
                          animate={{ width: isPaused ? "100%" : "100%" }}
                          transition={{
                            duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400"
                        />
                      ) : (
                        <div className="h-full w-0" />
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
