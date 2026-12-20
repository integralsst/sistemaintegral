"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileUp,
  MapPin,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { ModalidadPostulacion } from "@prisma/client";
import { SIS_LEGAL } from "@/lib/legal-config";

export interface PublicVacante {
  id: string;
  titulo: string;
  area: string;
  ciudad: string;
  modalidad: ModalidadPostulacion;
  tipoContrato: string;
  salario: string | null;
  descripcion: string;
  requisitos: string;
  creadoEn: string;
}

const MODALIDAD_LABELS: Record<ModalidadPostulacion, string> = {
  PRESENCIAL: "Presencial",
  VIRTUAL: "Remoto / Virtual",
  MIXTA: "Híbrido",
};

const APPLE_EASE = [0.16, 1, 0.3, 1] as const;
const MAX_PDF_BYTES = 10 * 1024 * 1024;

const inputStyle =
  "w-full rounded-xl border border-gray-200 bg-gray-50/80 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/12 disabled:opacity-60";

function parseRequirements(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
}

export default function CareersClient({
  initialVacantes,
}: {
  initialVacantes: PublicVacante[];
}) {
  const [query, setQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("Todas");
  const [expandedId, setExpandedId] = useState<string | null>(
    initialVacantes[0]?.id ?? null
  );

  // Modal de postulación
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVacante, setSelectedVacante] = useState<PublicVacante | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const cities = useMemo(() => {
    const unique = Array.from(new Set(initialVacantes.map((v) => v.ciudad))).sort();
    return ["Todas", ...unique];
  }, [initialVacantes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialVacantes.filter((v) => {
      if (cityFilter !== "Todas" && v.ciudad !== cityFilter) return false;
      if (!q) return true;
      return (
        v.titulo.toLowerCase().includes(q) ||
        v.area.toLowerCase().includes(q) ||
        v.ciudad.toLowerCase().includes(q) ||
        v.descripcion.toLowerCase().includes(q)
      );
    });
  }, [initialVacantes, query, cityFilter]);

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && status !== "uploading") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen, status]);

  const openApplication = (vacante: PublicVacante | null) => {
    setSelectedVacante(vacante);
    setStatus("idle");
    setErrorMsg("");
    setFile(null);
    setModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    if (!picked) {
      setFile(null);
      return;
    }
    if (!/\.pdf$/i.test(picked.name) || (picked.type && picked.type !== "application/pdf")) {
      setErrorMsg("Adjunta tu hoja de vida en formato PDF.");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    if (picked.size > MAX_PDF_BYTES) {
      setErrorMsg("El PDF supera el tamaño máximo permitido (10 MB).");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    setErrorMsg("");
    setFile(picked);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setErrorMsg("Adjunta tu hoja de vida en PDF para completar la postulación.");
      return;
    }

    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      city: String(fd.get("city") ?? "").trim(),
      profession: String(fd.get("profession") ?? "").trim(),
      experienceYears: String(fd.get("experienceYears") ?? "0").trim(),
      message: String(fd.get("message") ?? "").trim(),
      cvFileName: file.name,
      consent: fd.get("consent") === "on",
      vacanteId: selectedVacante?.id ?? "",
      website: String(fd.get("website") ?? ""),
    };

    setStatus("uploading");
    setErrorMsg("");

    try {
      const initRes = await fetch("/api/talento/iniciar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const initData = await initRes.json().catch(() => ({}));
      if (!initRes.ok) {
        throw new Error(initData.error || "No pudimos iniciar tu postulación.");
      }

      const uploadForm = new FormData();
      uploadForm.append("file", file);
      uploadForm.append("api_key", initData.apiKey);
      uploadForm.append("signature", initData.signature);
      for (const [k, v] of Object.entries(initData.uploadParameters as Record<string, string>)) {
        uploadForm.append(k, v);
      }

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${initData.cloudName}/raw/upload`,
        { method: "POST", body: uploadForm }
      );
      if (!cloudRes.ok) {
        throw new Error("No pudimos subir tu hoja de vida. Intenta nuevamente.");
      }

      const confirmRes = await fetch("/api/talento/confirmar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: initData.applicationId,
          confirmationToken: initData.confirmationToken,
        }),
      });
      const confirmData = await confirmRes.json().catch(() => ({}));
      if (!confirmRes.ok) {
        throw new Error(confirmData.error || "No pudimos confirmar tu postulación.");
      }

      setStatus("done");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Ocurrió un error inesperado. Intenta nuevamente."
      );
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] font-sans">
      {/* Hero minimalista coherente con SIS */}
      <section className="pt-36 pb-14 md:pt-44 md:pb-20 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.02] text-[#1d1d1f]">
                Trabaja con{" "}
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
                  Nosotros.
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#86868b] max-w-2xl leading-relaxed">
                Únete a un equipo técnico que protege organizaciones en toda Colombia. Consulta
                nuestras vacantes abiertas o envía tu hoja de vida a nuestro banco de talento.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => openApplication(null)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm px-7 py-3.5 shadow-[0_12px_30px_rgba(37,99,235,0.26)] transition-opacity cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Enviar hoja de vida general
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tablero de vacantes */}
      <section className="bg-[#FAFAFA] py-14 md:py-20 px-4 sm:px-6 lg:px-8 min-h-[55vh]">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Barra de búsqueda + filtros por ciudad */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:max-w-md">
              <Search className="h-4 w-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por cargo, área o ciudad..."
                className="w-full rounded-full border border-gray-200 bg-white pl-11 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            {cities.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {cities.map((c) => {
                  const active = cityFilter === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCityFilter(c)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#1d1d1f] text-white shadow-sm"
                          : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-950"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Lista de vacantes */}
          {filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-gray-200/80 bg-white p-10 sm:p-14 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1d1d1f]">
                {initialVacantes.length === 0
                  ? "En este momento no tenemos vacantes publicadas"
                  : "No encontramos vacantes con ese filtro"}
              </h2>
              <p className="text-sm sm:text-base text-[#86868b] max-w-lg mx-auto">
                Igual queremos conocer tu perfil. Déjanos tu hoja de vida en nuestro banco de
                talento para tenerte en cuenta en próximas convocatorias.
              </p>
              <button
                type="button"
                onClick={() => openApplication(null)}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] hover:bg-blue-600 text-white px-7 py-3 text-sm font-semibold transition-colors cursor-pointer"
              >
                Postularme al banco de talento
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((vacante) => {
                const isOpen = expandedId === vacante.id;
                const reqs = parseRequirements(vacante.requisitos);

                return (
                  <motion.article
                    key={vacante.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="rounded-[2rem] border border-black/[0.06] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition-shadow overflow-hidden"
                  >
                    <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-gray-500">
                          <span className="text-blue-600 font-bold">{vacante.area}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-gray-400" />
                            {vacante.ciudad}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-gray-400" />
                            {MODALIDAD_LABELS[vacante.modalidad]}
                          </span>
                          <span>·</span>
                          <span>{vacante.tipoContrato}</span>
                          {vacante.salario && (
                            <>
                              <span>·</span>
                              <span className="text-gray-900 font-semibold">{vacante.salario}</span>
                            </>
                          )}
                        </div>

                        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1d1d1f]">
                          {vacante.titulo}
                        </h2>
                        <p className="text-sm text-[#515154] leading-relaxed max-w-3xl">
                          {vacante.descripcion}
                        </p>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                        {reqs.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setExpandedId(isOpen ? null : vacante.id)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                          >
                            {isOpen ? "Ocultar requisitos" : "Ver requisitos"}
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openApplication(vacante)}
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-opacity cursor-pointer"
                        >
                          Postularme
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && reqs.length > 0 && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: APPLE_EASE }}
                          className="overflow-hidden border-t border-gray-100 bg-[#FAFAFA]/70"
                        >
                          <div className="px-6 py-5 sm:px-8 sm:py-6">
                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-3">
                              Requisitos del perfil
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {reqs.map((req, idx) => (
                                <li
                                  key={`${vacante.id}-req-${idx}`}
                                  className="flex items-baseline gap-3 text-sm text-[#1d1d1f]"
                                >
                                  <span className="font-mono text-[11px] font-bold text-blue-600 shrink-0">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          )}

          {/* Bloque inferior de banco de talento */}
          {filtered.length > 0 && (
            <div className="rounded-[2rem] border border-black/[0.06] bg-[#0A0A0B] p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                  ¿No encuentras tu cargo ideal?
                </h3>
                <p className="mt-1.5 text-sm text-gray-400">
                  Envía tu hoja de vida a nuestro banco de talento y te contactaremos cuando abra
                  una oportunidad acorde a tu perfil.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openApplication(null)}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-gray-100 text-[#0A0A0B] px-6 py-3 text-sm font-bold transition-colors cursor-pointer"
              >
                Postulación espontánea
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Modal de Postulación */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => status !== "uploading" && setModalOpen(false)}
            className="fixed inset-0 z-[160] flex items-center justify-center bg-black/60 backdrop-blur-xl p-4 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Formulario de postulación"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[2rem] bg-white shadow-2xl overflow-hidden my-auto max-h-[92dvh] flex flex-col"
            >
              {/* Header modal */}
              <div className="flex items-start justify-between gap-4 border-b border-gray-100 px-6 py-5 sm:px-8 shrink-0">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
                    {selectedVacante ? `Postulación · ${selectedVacante.ciudad}` : "Banco de Talento"}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1d1d1f] mt-0.5">
                    {selectedVacante ? selectedVacante.titulo : "Postulación general"}
                  </h2>
                </div>
                <button
                  type="button"
                  disabled={status === "uploading"}
                  onClick={() => setModalOpen(false)}
                  aria-label="Cerrar"
                  className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer disabled:opacity-40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Contenido modal */}
              <div className="overflow-y-auto px-6 py-6 sm:px-8">
                {status === "done" ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-black tracking-tight text-[#1d1d1f]">
                      Postulación recibida
                    </h3>
                    <p className="text-sm text-[#515154] max-w-md mx-auto leading-relaxed">
                      Gracias por postularte a{" "}
                      <strong>
                        {selectedVacante ? selectedVacante.titulo : SIS_LEGAL.nombreComercial}
                      </strong>
                      . Recibimos tus datos y tu hoja de vida correctamente para revisión de nuestro
                      equipo de selección.
                    </p>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white cursor-pointer"
                    >
                      Listo
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot */}
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                          Nombre completo *
                        </label>
                        <input
                          name="fullName"
                          required
                          minLength={4}
                          maxLength={120}
                          placeholder="Tu nombre y apellidos"
                          className={inputStyle}
                          disabled={status === "uploading"}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                          Correo electrónico *
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          maxLength={190}
                          placeholder="correo@ejemplo.com"
                          className={inputStyle}
                          disabled={status === "uploading"}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          name="phone"
                          type="tel"
                          required
                          minLength={7}
                          maxLength={20}
                          placeholder="Ej. 300 000 0000"
                          className={inputStyle}
                          disabled={status === "uploading"}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                          Ciudad *
                        </label>
                        <input
                          name="city"
                          required
                          minLength={2}
                          maxLength={120}
                          defaultValue={selectedVacante?.ciudad ?? ""}
                          placeholder="Ej. Pereira"
                          className={inputStyle}
                          disabled={status === "uploading"}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                          Profesión o perfil *
                        </label>
                        <input
                          name="profession"
                          required
                          minLength={2}
                          maxLength={140}
                          placeholder="Ej. Profesional en SST / Ingeniero Industrial"
                          className={inputStyle}
                          disabled={status === "uploading"}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                          Años de experiencia *
                        </label>
                        <input
                          name="experienceYears"
                          type="number"
                          min={0}
                          max={60}
                          required
                          defaultValue={1}
                          className={inputStyle}
                          disabled={status === "uploading"}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                        Hoja de vida (PDF, máx. 10 MB) *
                      </label>
                      <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50/70 px-4 py-3.5 cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-colors">
                        <div className="flex items-center gap-3 min-w-0">
                          <FileUp className="h-5 w-5 text-blue-600 shrink-0" />
                          <span className="text-sm text-gray-700 truncate">
                            {file ? file.name : "Seleccionar archivo PDF..."}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-blue-600 shrink-0">
                          {file ? "Cambiar" : "Subir PDF"}
                        </span>
                        <input
                          ref={fileRef}
                          type="file"
                          accept=".pdf,application/pdf"
                          onChange={handleFileChange}
                          className="sr-only"
                          disabled={status === "uploading"}
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                        Mensaje breve (opcional)
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        maxLength={1200}
                        placeholder="Cuéntanos brevemente tu experiencia o disponibilidad."
                        className={inputStyle}
                        disabled={status === "uploading"}
                      />
                    </div>

                    <label className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-[#F5F5F7]/70 p-4 cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        required
                        disabled={status === "uploading"}
                        className="mt-0.5 h-4 w-4 accent-blue-600 cursor-pointer shrink-0"
                      />
                      <span className="text-xs leading-relaxed text-gray-700">
                        He leído la{" "}
                        <Link
                          href="/politica-privacidad"
                          target="_blank"
                          className="font-semibold text-blue-600 underline underline-offset-2"
                        >
                          Política de Tratamiento de Datos Personales
                        </Link>{" "}
                        de <strong>SIS S.A.S.</strong> y autorizo el tratamiento de mis datos y hoja
                        de vida para gestionar mi postulación. *
                      </span>
                    </label>

                    {errorMsg && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "uploading"}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white py-3.5 px-6 text-sm font-semibold shadow-md transition-opacity cursor-pointer disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                      {status === "uploading" ? "Enviando postulación..." : "Enviar postulación"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
