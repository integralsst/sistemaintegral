import type { Metadata } from "next";
import Link from "next/link";
import { Clock, FileCheck2, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";
import PqrsfForm from "@/app/components/legal/PqrsfForm";

export const metadata: Metadata = {
  title: "PQRSF — Peticiones, Quejas, Reclamos, Sugerencias y Felicitaciones | SIS",
  description:
    "Canal oficial para radicar Peticiones, Quejas, Reclamos, Sugerencias y Felicitaciones (PQRSF) ante SIS Sistema Integral en Riesgos Laborales.",
};

export default function PqrPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900">
      {/* Header oscuro compacto */}
      <section className="relative overflow-hidden bg-[#0A0A0B] pt-36 pb-16 px-4 sm:px-6 lg:px-8 text-white">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#2ab7f6]/15 blur-[110px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#2ab7f6] mb-5">
            <MessageSquareText className="h-3.5 w-3.5" />
            Atención al Usuario · Ley 1755 de 2015
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Sistema de PQRSF
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-gray-400 leading-relaxed">
            Radica tus Peticiones, Quejas, Reclamos, Sugerencias o Felicitaciones ante{" "}
            <span className="text-white font-medium">{SIS_LEGAL.nombreComercial}</span>. Cada
            solicitud genera un número de radicado único para su seguimiento.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna de información y plazos */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-[#080a9c]">
                <Clock className="h-5 w-5" />
                <h2 className="text-base font-bold text-gray-950">Tiempos de respuesta</h2>
              </div>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#2ab7f6] shrink-0" />
                  <span>
                    <strong className="text-gray-900">15 días hábiles:</strong> Peticiones generales,
                    quejas, reclamos, sugerencias y felicitaciones.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#080a9c] shrink-0" />
                  <span>
                    <strong className="text-gray-900">10 días hábiles:</strong> Peticiones de
                    documentos e información.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-gray-950">Otros canales oficiales</h2>
              <ul className="space-y-3.5 text-sm text-gray-600">
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#080a9c] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Correos electrónicos
                    </p>
                    <div className="flex flex-col gap-0.5 mt-0.5">
                      <a
                        href={`mailto:${SIS_LEGAL.correoPqrsf}`}
                        className="font-medium text-gray-900 hover:text-blue-600 break-all"
                      >
                        {SIS_LEGAL.correoPqrsf}
                      </a>
                      <a
                        href={`mailto:${SIS_LEGAL.correoGerencia}`}
                        className="text-xs font-medium text-blue-600 hover:underline break-all"
                      >
                        {SIS_LEGAL.correoGerencia} (Hábeas Data)
                      </a>
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#080a9c] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Teléfono
                    </p>
                    <p className="font-medium text-gray-900">{SIS_LEGAL.telefono}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{SIS_LEGAL.horarioAtencion}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#080a9c] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Domicilio
                    </p>
                    <p className="font-medium text-gray-900">{SIS_LEGAL.direccion}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-[#080a9c]">
                <FileCheck2 className="h-4 w-4" />
                <h2 className="text-sm font-bold text-gray-950">Documentos relacionados</h2>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <Link
                  href="/terminos-condiciones"
                  className="text-gray-600 hover:text-[#080a9c] font-medium underline underline-offset-2"
                >
                  Términos y Condiciones Web →
                </Link>
                <Link
                  href="/politica-privacidad"
                  className="text-gray-600 hover:text-[#080a9c] font-medium underline underline-offset-2"
                >
                  Política de Tratamiento de Datos Personales →
                </Link>
              </div>
            </div>
          </aside>

          {/* Columna del formulario */}
          <div className="lg:col-span-8">
            <PqrsfForm />
          </div>
        </div>
      </div>
    </div>
  );
}
