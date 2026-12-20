"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand } from "lucide-react";

type Category = "Todas" | "VR y PESV" | "Emergencias" | "Ingeniería" | "Lúdicas y Formación";

interface PortfolioBanner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  category: Exclude<Category, "Todas">;
}

const BANNERS: PortfolioBanner[] = [
  {
    id: "vr-simulacion",
    image: "/images/portafolio/vr-simulacion.jpg",
    title: "Simuladores VR y Seguridad Vial",
    subtitle: "Entrenamiento inmersivo en realidad virtual y conducción segura PESV.",
    category: "VR y PESV",
  },
  {
    id: "ruta-360",
    image: "/images/portafolio/ruta-prevencion-360.jpg",
    title: "Ruta de Prevención · Mapa 360°",
    subtitle: "Identificación interactiva de riesgos y escenarios preventivos 360°.",
    category: "VR y PESV",
  },
  {
    id: "stand-vr",
    image: "/images/portafolio/stand-vr-sis.jpg",
    title: "Activaciones VR en Ferias y Empresas",
    subtitle: "Experiencias presenciales con visores de realidad virtual para equipos.",
    category: "VR y PESV",
  },
  {
    id: "extintores",
    image: "/images/portafolio/emergencias-extintores.jpg",
    title: "Control de Incendios y Extintores",
    subtitle: "Prácticas reales de respuesta rápida frente a conatos de incendio.",
    category: "Emergencias",
  },
  {
    id: "brigada-rcp",
    image: "/images/portafolio/brigada-rcp.jpg",
    title: "Brigadas de Emergencia y RCP",
    subtitle: "Capacitación táctica en reanimación, traslado de pacientes y rescate.",
    category: "Emergencias",
  },
  {
    id: "cardioprotegido",
    image: "/images/portafolio/espacio-cardioprotegido.jpg",
    title: "Espacios Cardioprotegidos y DEA",
    subtitle: "Protocolos de atención inmediata y evacuación en camilla.",
    category: "Emergencias",
  },
  {
    id: "rescate-vehicular",
    image: "/images/portafolio/rescate-vehicular.jpg",
    title: "Rescate Vehicular e Inmovilización",
    subtitle: "Simulacros prácticos de extracción y estabilización cervical.",
    category: "Emergencias",
  },
  {
    id: "seguridad-industrial",
    image: "/images/portafolio/seguridad-industrial.jpg",
    title: "Seguridad Industrial y Señalización",
    subtitle: "Demarcación normativa, control de maquinaria e inspecciones técnicas.",
    category: "Ingeniería",
  },
  {
    id: "riesgo-electrico",
    image: "/images/portafolio/riesgo-electrico.jpg",
    title: "Ingeniería y Riesgo Eléctrico",
    subtitle: "Diagnóstico en tableros, subestaciones y control técnico en planta.",
    category: "Ingeniería",
  },
  {
    id: "ludicas-pesv",
    image: "/images/portafolio/ludicas-pesv.jpg",
    title: "Actividades Lúdicas · Juntos nos Cuidamos",
    subtitle: "Estaciones pedagógicas de PESV, SPA y cultura del autocuidado.",
    category: "Lúdicas y Formación",
  },
  {
    id: "cuadrilatero",
    image: "/images/portafolio/cuadrilatero-preventivo.jpg",
    title: "Campaña Peso Seguro · 0 Accidentes",
    subtitle: "Experiencias gamificadas que fortalecen la prevención en cada jornada.",
    category: "Lúdicas y Formación",
  },
  {
    id: "ergonomia",
    image: "/images/portafolio/ergonomia-salud.jpg",
    title: "Ergonomía y Bienestar Laboral",
    subtitle: "Pausas activas guiadas y acompañamiento en entornos asistenciales.",
    category: "Lúdicas y Formación",
  },
  {
    id: "capacitacion",
    image: "/images/portafolio/capacitacion-juridica.jpg",
    title: "Formación Corporativa y Derecho Laboral",
    subtitle: "Jornadas presenciales de actualización normativa en SG-SST y laboral.",
    category: "Lúdicas y Formación",
  },
];

const CATEGORIES: Category[] = [
  "Todas",
  "VR y PESV",
  "Emergencias",
  "Ingeniería",
  "Lúdicas y Formación",
];

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todas");
  const [lightbox, setLightbox] = useState<PortfolioBanner | null>(null);

  const visibleItems =
    activeCategory === "Todas"
      ? BANNERS.slice(0, 6)
      : BANNERS.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full bg-white py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#080a9c] mb-3">
              Portafolio en Campo
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0A0A0B]">
              Experiencias reales que transforman la prevención.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-500">
              Desde simuladores en realidad virtual y brigadas de emergencia hasta ingeniería técnica
              y campañas lúdicas en empresas de todo el país.
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0A0A0B] text-white shadow-sm"
                      : "bg-[#F5F5F7] text-gray-600 hover:bg-gray-200 hover:text-gray-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de banners 16:9 */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((banner) => (
              <motion.button
                key={banner.id}
                layout
                type="button"
                onClick={() => setLightbox(banner)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-[#F5F5F7] text-left shadow-sm hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-shadow cursor-pointer"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-900">
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#080a9c] shadow-sm">
                    {banner.category}
                  </span>
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 backdrop-blur-md transition-opacity">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="p-5 bg-white flex-1">
                  <h3 className="text-base font-bold text-gray-950 group-hover:text-[#080a9c] transition-colors">
                    {banner.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {banner.subtitle}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox para ver banner en grande */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-[#0A0A0B] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Cerrar vista previa"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={lightbox.image}
                  alt={lightbox.title}
                  fill
                  className="object-contain bg-black"
                  sizes="100vw"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0A0A0B] text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#2ab7f6]">
                    {lightbox.category}
                  </span>
                  <h3 className="text-lg font-bold">{lightbox.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400">{lightbox.subtitle}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
