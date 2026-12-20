"use client";

import React, { useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  PenTool,
  Search,
  Users,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

interface ProcessStep {
  id: string;
  phase: string;
  title: string;
  description: string;
  deliverables: [string, string, string];
  icon: React.ElementType;
}

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const steps: ProcessStep[] = [
  {
    id: "01",
    phase: "Fase 01 · Planear",
    title: "Diagnóstico Normativo y de Riesgo",
    description:
      "Evaluación técnica frente al Decreto 1072 de 2015, Resolución 0312, PESV y estándares aplicables (ISO 45001, RUC, NORSOK). Identificamos brechas legales y operativas según su sector económico.",
    deliverables: [
      "Evaluación inicial de estándares mínimos y línea base",
      "Matriz de identificación de peligros y valoración de riesgos",
      "Plan de trabajo anual y hoja de ruta priorizada",
    ],
    icon: Search,
  },
  {
    id: "02",
    phase: "Fase 02 · Diseñar",
    title: "Arquitectura del Sistema e Ingeniería",
    description:
      "Estructuración a la medida de documentación SG-SST, Planes de Manejo de Tránsito (PMT), programas LOTO, matrices de compatibilidad química y protocolos de salud mental y acoso laboral.",
    deliverables: [
      "Sistemas Integrados (ISO 9001, 14001, 45001 y MIPG)",
      "Programas de tareas de alto riesgo: alturas y espacios confinados",
      "Planes de prevención, preparación y respuesta ante emergencias",
    ],
    icon: PenTool,
  },
  {
    id: "03",
    phase: "Fase 03 · Hacer",
    title: "Intervención Operativa y Formación",
    description:
      "Despliegue en campo con equipo interdisciplinario: conformación de COPASST y Comités de Convivencia, entrenamiento a brigadas, simulacros, actividades lúdicas y Realidad Virtual.",
    deliverables: [
      "Inspecciones técnicas, red contra incendios y equipos contra caídas",
      "Formación en SST, habilidades blandas y simuladores VR",
      "Apoyo logístico en Semana de la Salud y jornadas masivas",
    ],
    icon: Users,
  },
  {
    id: "04",
    phase: "Fase 04 · Verificar y Actuar",
    title: "Auditoría y Mejora Continua",
    description:
      "Verificación independiente del cumplimiento legal, técnico y ambiental bajo ciclo PHVA. Blindamos su operación ante inspecciones del Ministerio del Trabajo, ARL y certificadoras.",
    deliverables: [
      "Auditorías SG-SST, cumplimiento ambiental y NTC 6072:2014",
      "Indicadores de estructura, proceso, resultado y trazabilidad",
      "Acompañamiento técnico-jurídico y cierre de hallazgos",
    ],
    icon: Activity,
  },
];

export default function FluidProcessSteps() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const mobileTimelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const selectStep = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= steps.length || nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const current = steps[activeIndex];
  const CurrentIcon = current.icon;
  const progressPercent = (activeIndex / (steps.length - 1)) * 100;

  return (
    <section className="w-full bg-[#FAFAFA] text-[#1d1d1f] py-24 md:py-32 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto w-full">
        {/* Cabecera unificada */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20"
        >
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.98] text-[#1d1d1f]">
              El Sistema <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Integral.
              </span>
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#86868b] font-medium max-w-sm leading-relaxed">
            Metodología estructurada bajo ciclo PHVA en 4 fases para el control técnico, legal y
            operativo de los riesgos laborales en su organización.
          </p>
        </motion.div>

        {/* ===================== DESKTOP: LÍNEA DE TIEMPO HORIZONTAL INTERACTIVA ===================== */}
        <div className="hidden md:block">
          {/* Riel + Nodos de Fase 01 a 04 */}
          <div className="relative px-8 mb-12">
            {/* Línea base gris */}
            <div className="absolute top-7 left-14 right-14 h-[2px] bg-gray-200 rounded-full" />

            {/* Línea de progreso animada azul-cian */}
            <div className="absolute top-7 left-14 right-14 h-[2px] overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 origin-left"
                animate={{ width: `${progressPercent}%` }}
                transition={{ type: "spring", stiffness: 180, damping: 26 }}
              />
            </div>

            {/* 4 Nodos */}
            <div className="relative z-10 grid grid-cols-4 gap-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => selectStep(index)}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <div className="relative flex items-center justify-center">
                      {isActive && (
                        <motion.span
                          layoutId="sis-timeline-glow"
                          transition={{ type: "spring", stiffness: 260, damping: 24 }}
                          className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-500/20 blur-xs"
                        />
                      )}

                      <motion.div
                        animate={{ scale: isActive ? 1.08 : 1 }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                          isActive
                            ? "border-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-[0_10px_28px_rgba(37,99,235,0.35)]"
                            : isCompleted
                              ? "border-blue-500 bg-blue-50 text-blue-600"
                              : "border-gray-200 bg-white text-gray-400 group-hover:border-blue-300 group-hover:text-blue-500"
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-5 w-5 stroke-[2.5]" />
                        ) : (
                          <Icon className="h-5 w-5" strokeWidth={1.9} />
                        )}
                      </motion.div>
                    </div>

                    <span
                      className={`mt-4 font-mono text-[11px] font-bold uppercase tracking-widest transition-colors ${
                        isActive
                          ? "text-blue-600"
                          : isCompleted
                            ? "text-blue-500/80"
                            : "text-gray-400"
                      }`}
                    >
                      {step.phase}
                    </span>
                    <span
                      className={`mt-1 text-sm lg:text-base font-bold tracking-tight transition-colors ${
                        isActive
                          ? "text-[#1d1d1f]"
                          : "text-gray-500 group-hover:text-[#1d1d1f]"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escenario dinámico de detalle de la fase activa */}
          <div className="relative overflow-hidden rounded-[2.25rem] border border-black/[0.06] bg-white shadow-[0_24px_70px_-20px_rgba(15,23,42,0.09)]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -32 }}
                transition={{ duration: 0.42, ease: APPLE_EASE }}
                className="grid grid-cols-12 gap-8 p-10 lg:p-14 items-center"
              >
                {/* Columna izquierda: Número gigante + Ícono */}
                <div className="col-span-4 flex flex-col justify-between border-r border-gray-100 pr-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 mb-8">
                    <CurrentIcon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="block font-mono text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-2">
                      {current.phase} de 04
                    </span>
                    <span className="block text-8xl font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 select-none">
                      {current.id}
                    </span>
                  </div>
                </div>

                {/* Columna derecha: Descripción + entregables + navegación */}
                <div className="col-span-8 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-3xl lg:text-4xl font-black tracking-tighter text-[#1d1d1f]">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-base lg:text-lg text-[#515154] leading-relaxed max-w-2xl">
                      {current.description}
                    </p>
                  </div>

                  {/* Lista editorial limpia */}
                  <ul className="divide-y divide-gray-100 border-t border-b border-gray-100">
                    {current.deliverables.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.08 + i * 0.06, ease: APPLE_EASE }}
                        className="flex items-center gap-3.5 py-3 text-sm font-medium text-[#1d1d1f]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Controles Anterior / Siguiente */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5">
                      {steps.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => selectStep(idx)}
                          aria-label={`Ir a ${s.phase}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === activeIndex
                              ? "w-8 bg-gradient-to-r from-blue-600 to-cyan-500"
                              : "w-2 bg-gray-200 hover:bg-gray-300"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectStep(activeIndex - 1)}
                        disabled={activeIndex === 0}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Anterior
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          selectStep(activeIndex === steps.length - 1 ? 0 : activeIndex + 1)
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 px-5 py-2 text-xs font-semibold text-white shadow-sm transition-opacity cursor-pointer"
                      >
                        {activeIndex === steps.length - 1 ? "Volver a Fase 01" : "Siguiente fase"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ===================== MÓVIL: LÍNEA DE TIEMPO VERTICAL CON SCROLL ===================== */}
        <div ref={mobileTimelineRef} className="md:hidden relative pl-9 space-y-6">
          {/* Línea vertical base */}
          <div className="absolute top-3 bottom-3 left-3.5 w-[2px] bg-gray-200 rounded-full" />
          {/* Línea vertical animada al hacer scroll */}
          <motion.div
            style={{ scaleY: smoothScaleY }}
            className="absolute top-3 bottom-3 left-3.5 w-[2px] origin-top bg-gradient-to-b from-blue-600 via-blue-500 to-cyan-500 rounded-full"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: APPLE_EASE }}
                className="relative"
              >
                {/* Nodo circular sobre la línea */}
                <span className="absolute -left-9 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md">
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <div className="rounded-3xl border border-black/[0.06] bg-white p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-600">
                      {step.phase}
                    </span>
                    <span className="font-black text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                      {step.id}
                    </span>
                  </div>
                  <h3 className="text-xl font-black tracking-tight text-[#1d1d1f]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#515154] leading-relaxed">{step.description}</p>
                  <ul className="pt-2 border-t border-gray-100 space-y-1.5">
                    {step.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs font-medium text-gray-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
