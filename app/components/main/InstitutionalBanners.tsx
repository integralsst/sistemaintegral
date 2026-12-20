"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function InstitutionalBanners() {
  return (
    <section className="w-full bg-[#F5F5F7] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Fila superior: 2 banners institucionales */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm hover:shadow-xl transition-shadow"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/portafolio/banner-trayectoria.jpg"
                alt="Más de una década generando entornos de trabajo más seguros — 11 años y más de 100 empresas clientes"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm hover:shadow-xl transition-shadow"
          >
            <div className="relative w-full aspect-[16/9]">
              <Image
                src="/images/portafolio/banner-lineas.jpg"
                alt="Nuestras líneas de trabajo: SG-SST, PESV y Servicios Especializados"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>

        {/* Banner destacado de Alianza Técnica y Comercial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-gray-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          <div className="lg:col-span-7 relative w-full aspect-[16/9]">
            <Image
              src="/images/portafolio/banner-alianza.jpg"
              alt="Queremos ser parte de una alianza Técnica y Comercial — SIS"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-4">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#080a9c]">
              Alianza Técnica y Comercial
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950">
              Construyamos juntos entornos laborales seguros.
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Acompañamos a ARL y empresas en Colombia con rigor técnico, innovación en campo y
              resultados medibles en SG-SST y PESV.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.link/l2whb7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0B] hover:bg-[#080a9c] text-white px-6 py-3.5 text-sm font-semibold transition-colors shadow-md"
              >
                Hablar con un especialista
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
