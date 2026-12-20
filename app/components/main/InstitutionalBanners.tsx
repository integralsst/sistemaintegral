"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function InstitutionalBanners() {
  return (
    <section className="w-full bg-[#F5F5F7] py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-sans">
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
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-5">
            <h3 className="text-3xl sm:text-4xl font-black tracking-tighter leading-[1.04] text-[#1d1d1f]">
              Alianza Técnica.
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                Entornos Seguros.
              </span>
            </h3>
            <p className="text-sm sm:text-base text-[#86868b] leading-relaxed">
              Con más de 11 años de trayectoria y más de 100 empresas clientes, diseñamos productos
              y estrategias de intervención técnica según el sector económico y nivel de riesgo,
              respaldando a ARL y organizaciones en su fidelización, posicionamiento y
              fortalecimiento en SG-SST, PESV y Sistemas Integrados de Gestión.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.link/l2whb7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white px-6 py-3.5 text-sm font-semibold transition-opacity shadow-[0_10px_25px_rgba(37,99,235,0.25)]"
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
