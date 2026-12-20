"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface VideoItem {
  id: string;
  src: string;
  title: string;
  description: string;
  pillars: [string, string, string];
}

const VIDEOS: VideoItem[] = [
  {
    id: "peligros-quimicos",
    src: "/videos/peligros-quimicos.mp4",
    title: "Control Técnico de Peligros Químicos",
    description:
      "Intervenimos el almacenamiento seguro de sustancias, matrices de compatibilidad química y protocolos de protección personal frente a exposición.",
    pillars: ["Sustancias", "Exposición", "Protección"],
  },
  {
    id: "peligros-biologicos",
    src: "/videos/peligros-biologicos.mp4",
    title: "Prevención de Peligros Biológicos",
    description:
      "Implementamos protocolos de bioseguridad, higiene de manos y control de exposición frente a agentes biológicos en entornos asistenciales e industriales.",
    pillars: ["Virus", "Bacterias", "Higiene"],
  },
];

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

function AutoplayVideoCard({ video, index }: { video: VideoItem; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    loadObserver.observe(el);

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            vid
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => {
                setIsPlaying(false);
              });
          }
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.4 }
    );

    playObserver.observe(el);
    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      userPausedRef.current = false;
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <motion.article
      ref={containerRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: APPLE_EASE }}
      className="group flex flex-col"
    >
      {/* Contenedor cinematográfico del video */}
      <div className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden bg-[#0A0A0B] border border-black/[0.06] shadow-[0_24px_60px_-18px_rgba(15,23,42,0.18)]">
        <video
          ref={videoRef}
          src={shouldLoad ? video.src : undefined}
          muted={isMuted}
          loop
          playsInline
          preload="none"
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        />

        {/* Sutil degradado inferior para contraste de controles */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Controles minimalistas flotantes */}
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Activar sonido" : "Silenciar"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#1d1d1f] transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#1d1d1f] transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
        </div>
      </div>

      {/* Contenido editorial limpio debajo del video */}
      <div className="pt-6 px-1 sm:px-2 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-blue-600">
          {video.pillars.map((pillar, i) => (
            <span key={pillar} className="inline-flex items-center gap-2">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-blue-300" />}
              {pillar}
            </span>
          ))}
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1d1d1f] leading-snug">
          {video.title}
        </h3>

        <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
          {video.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function VideoShowcase() {
  return (
    <section className="w-full bg-[#FAFAFA] py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-gray-100 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Encabezado alineado a la tipografía global */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18"
        >
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.02] text-[#1d1d1f]">
              Prevención Visual.
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Cultura en Movimiento.
              </span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-[#86868b] font-medium max-w-md leading-relaxed">
            Contenidos audiovisuales técnicos diseñados para transformar hábitos operativos y
            elevar la percepción del riesgo en cada equipo de trabajo.
          </p>
        </motion.div>

        {/* Grid de 2 videos cinematográficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {VIDEOS.map((video, index) => (
            <AutoplayVideoCard key={video.id} video={video} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
