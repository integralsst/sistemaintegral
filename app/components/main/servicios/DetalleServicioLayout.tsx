"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, Variants } from 'framer-motion';
import { 
  ArrowLeft, CheckCircle2, ChevronRight, CalendarCheck, 
  MessageCircle, FileText, ShieldCheck, TrendingUp, Zap,
  Download, ExternalLink, X, Pause, Play, Volume2, VolumeX
} from 'lucide-react';
import { ServiceCategory } from '@/app/lib/data/services';
import VideoShowcase from '@/app/components/main/VideoShowcase';

const BROCHURE_ID = '1sQNAGzCI7N0WNAt849kXcbq886XoGlhG';
const BROCHURE_PREVIEW_URL = `https://docs.google.com/presentation/d/${BROCHURE_ID}/preview`;
const BROCHURE_PDF_URL = `https://docs.google.com/presentation/d/${BROCHURE_ID}/export/pdf`;

interface LayoutProps {
  data: ServiceCategory;
}

// Componente auxiliar para animar elementos cuando entran en pantalla (Efecto Apple)
const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ y: 28, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

export default function DetalleServicioLayout({ data }: LayoutProps) {
  const [brochureOpen, setBrochureOpen] = useState(false);
  const bannerVideoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  const toggleBannerPlay = () => {
    const vid = bannerVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleBannerMute = () => {
    const vid = bannerVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsVideoMuted(vid.muted);
  };

  useEffect(() => {
    if (!brochureOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBrochureOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [brochureOpen]);
  
  // Variantes para listas
  const listContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const listItem: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", damping: 25 } }
  };

  return (
    // Flujo normal del documento, pt-32 asegura que el Smart Navbar no tape nada.
    <main className="w-full bg-white pt-32 pb-24 antialiased selection:bg-blue-200 selection:text-blue-900">
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* NAVEGACIÓN Y TÍTULO PRINCIPAL (Centrado estilo Keynote) */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-8"
          >
            <Link href="/#servicios" className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors">
              <ArrowLeft size={18} strokeWidth={2.5} />
            </Link>
            <div className="flex items-center space-x-2 text-sm font-semibold text-gray-500 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
              <span>Servicios SG-SST</span>
              <span className="text-gray-300">/</span>
              <span className="text-blue-600">{data.title}</span>
            </div>
          </motion.div>

          <Reveal>
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-black leading-[1.05] tracking-tighter text-gray-950 mb-8">
              {data.title}
            </h1>
          </Reveal>
          
          <Reveal delay={0.1}>
            <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed max-w-3xl mx-auto">
              {data.description}
            </p>
          </Reveal>
        </div>

        {/* CÁPSULA DE VIDEO O IMAGEN (Proporción 16:9 exacta para evitar recortes) */}
        <Reveal delay={0.2}>
          <div className="w-full max-w-6xl mx-auto aspect-[16/9] bg-[#0A0A0B] rounded-[2rem] md:rounded-[2.75rem] relative overflow-hidden mb-24 shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-200/60 group">
            {data.bannerVideo ? (
              <>
                <video
                  ref={bannerVideoRef}
                  src={data.bannerVideo}
                  poster={data.bannerImage}
                  autoPlay
                  muted={isVideoMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onClick={toggleBannerPlay}
                  className="w-full h-full object-cover cursor-pointer"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-10 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleBannerMute}
                    aria-label={isVideoMuted ? "Activar sonido" : "Silenciar"}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#1d1d1f] transition-all cursor-pointer"
                  >
                    {isVideoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleBannerPlay}
                    aria-label={isVideoPlaying ? "Pausar video" : "Reproducir video"}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#1d1d1f] transition-all cursor-pointer"
                  >
                    {isVideoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                  </button>
                </div>
              </>
            ) : (
              <motion.div 
                initial={{ scale: 1.03 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <Image 
                  src={data.bannerImage} 
                  alt={data.title} 
                  fill 
                  className="object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-[1.02]"
                  quality={100}
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
              </motion.div>
            )}
          </div>
        </Reveal>

        {/* GRID DE CONTENIDO (Flujo tradicional con Sticky lateral) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* COLUMNA IZQUIERDA (Alcance y Beneficios) */}
          <div className="lg:col-span-8 space-y-24">
            
            {/* Sección: Alcance Técnico */}
            <section>
              <Reveal>
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
                    <Zap size={24} strokeWidth={2} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Alcance Técnico</h2>
                </div>
              </Reveal>

              <motion.div 
                variants={listContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {data.items.map((item, index) => (
                  <motion.div 
                    key={index}
                    variants={listItem}
                    className="p-6 rounded-[1.5rem] bg-[#f5f5f7] border border-white hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 group"
                  >
                    <CheckCircle2 size={24} strokeWidth={2.5} className="text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 font-medium leading-relaxed block">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* Sección: Impacto Organizacional */}
            <section>
              <Reveal>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 tracking-tight">Impacto Organizacional</h2>
              </Reveal>
              
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "Blindaje Legal Activo", desc: "Su organización operará bajo la estricta alineación del Decreto 1072 y la Resolución 0312, mitigando riesgos de sanciones." },
                  { icon: TrendingUp, title: "Productividad y Continuidad", desc: "Reducción medible del ausentismo mediante la implementación de entornos laborales preventivos y seguros." },
                  { icon: FileText, title: "Trazabilidad Documental", desc: "Generación de soportes, matrices y planes de acción auditables en cualquier momento por entidades reguladoras." }
                ].map((card, idx) => (
                  <Reveal key={idx} delay={idx * 0.1}>
                    <div className="flex flex-col sm:flex-row gap-6 p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-900/5 transition-shadow duration-500">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                          <card.icon size={30} strokeWidth={1.5} />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">{card.title}</h3>
                        <p className="text-lg text-gray-500 leading-relaxed">{card.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          </div>

          {/* COLUMNA DERECHA (Panel de Comando Oscuro - Estilo Apple Pro) */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-32 space-y-6">
              
              <Reveal delay={0.3}>
                <div className="bg-[#0a0a0a] rounded-[2.5rem] p-8 md:p-10 shadow-[0_24px_48px_-16px_rgba(15,23,42,0.28)] border border-gray-800 text-white">
                  
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-gray-300 text-xs font-bold tracking-widest uppercase mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Disponible
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight text-white">
                    Implementar <br/><span className="text-[var(--color-sis-light)]">Solución.</span>
                  </h3>
                  
                  <p className="text-gray-400 mb-10 leading-relaxed">
                    Estructure un SG-SST de alto rendimiento alineado a su modelo de negocio con nuestros especialistas.
                  </p>

                  <div className="space-y-4">
                    <a
                      href="https://wa.link/l2whb7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[var(--color-sis-light)] text-black font-bold text-[15px] px-6 py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(42,183,246,0.3)]"
                    >
                      <CalendarCheck size={20} />
                      Agendar Asesoría
                    </a>
                    
                    <a
                      href="https://wa.link/l2whb7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-white/5 border border-white/10 text-white font-semibold text-[15px] px-6 py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors duration-300"
                    >
                      <MessageCircle size={20} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-[2rem] p-6 flex items-center justify-between group hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-white p-3.5 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white shadow-sm border border-gray-100 transition-colors">
                      <FileText size={24} strokeWidth={1.5} />
                    </div>
                    <div className="text-left">
                      <span className="block font-bold text-gray-900 mb-1">Ver o Descargar Brochure</span>
                      <span className="block text-xs text-gray-500 font-medium">Portafolio Oficial SIS · PDF</span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </button>
              </Reveal>

            </div>
          </div>
          
        </div>
      </div>

      {data.showVideoShowcase && (
        <div className="mt-24">
          <VideoShowcase />
        </div>
      )}

      {/* MODAL VISOR Y DESCARGA DE BROCHURE */}
      <AnimatePresence>
        {brochureOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setBrochureOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl h-[86vh] bg-[#0A0A0B] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header del visor */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-500/20">
                    <FileText size={19} strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-white truncate">
                      Brochure Corporativo · SIS Riesgos Laborales
                    </h3>
                    <p className="text-xs text-slate-400 truncate">
                      {data.title} — Portafolio oficial interactivo
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-2.5">
                  <a
                    href={BROCHURE_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:brightness-110 transition-all shadow-lg shadow-blue-500/25"
                  >
                    <Download size={15} />
                    <span>Descargar PDF</span>
                  </a>

                  <a
                    href={BROCHURE_PREVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Abrir en nueva pestaña"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setBrochureOpen(false)}
                    aria-label="Cerrar visor"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Visor embebido */}
              <div className="relative flex-1 bg-slate-950">
                <iframe
                  src={BROCHURE_PREVIEW_URL}
                  title="Brochure SIS Sistema Integral en Riesgos Laborales"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}