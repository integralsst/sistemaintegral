"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;

export default function TrabajaConNosotros() {
  return (
    <section className="w-full bg-white py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-t border-gray-100 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: APPLE_EASE }}
        className="mx-auto max-w-7xl rounded-[2.25rem] border border-black/[0.06] bg-[#FAFAFA] px-7 py-12 sm:px-12 sm:py-16 lg:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
      >
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.02] text-[#1d1d1f]">
            Trabaja con{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
              Nosotros.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#86868b] leading-relaxed">
            Buscamos profesionales en SST, ingeniería, salud, ergonomía y formación que compartan
            nuestro rigor técnico. Conecta tu perfil y postula tu hoja de vida.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="/trabaja-con-nosotros"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm sm:text-base px-8 py-4 shadow-[0_12px_30px_rgba(37,99,235,0.26)] transition-opacity w-full sm:w-auto"
          >
            Trabaja con nosotros
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
