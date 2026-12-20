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
    kicker: "SG-SST · ISO 9001 · ISO 14001 · ISO 45001 · RUC",
    description:
      "Consultoría, documentación y auditoría normativa para blindar tu organización bajo el Decreto 1072 de 2015 y estándares internacionales.",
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
      "Formación táctica de brigadas, inspección de redes contra incendios, Planes de Ayuda Mutua, espacios cardioprotegidos y simulacros.",
    image: "/images/portafolio/emergencias-extintores.jpg",
  },
  {
    id: "gestion-especializada",
    indexLabel: "04",
    href: "/servicios/gestion-especializada",
    titleTop: "Gestión Especializada",
    titleAccent: "e Interdisciplinaria.",
    shortTitle: "Gestión Especializada",
    kicker: "Psicología Ocupacional · Ingeniería Química · VR · ARL",
    description:
      "Equipos especialistas en riesgo psicosocial, matrices de compatibilidad química, ergonomía, gestión ambiental, Realidad Virtual y derecho laboral.",
    image: "/images/especializada.webp",
    video: "/videos/peligros-quimicos.mp4",
  },
];

const SLIDE_DURATION_MS = 7000;
const EASE = [0.16, 1, 0.3, 1] as const;

function SlideBackground({ slide }: { slide: ServiceSlide }) {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: EASE }}
      className="absolute inset-0 z-0"
    >
      {/* Imagen base instantánea para evitar parpadeos mientras carga el video */}
      <Image
        src={slide.image}
        alt={`${slide.titleTop} ${slide.titleAccent}`}
        fill
        priority
        quality={80}
        className="object-cover object-center"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />

      {slide.video && (
        <video
          key={slide.video}
          src={slide.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Velo luminoso blanco modo Light para legibilidad impecable a la izquierda y base */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 sm:via-white/82 to-white/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-white/10" />
    </motion.div>
  );
}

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
        {/* Billboard Cinematográfico Light Mode con altura fija estricta (CLS = 0) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative w-full h-[610px] sm:h-[640px] lg:h-[680px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-[#F8FAFC] border border-slate-200/80 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12)] flex flex-col justify-between"
        >
          {/* Fondo con crossfade superpuesto */}
          <AnimatePresence initial={false}>
            <SlideBackground key={active.id} slide={active} />
          </AnimatePresence>

          {/* Escenario de texto con altura fija (cero brincos entre slides) */}
          <div className="relative z-10 flex-1 flex items-center px-6 sm:px-10 md:px-14 lg:px-16 pt-8 sm:pt-10 pb-4">
            <div className="relative w-full max-w-2xl h-[300px] sm:h-[310px] lg:h-[330px]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0 flex flex-col justify-center space-y-4 sm:space-y-5"
                >
                  {/* Línea técnica minimalista */}
                  <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-blue-600">
                    <span className="font-mono font-bold text-[#1d1d1f] shrink-0">
                      {active.indexLabel} / 0{SLIDES.length}
                    </span>
                    <span className="h-3.5 w-px bg-slate-300 shrink-0" />
                    <span className="truncate">{active.kicker}</span>
                  </div>

                  {/* Título monumental de 2 líneas exactas */}
                  <h1 className="text-3xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-black tracking-tighter leading-[1.03] text-[#1d1d1f]">
                    <span className="block truncate">{active.titleTop}</span>
                    <span className="block truncate bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                      {active.titleAccent}
                    </span>
                  </h1>

                  {/* Descripción técnica acotada a máximo 3 líneas */}
                  <p className="text-sm sm:text-base md:text-lg text-[#515154] font-medium leading-relaxed max-w-xl line-clamp-3">
                    {active.description}
                  </p>

                  {/* CTAs principales */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={active.href}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:brightness-105 text-white font-semibold text-sm sm:text-[15px] px-6 sm:px-7 py-3 sm:py-3.5 shadow-[0_12px_28px_rgba(37,99,235,0.28)] transition-all"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Explorar servicio</span>
                    </Link>

                    <a
                      href="https://wa.link/l2whb7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/90 text-[#1d1d1f] font-semibold text-sm sm:text-[15px] px-5 sm:px-6 py-3 sm:py-3.5 shadow-sm transition-colors"
                    >
                      <span>Solicitar Asesoría</span>
                      <ArrowUpRight className="h-4 w-4 text-blue-600" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Carrusel inferior interactivo Light Mode */}
          <div className="relative z-10 shrink-0 px-5 sm:px-10 md:px-14 lg:px-16 pb-5 sm:pb-7">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Nuestros Servicios · Selecciona para ingresar
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Servicio anterior"
                  className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-700 shadow-sm backdrop-blur-md transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente servicio"
                  className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-700 shadow-sm backdrop-blur-md transition-colors cursor-pointer"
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
                    className={`group relative w-[220px] sm:w-[250px] lg:w-full shrink-0 snap-start rounded-2xl overflow-hidden border bg-white transition-all duration-300 ${
                      isActive
                        ? "border-blue-500/70 ring-2 ring-blue-500/20 shadow-[0_14px_32px_rgba(37,99,235,0.16)]"
                        : "border-slate-200/90 opacity-85 hover:opacity-100 hover:border-blue-300 shadow-sm"
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={slide.image}
                        alt={slide.shortTitle}
                        fill
                        quality={70}
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 250px, 22vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-bold tracking-widest text-sky-300">
                            {slide.indexLabel}
                          </span>
                          <span className="block text-xs sm:text-[15px] font-bold text-white leading-tight truncate">
                            {slide.shortTitle}
                          </span>
                        </div>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#1d1d1f] shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* Barra de progreso en el servicio activo */}
                    <div className="h-[3px] w-full bg-slate-100 overflow-hidden">
                      {isActive ? (
                        <motion.div
                          key={`${slide.id}-${isPaused ? "paused" : "playing"}`}
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{
                            duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500"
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
