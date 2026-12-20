"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";

type Category = "Todas" | "VR y PESV" | "Emergencias" | "Ingeniería" | "Lúdicas y Formación";

interface PortfolioBanner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  category: Exclude<Category, "Todas">;
  detail: string;
  highlights: [string, string, string];
}

const BANNERS: PortfolioBanner[] = [
  {
    id: "vr-simulacion",
    image: "/images/portafolio/vr-simulacion.jpg",
    title: "Realidad Virtual · SST y Seguridad Vial",
    subtitle: "Simuladores inmersivos para prevención de riesgos, PESV y habilidades blandas.",
    category: "VR y PESV",
    detail:
      "Llevamos visores de realidad virtual y simuladores de conducción directamente a tu empresa para entrenar decisiones críticas en seguridad vial, SST y bienestar laboral sin exponer a tu equipo a riesgos reales.",
    highlights: [
      "Escenarios inmersivos de prevención vial, PESV y PMT",
      "Módulos de SST, habilidades blandas y bienestar laboral",
      "Evaluación práctica e inmediata de hábitos de riesgo",
    ],
  },
  {
    id: "ruta-360",
    image: "/images/portafolio/ruta-prevencion-360.jpg",
    title: "Ruta de Prevención · Mapa 360°",
    subtitle: "Identificación interactiva de riesgos en entornos 360°.",
    category: "VR y PESV",
    detail:
      "Recorridos inmersivos 360° diseñados para que los colaboradores reconozcan condiciones inseguras, puntos críticos de accidentalidad y controles preventivos antes de enfrentar la operación diaria.",
    highlights: [
      "Mapeo visual de riesgos reales en 360°",
      "Evaluación práctica de percepción del peligro",
      "Adaptable a instalaciones administrativas e industriales",
    ],
  },
  {
    id: "stand-vr",
    image: "/images/portafolio/stand-vr-sis.jpg",
    title: "Activaciones VR en Ferias y Empresas",
    subtitle: "Experiencias presenciales con visores de realidad virtual.",
    category: "VR y PESV",
    detail:
      "Montaje llave en mano de estaciones interactivas de realidad virtual para semanas de la salud, ferias empresariales y jornadas de bienestar organizacional con acompañamiento técnico permanente.",
    highlights: [
      "Operadores SIS y equipos VR incluidos en sitio",
      "Dinámicas ágiles de alto flujo de participantes",
      "Experiencia memorable alineada al SG-SST",
    ],
  },
  {
    id: "extintores",
    image: "/images/portafolio/emergencias-extintores.jpg",
    title: "Control de Incendios y Extintores",
    subtitle: "Prácticas reales de respuesta rápida frente a conatos.",
    category: "Emergencias",
    detail:
      "Entrenamiento práctico en campo para identificar clases de fuego, seleccionar el agente extintor correcto y ejecutar maniobras seguras de control inicial ante emergencias.",
    highlights: [
      "Práctica supervisada con fuego controlado y extintores",
      "Protocolos de seguridad y distancia operativa",
      "Certificación de participación para evidencia SG-SST",
    ],
  },
  {
    id: "brigada-rcp",
    image: "/images/portafolio/brigada-rcp.jpg",
    title: "Brigadas de Emergencia y RCP",
    subtitle: "Capacitación táctica en reanimación y primeros auxilios.",
    category: "Emergencias",
    detail:
      "Formación teórico-práctica para brigadistas empresariales en reanimación cardiopulmonar (RCP), atención primaria de lesionados, trabajo bajo presión y coordinación de respuesta.",
    highlights: [
      "Práctica con simuladores anatómicos de RCP",
      "Entrenamiento en camillaje y trabajo en equipo",
      "Fortalecimiento del plan de prevención de emergencias",
    ],
  },
  {
    id: "cardioprotegido",
    image: "/images/portafolio/espacio-cardioprotegido.jpg",
    title: "Espacios Cardioprotegidos y DEA",
    subtitle: "Protocolos de atención inmediata y evacuación en camilla.",
    category: "Emergencias",
    detail:
      "Asesoría e instrucción práctica en uso del Desfibrilador Externo Automático (DEA) y cadenas de supervivencia para responder en los primeros minutos críticos ante un evento cardiorrespiratorio.",
    highlights: [
      "Manejo seguro del DEA y activación de cadena de vida",
      "Simulacros de evacuación vertical y horizontal",
      "Alineación normativa para espacios cardioprotegidos",
    ],
  },
  {
    id: "rescate-vehicular",
    image: "/images/portafolio/rescate-vehicular.jpg",
    title: "Rescate Vehicular e Inmovilización",
    subtitle: "Simulacros prácticos de extracción y estabilización.",
    category: "Emergencias",
    detail:
      "Ejercicios reales de estabilización cervical, aseguramiento en tabla rígida y extracción controlada de ocupantes en escenarios de siniestro vial o accidente operativo.",
    highlights: [
      "Inmovilización cervical y manejo seguro del trauma",
      "Extracción coordinada desde vehículos de operación",
      "Ideal para flotas, transporte y brigadas avanzadas",
    ],
  },
  {
    id: "seguridad-industrial",
    image: "/images/portafolio/seguridad-industrial.jpg",
    title: "Seguridad Industrial, LOTO y Señalización",
    subtitle: "Bloqueo y etiquetado de energías peligrosas, inspecciones y demarcación.",
    category: "Ingeniería",
    detail:
      "Intervención técnica en plantas y talleres para implementar sistemas de Bloqueo y Etiquetado (LOTO), estandarizar señalización y demarcación de áreas y controlar riesgos mecánicos, químicos y locativos.",
    highlights: [
      "Elaboración y capacitación en sistema de Bloqueo y Etiquetado (LOTO)",
      "Inspecciones de seguridad, señalización y demarcación normativa",
      "Almacenamiento seguro y matrices de compatibilidad química",
    ],
  },
  {
    id: "riesgo-electrico",
    image: "/images/portafolio/riesgo-electrico.jpg",
    title: "Ingeniería y Riesgo Eléctrico",
    subtitle: "Diagnóstico en tableros, subestaciones y control técnico.",
    category: "Ingeniería",
    detail:
      "Evaluación especializada de infraestructura eléctrica, tableros de distribución y subestaciones junto con capacitación al personal operativo en procedimientos de trabajo seguro.",
    highlights: [
      "Inspección de tableros, bloqueos y señalización",
      "Aplicación de las 5 reglas de oro en riesgo eléctrico",
      "Informes técnicos claros para cumplimiento normativo",
    ],
  },
  {
    id: "ludicas-pesv",
    image: "/images/portafolio/ludicas-pesv.jpg",
    title: "Actividades Lúdicas · Juntos nos Cuidamos",
    subtitle: "Estaciones pedagógicas de PESV, SPA y autocuidado.",
    category: "Lúdicas y Formación",
    detail:
      "Jornadas lúdico-pedagógicas por estaciones interactivas que convierten temas clave como seguridad vial, prevención de SPA y autocuidado en aprendizajes participativos y cercanos.",
    highlights: [
      "Diseño de estaciones temáticas a la medida",
      "Facilitadores expertos en pedagogía preventiva",
      "Altos niveles de participación y clima positivo",
    ],
  },
  {
    id: "cuadrilatero",
    image: "/images/portafolio/cuadrilatero-preventivo.jpg",
    title: "Campaña Peso Seguro · 0 Accidentes",
    subtitle: "Experiencias gamificadas que fortalecen la prevención.",
    category: "Lúdicas y Formación",
    detail:
      "Campañas creativas de alto impacto visual y gamificación diseñadas para reforzar el manejo seguro de cargas, la cultura de cero accidentes y el compromiso diario de los equipos.",
    highlights: [
      "Puesta en escena temática y material experiencial",
      "Retos prácticos orientados al cuidado osteomuscular",
      "Refuerzo cultural medible en indicadores SST",
    ],
  },
  {
    id: "ergonomia",
    image: "/images/portafolio/ergonomia-salud.jpg",
    title: "Ergonomía y Bienestar Laboral",
    subtitle: "Pausas activas guiadas y acompañamiento asistencial.",
    category: "Lúdicas y Formación",
    detail:
      "Programas presenciales de higiene postural, estiramientos guiados y vigilancia ergonómica adaptados a personal asistencial, administrativo y operativo.",
    highlights: [
      "Rutinas prácticas según la exigencia de cada cargo",
      "Prevención de desórdenes musculoesqueléticos",
      "Acompañamiento cercano en el puesto de trabajo",
    ],
  },
  {
    id: "capacitacion",
    image: "/images/portafolio/capacitacion-juridica.jpg",
    title: "Formación Corporativa y Derecho Laboral",
    subtitle: "Jornadas presenciales de actualización normativa y SST.",
    category: "Lúdicas y Formación",
    detail:
      "Conferencias y talleres dirigidos a líderes, áreas de talento humano y comités internos sobre normativa laboral, responsabilidades en SG-SST y gestión preventiva.",
    highlights: [
      "Casos prácticos enfocados en legislación colombiana",
      "Actualización clara para líderes y equipos de gestión",
      "Material de soporte y registro de asistencia",
    ],
  },
];

const CATEGORIES: Category[] = [
  "Todas",
  "VR y PESV",
  "Emergencias",
  "Ingeniería",
  "Lúdicas y Formación",
];

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

function getBentoSpan(index: number, total: number): string {
  if (total <= 2) return "md:col-span-6 h-[340px] sm:h-[400px]";
  if (total === 3) {
    if (index === 0) return "md:col-span-12 h-[360px] sm:h-[440px]";
    return "md:col-span-6 h-[320px] sm:h-[360px]";
  }
  const pattern = [
    "md:col-span-7 h-[340px] sm:h-[420px]",
    "md:col-span-5 h-[340px] sm:h-[420px]",
    "md:col-span-5 h-[320px] sm:h-[380px]",
    "md:col-span-7 h-[320px] sm:h-[380px]",
    "md:col-span-6 h-[320px] sm:h-[360px]",
    "md:col-span-6 h-[320px] sm:h-[360px]",
  ];
  return pattern[index % pattern.length];
}

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todas");
  const [selected, setSelected] = useState<PortfolioBanner | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const visibleItems =
    activeCategory === "Todas"
      ? BANNERS.slice(0, 6)
      : BANNERS.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full bg-white py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-gray-100 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado limpio estilo Apple */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.02] text-[#1d1d1f]">
              Experiencias reales.
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Prevención en Acción.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#86868b] leading-relaxed">
              Intervenciones técnicas, formación experiencial y apoyo logístico en campo para
              empresas y convenios ARL en todo el país.
            </p>
          </div>

          {/* Filtros minimalistas */}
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
                      ? "bg-[#1d1d1f] text-white shadow-sm"
                      : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-gray-200/80 hover:text-[#1d1d1f]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Gallery Inmersiva estilo Apple.com */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((banner, idx) => (
              <motion.button
                key={banner.id}
                layout
                type="button"
                onClick={() => setSelected(banner)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: APPLE_EASE }}
                whileHover={{ scale: 0.992 }}
                whileTap={{ scale: 0.98 }}
                className={`group relative w-full overflow-hidden rounded-[2rem] bg-[#0A0A0B] text-left cursor-pointer shadow-[0_14px_40px_rgba(15,23,42,0.08)] hover:shadow-[0_28px_70px_rgba(15,23,42,0.18)] transition-shadow duration-500 ${getBentoSpan(
                  idx,
                  visibleItems.length
                )}`}
              >
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />

                {/* Viñeta cinematográfica inferior */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 group-hover:from-black/90" />

                {/* Contenido inferior + botón + estilo Apple */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div className="max-w-md">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                      {banner.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-2">
                      {banner.subtitle}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#1d1d1f] group-hover:rotate-90">
                    <Plus className="h-5 w-5 stroke-[2]" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal Editorial Apple (sin tarjetas grises) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ type: "spring", stiffness: 290, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[2.25rem] bg-white shadow-[0_32px_100px_rgba(0,0,0,0.4)] my-auto"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar detalle"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Cabecera fotográfica limpia */}
              <div className="relative w-full aspect-[16/9] bg-black">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 sm:bottom-7 sm:left-9 sm:right-9">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tighter leading-[1.06] text-white">
                    {selected.title}
                  </h3>
                </div>
              </div>

              {/* Cuerpo editorial limpio con líneas finas */}
              <div className="p-6 sm:p-9 space-y-6">
                <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                  {selected.detail}
                </p>

                <ul className="divide-y divide-gray-100 border-t border-b border-gray-100">
                  {selected.highlights.map((point, index) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.1 + index * 0.06, ease: APPLE_EASE }}
                      className="flex items-baseline gap-4 py-3.5 text-sm text-[#1d1d1f]"
                    >
                      <span className="font-mono text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 shrink-0">
                        0{index + 1}
                      </span>
                      <span className="font-medium leading-snug">{point}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#86868b]">
                    Disponible para empresas y convenios ARL en todo el país.
                  </span>
                  <a
                    href="https://wa.link/l2whb7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white px-6 py-3 text-sm font-semibold shadow-[0_10px_25px_rgba(37,99,235,0.25)] transition-opacity"
                  >
                    Solicitar esta experiencia
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
