"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";
import BlogCarousel from "./BlogCarousel";
import TrabajaConNosotros from "./TrabajaConNosotros";

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

const TECHNICAL_SERVICES = [
  {
    title: "Programas Educativos de Seguridad y Salud en el Trabajo",
    description:
      "Nuestra oferta formativa cuenta con una amplia variedad de temáticas para fomentar una cultura de prevención y autocuidado en las empresas.",
    image: "/images/portafolio/emergencias-extintores.jpg",
    href: "/servicios/gestion-a-emergencias",
    icon: GraduationCap,
  },
  {
    title: "Servicios Especializados en Seguridad y Salud en el Trabajo",
    description:
      "Brindamos acompañamiento profesional e interdisciplinario a las empresas para el diseño y desarrollo de sus actividades, programas y Sistemas de Vigilancia Epidemiológica.",
    image: "/images/portafolio/riesgo-electrico.jpg",
    href: "/servicios/gestion-especializada",
    icon: ShieldCheck,
  },
  {
    title: "Diseño e Implementación del SG-SST",
    description:
      "Ofrecemos asesoría, asistencia y acompañamiento técnico a las empresas en la planificación y desarrollo del Sistema de Gestión de Seguridad y Salud en el Trabajo.",
    image: "/images/Banner1.png",
    href: "/servicios/gestion-documental",
    icon: ClipboardCheck,
  },
  {
    title: "Outsourcing Especializado en Seguridad y Salud en el Trabajo",
    description:
      "Contamos con servicios Outsourcing parciales o integrales, con equipos interdisciplinarios y especializados que nos posicionan como líderes en el mercado.",
    image: "/images/portafolio/vr-simulacion.jpg",
    href: "/servicios/gestion-a-la-intervencion",
    icon: Users,
  },
];

const TRAINING_TOPICS = [
  "Seguridad vial y Plan Estratégico de Seguridad Vial (PESV).",
  "Manejo seguro de herramientas manuales y seguridad en manos.",
  "Matriz de identificación de peligros y valoración de riesgos.",
  "Trabajo seguro en plantas e instalaciones industriales.",
  "Prevención de caídas a nivel y prevención de caídas en escaleras.",
  "Conformación de brigadas de emergencia, primeros auxilios (RCP/DEA) y control de incendios.",
];

const QUICK_ACCESS = [
  {
    title: "Conoce más de nuestros servicios SG-SST",
    subtitle: "Gestión documental, intervención, emergencias y gestión especializada.",
    href: "/servicios/gestion-documental",
    icon: ShieldCheck,
  },
  {
    title: "Radica tus PQRSF en línea",
    subtitle: "Canal oficial de peticiones, quejas, reclamos, sugerencias y felicitaciones.",
    href: "/pqr",
    icon: MessageSquareText,
  },
  {
    title: "Trabaja con nosotros · Vacantes",
    subtitle: "Consulta los cargos disponibles y envía tu hoja de vida a SIS.",
    href: "/trabaja-con-nosotros",
    icon: Briefcase,
  },
];

export default function IntersaludCloneView() {
  return (
    <div className="w-full bg-white text-[#1d1d1f] font-sans">
      {/* 1. HERO TÉCNICO SG-SST (Lenguaje Intersalud + Diseño Apple SIS) */}
      <section className="relative w-full pt-36 pb-20 md:pt-44 md:pb-28 px-6 md:px-12 lg:px-16 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.03] text-[#1d1d1f]">
              Servicios Integrales para la implementación del{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST)
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#86868b] leading-relaxed max-w-xl">
              En Pereira y toda Colombia. Somos una empresa de servicios especializada en Seguridad y
              Salud en el Trabajo, con amplio conocimiento y experiencia en la implementación de
              programas orientados a la prevención de riesgos laborales.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://wa.link/l2whb7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm sm:text-[15px] px-7 py-3.5 shadow-[0_12px_30px_rgba(37,99,235,0.26)] transition-opacity"
              >
                Solicita asesoría en SG-SST
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#servicios-tecnicos"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-[#1d1d1f] font-semibold text-sm sm:text-[15px] px-7 py-3.5 transition-colors"
              >
                Explorar líneas de servicio
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: APPLE_EASE }}
            className="lg:col-span-6"
          >
            <div className="relative w-full aspect-[16/10] rounded-[2rem] overflow-hidden shadow-[0_24px_70px_-15px_rgba(15,23,42,0.16)] bg-[#F5F5F7]">
              <Image
                src="/images/portafolio/portafolio-hero.jpg"
                alt="SIS Sistema Integral en Riesgos Laborales — Portafolio SG-SST"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CUATRO PILARES DE SERVICIOS SG-SST */}
      <section
        id="servicios-tecnicos"
        className="w-full bg-[#FAFAFA] py-20 md:py-28 px-6 md:px-12 lg:px-16 border-t border-gray-100"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-14">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.02] text-[#1d1d1f]">
              Soluciones Integrales en{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Seguridad y Salud.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#86868b] leading-relaxed">
              Transformamos los requerimientos legales del SG-SST en beneficios medibles para su
              organización y fomentamos una cultura sostenible de prevención y autocuidado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TECHNICAL_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: APPLE_EASE }}
                  className="group relative overflow-hidden rounded-[2rem] bg-[#0A0A0B] min-h-[380px] sm:min-h-[420px] flex flex-col justify-end shadow-[0_16px_45px_rgba(15,23,42,0.1)]"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />

                  <div className="relative z-10 p-7 sm:p-9 space-y-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">{service.description}</p>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300 hover:text-white transition-colors pt-1"
                    >
                      Saber más
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ESPECIALISTAS EN SG-SST · GARANTIZAMOS LA SALUD Y SEGURIDAD DE TU EQUIPO */}
      <section className="w-full bg-white py-20 md:py-28 px-6 md:px-12 lg:px-16 border-t border-gray-100">
        <div className="mx-auto max-w-7xl space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                <HeartPulse className="h-4 w-4" />
                Especialistas en SG-SST en Pereira y Colombia
              </div>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tighter leading-[1.03] text-[#1d1d1f]">
                Garantizamos la{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                  salud y seguridad
                </span>{" "}
                de tu equipo.
              </h2>
              <p className="text-base text-[#515154] leading-relaxed">
                Somos una empresa de servicios especializada en{" "}
                <strong className="text-[#1d1d1f]">Seguridad y Salud en el Trabajo</strong>, con
                más de una década de experiencia acompañando a organizaciones y ARL en la
                implementación de programas técnicos orientados a la prevención de riesgos,
                medicina preventiva, higiene y seguridad industrial.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://wa.link/l2whb7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] hover:bg-blue-600 text-white px-6 py-3 text-sm font-semibold transition-colors"
                >
                  Más información
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+573006764050"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-[#1d1d1f] hover:bg-gray-50 transition-colors"
                >
                  <Phone className="h-4 w-4 text-blue-600" />
                  +57 300 676 4050
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden border border-black/[0.06] shadow-[0_20px_60px_rgba(15,23,42,0.1)]">
                <Image
                  src="/images/portafolio/banner-trayectoria.jpg"
                  alt="Más de una década generando entornos de trabajo más seguros"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* 3 Accesos rápidos institucionales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUICK_ACCESS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-3xl border border-black/[0.06] bg-[#FAFAFA] hover:bg-white p-7 transition-all hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)] flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-[#1d1d1f] group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#86868b] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CAPACITACIONES EN SEGURIDAD INDUSTRIAL Y PREVENCIÓN */}
      <section className="w-full bg-[#FAFAFA] py-20 md:py-28 px-6 md:px-12 lg:px-16 border-t border-gray-100">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter leading-[1.03] text-[#1d1d1f]">
              Capacitaciones en{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Seguridad Industrial.
              </span>
            </h2>

            <ul className="divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
              {TRAINING_TOPICS.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-3 py-3.5 text-sm sm:text-base font-medium text-[#1d1d1f]"
                >
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 text-xs sm:text-sm text-gray-700 space-y-1.5">
              <p className="font-bold text-blue-700 uppercase tracking-wider text-[11px]">
                Importante
              </p>
              <p>
                • Las capacitaciones se pueden tomar de forma independiente y programar según las
                necesidades de su empresa.
              </p>
              <p>
                • Se pueden agendar por grupos y combinar con otras líneas temáticas del plan anual
                de trabajo SG-SST.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[16/10] sm:col-span-2 rounded-3xl overflow-hidden shadow-md">
              <Image
                src="/images/portafolio/seguridad-industrial.jpg"
                alt="Capacitaciones en Seguridad Industrial SIS"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-md">
              <Image
                src="/images/portafolio/brigada-rcp.jpg"
                alt="Brigadas de emergencia y primeros auxilios"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-md">
              <Image
                src="/images/portafolio/ludicas-pesv.jpg"
                alt="Actividades lúdicas PESV"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDICADORES Y RESPALDO EN TARJETA ISLA OSCURA */}
      <section className="w-full bg-white py-16 md:py-20 px-6 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[2.25rem] bg-[#0A0A0B] p-8 sm:p-12 lg:p-14 text-white grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: "11+", label: "Años de experiencia" },
            { value: "100+", label: "Empresas asesoradas" },
            { value: "1.500+", label: "Capacitaciones realizadas" },
            { value: "99%", label: "Clientes satisfechos" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-4xl sm:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. BLOG TÉCNICO + TRABAJA CON NOSOTROS */}
      <BlogCarousel />
      <TrabajaConNosotros />

      {/* 7. BANNER DE CONTACTO DIRECTO CORPORATIVO */}
      <section className="w-full bg-[#FAFAFA] py-16 px-6 md:px-12 lg:px-16 border-t border-gray-100">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-white border border-black/[0.06] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-5 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tighter text-[#1d1d1f]">
              Datos de contacto SIS
            </h3>
            <p className="text-sm text-[#86868b]">
              Cotización de servicios SG-SST, PESV, capacitaciones y asesorías técnicas.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-blue-600 mt-1 shrink-0" />
              <div>
                <p className="font-bold text-[#1d1d1f]">Sede Administrativa</p>
                <p className="text-xs text-gray-500 mt-0.5">{SIS_LEGAL.direccion}</p>
                <p className="text-xs text-gray-400 mt-0.5">{SIS_LEGAL.horarioAtencion}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-blue-600 mt-1 shrink-0" />
              <div className="space-y-1">
                <p className="font-bold text-[#1d1d1f]">Cotización y Gerencia</p>
                <a
                  href={`mailto:${SIS_LEGAL.correoGerencia}`}
                  className="block text-xs text-blue-600 hover:underline"
                >
                  {SIS_LEGAL.correoGerencia}
                </a>
                <a
                  href={`mailto:${SIS_LEGAL.correoPqrsf}`}
                  className="block text-xs text-gray-600 hover:text-blue-600"
                >
                  {SIS_LEGAL.correoPqrsf}
                </a>
                <p className="text-xs font-semibold text-gray-800 pt-0.5">{SIS_LEGAL.telefono}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
