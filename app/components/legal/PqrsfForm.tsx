"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { SIS_LEGAL } from "@/lib/legal-config";

const TIPOS_DOCUMENTO = [
  { value: "CC", label: "C.C. — Cédula de Ciudadanía" },
  { value: "CE", label: "C.E. — Cédula de Extranjería" },
  { value: "PEP", label: "P.E.P. — Permiso Especial de Permanencia" },
  { value: "TI", label: "T.I. — Tarjeta de Identidad" },
  { value: "NIT", label: "NIT — Número de Identificación Tributaria" },
] as const;

const OBJETOS = [
  { value: "PETICION", label: "Petición" },
  { value: "QUEJA", label: "Queja" },
  { value: "RECLAMO", label: "Reclamo" },
  { value: "SUGERENCIA", label: "Sugerencia" },
  { value: "FELICITACION", label: "Felicitación" },
] as const;

interface PqrsfFormState {
  tipoDocumento: string;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  correoElectronico: string;
  confirmacionCorreo: string;
  telefonoPrincipal: string;
  telefonoAdicional: string;
  objeto: string;
  descripcion: string;
  autorizacionDatos: boolean;
  autorizacionComercial: boolean;
}

interface AlertModalState {
  type: "success" | "error" | "warning";
  title: string;
  message: string;
  radicado?: string;
}

const INITIAL_STATE: PqrsfFormState = {
  tipoDocumento: "",
  numeroDocumento: "",
  nombres: "",
  apellidos: "",
  correoElectronico: "",
  confirmacionCorreo: "",
  telefonoPrincipal: "",
  telefonoAdicional: "",
  objeto: "",
  descripcion: "",
  autorizacionDatos: false,
  autorizacionComercial: false,
};

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-gray-50/80 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/12 disabled:opacity-60";

export default function PqrsfForm() {
  const [formData, setFormData] = useState<PqrsfFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [alertModal, setAlertModal] = useState<AlertModalState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!alertModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAlertModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [alertModal]);

  const handleCopyRadicado = async (radicado: string) => {
    try {
      await navigator.clipboard.writeText(radicado);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignorar si el navegador restringe el portapapeles
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox" && "checked" in e.target) {
      const checked = e.target.checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      formData.correoElectronico.trim().toLowerCase() !==
      formData.confirmacionCorreo.trim().toLowerCase()
    ) {
      setAlertModal({
        type: "warning",
        title: "El correo no coincide",
        message: "Verifica que el correo electrónico y su confirmación sean idénticos antes de radicar.",
      });
      return;
    }

    if (!formData.autorizacionDatos) {
      setAlertModal({
        type: "warning",
        title: "Autorización requerida",
        message:
          "Debes autorizar el tratamiento de tus datos personales para gestionar y responder tu solicitud.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const formularioOrigen =
        typeof window !== "undefined" ? window.location.pathname : "/pqr";
      const response = await fetch("/api/pqrsf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          autorizacionDatos: formData.autorizacionDatos,
          autorizacionComercial: formData.autorizacionComercial,
          formularioOrigen,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setAlertModal({
          type: "error",
          title: "No pudimos radicar la solicitud",
          message: data.error || "Verifica los campos del formulario e intenta nuevamente.",
        });
        return;
      }

      setCopied(false);
      setAlertModal({
        type: "success",
        title: "Solicitud radicada",
        message: `Gracias por comunicarte con ${SIS_LEGAL.nombreComercial}. Conserva tu número de radicado para hacer seguimiento.`,
        radicado: data.radicado,
      });

      setFormData(INITIAL_STATE);
    } catch {
      setAlertModal({
        type: "error",
        title: "Error de conexión",
        message:
          "No logramos conectar con el servidor en este momento. Intenta nuevamente en unos segundos.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isDisabled = !formData.autorizacionDatos || submitting;

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] space-y-6 font-sans"
      >
        <div className="space-y-2 border-b border-gray-100 pb-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-500" />
            Radicación oficial PQRSF
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tighter text-[#1d1d1f]">
            Formulario PQRSF
          </h2>
          <p className="text-sm text-[#86868b]">
            Completa los campos marcados con <span className="font-semibold text-gray-900">*</span>{" "}
            para recibir respuesta dentro de los términos legales (Ley 1755 de 2015).
          </p>
        </div>

        {/* Identificación */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="tipoDocumento"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Tipo de documento *
            </label>
            <select
              id="tipoDocumento"
              name="tipoDocumento"
              value={formData.tipoDocumento}
              onChange={handleChange}
              required
              disabled={submitting}
              className={inputClasses}
            >
              <option value="">Selecciona una opción</option>
              {TIPOS_DOCUMENTO.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="numeroDocumento"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Número de documento *
            </label>
            <input
              id="numeroDocumento"
              name="numeroDocumento"
              type="text"
              value={formData.numeroDocumento}
              onChange={handleChange}
              placeholder="Ej. 1088000000"
              required
              minLength={4}
              maxLength={40}
              disabled={submitting}
              className={inputClasses}
            />
          </div>
        </div>

        {/* Nombres y apellidos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="nombres"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Nombre(s) del peticionario *
            </label>
            <input
              id="nombres"
              name="nombres"
              type="text"
              value={formData.nombres}
              onChange={handleChange}
              placeholder="Nombre(s)"
              required
              minLength={2}
              maxLength={120}
              disabled={submitting}
              className={inputClasses}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="apellidos"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Apellido(s) del peticionario *
            </label>
            <input
              id="apellidos"
              name="apellidos"
              type="text"
              value={formData.apellidos}
              onChange={handleChange}
              placeholder="Apellido(s)"
              required
              minLength={2}
              maxLength={120}
              disabled={submitting}
              className={inputClasses}
            />
          </div>
        </div>

        {/* Correos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="correoElectronico"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Correo electrónico de notificación *
            </label>
            <input
              id="correoElectronico"
              name="correoElectronico"
              type="email"
              value={formData.correoElectronico}
              onChange={handleChange}
              placeholder="correo@empresa.com"
              required
              maxLength={190}
              disabled={submitting}
              className={inputClasses}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="confirmacionCorreo"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Confirmación de correo electrónico *
            </label>
            <input
              id="confirmacionCorreo"
              name="confirmacionCorreo"
              type="email"
              value={formData.confirmacionCorreo}
              onChange={handleChange}
              placeholder="Confirma tu correo"
              required
              maxLength={190}
              disabled={submitting}
              className={inputClasses}
            />
          </div>
        </div>

        {/* Teléfonos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="telefonoPrincipal"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Teléfono de contacto *
            </label>
            <input
              id="telefonoPrincipal"
              name="telefonoPrincipal"
              type="tel"
              value={formData.telefonoPrincipal}
              onChange={handleChange}
              placeholder="Ej. 300 000 0000"
              required
              minLength={7}
              maxLength={30}
              disabled={submitting}
              className={inputClasses}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="telefonoAdicional"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Teléfono adicional (opcional)
            </label>
            <input
              id="telefonoAdicional"
              name="telefonoAdicional"
              type="tel"
              value={formData.telefonoAdicional}
              onChange={handleChange}
              placeholder="Opcional"
              maxLength={30}
              disabled={submitting}
              className={inputClasses}
            />
          </div>
        </div>

        {/* Objeto de la solicitud */}
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-semibold uppercase tracking-wider text-gray-600">
            Objeto de la solicitud *
          </legend>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {OBJETOS.map((item) => {
              const selected = formData.objeto === item.value;
              return (
                <label
                  key={item.value}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold cursor-pointer transition-all ${
                    selected
                      ? "border-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-sm"
                      : "border-gray-200 bg-gray-50/80 text-gray-700 hover:border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="objeto"
                    value={item.value}
                    checked={selected}
                    onChange={handleChange}
                    required
                    disabled={submitting}
                    className="sr-only"
                  />
                  {selected && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-white" />}
                  <span>{item.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Descripción */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="descripcion"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Hechos en los que se fundamenta la solicitud *
            </label>
            <span className="text-xs text-gray-400">{formData.descripcion.length} / 2.000</span>
          </div>
          <textarea
            id="descripcion"
            name="descripcion"
            rows={5}
            minLength={10}
            maxLength={2000}
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Describe de manera clara y completa los hechos que motivan tu petición, queja, reclamo, sugerencia o felicitación."
            required
            disabled={submitting}
            className={inputClasses}
          />
        </div>

        {/* Autorizaciones de tratamiento de datos (separadas) */}
        <div className="rounded-2xl border border-gray-200 bg-[#F5F5F7]/70 divide-y divide-gray-200/80 overflow-hidden">
          <label className="flex items-start gap-3.5 p-5 cursor-pointer hover:bg-white/60 transition-colors">
            <input
              type="checkbox"
              name="autorizacionDatos"
              checked={formData.autorizacionDatos}
              onChange={handleChange}
              required
              disabled={submitting}
              className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 accent-blue-600 cursor-pointer"
            />
            <span className="space-y-1 text-xs sm:text-sm leading-relaxed text-gray-800">
              <span className="block">
                He leído la{" "}
                <Link
                  href="/politica-privacidad"
                  className="font-semibold text-blue-600 underline underline-offset-2 hover:text-blue-700 transition-colors"
                >
                  Política de Tratamiento de Datos Personales
                </Link>{" "}
                de <strong>SIS S.A.S.</strong> y autorizo el tratamiento de mis datos personales
                para gestionar, tramitar y responder mi solicitud. *
              </span>
              <span className="block text-xs text-gray-500">
                Cuando la autorización sea legalmente exigible.
              </span>
            </span>
          </label>

          <label className="flex items-start gap-3.5 p-5 cursor-pointer hover:bg-white/60 transition-colors">
            <input
              type="checkbox"
              name="autorizacionComercial"
              checked={formData.autorizacionComercial}
              onChange={handleChange}
              disabled={submitting}
              className="mt-1 h-4 w-4 shrink-0 rounded border-gray-300 accent-blue-600 cursor-pointer"
            />
            <span className="space-y-1 text-xs sm:text-sm leading-relaxed text-gray-800">
              <span className="block">
                Autorizo el envío de información comercial, novedades, ofertas y servicios de{" "}
                <strong>SIS S.A.S.</strong>
              </span>
              <span className="block text-xs text-gray-500">Autorización opcional.</span>
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold transition-all duration-300 ${
            isDisabled
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] cursor-pointer"
          }`}
        >
          <Send className="h-4 w-4" />
          {submitting ? "Radicando solicitud..." : "Enviar solicitud PQRSF"}
        </button>
      </form>

      {/* Alerta modal personalizada estilo SIS / Apple */}
      <AnimatePresence>
        {alertModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setAlertModal(null)}
            className="fixed inset-0 z-[160] flex items-center justify-center bg-black/55 backdrop-blur-xl p-4"
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-label={alertModal.title}
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-[#0A0A0B] p-7 sm:p-8 text-white shadow-[0_32px_90px_rgba(0,0,0,0.45)] font-sans"
            >
              {/* Resplandor ambiental */}
              <div
                className={`pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-36 w-64 rounded-full blur-3xl ${
                  alertModal.type === "success"
                    ? "bg-blue-500/25"
                    : alertModal.type === "warning"
                      ? "bg-amber-500/20"
                      : "bg-rose-500/20"
                }`}
              />

              <button
                type="button"
                onClick={() => setAlertModal(null)}
                aria-label="Cerrar alerta"
                className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-gray-400 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Ícono animado */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.05 }}
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border mb-5 ${
                    alertModal.type === "success"
                      ? "border-cyan-400/30 bg-gradient-to-br from-blue-600/25 to-cyan-500/20 text-cyan-300"
                      : alertModal.type === "warning"
                        ? "border-amber-400/30 bg-amber-500/15 text-amber-300"
                        : "border-rose-400/30 bg-rose-500/15 text-rose-300"
                  }`}
                >
                  {alertModal.type === "success" ? (
                    <CheckCircle2 className="h-7 w-7" />
                  ) : (
                    <AlertCircle className="h-7 w-7" />
                  )}
                </motion.div>

                <h3 className="text-2xl font-black tracking-tighter text-white">
                  {alertModal.title}
                </h3>
                <p className="mt-2.5 text-sm text-gray-300 leading-relaxed">
                  {alertModal.message}
                </p>

                {/* Bloque de radicado con copia en 1 clic */}
                {alertModal.radicado && (
                  <div className="mt-5 w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-2">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                      Número de radicado
                    </span>
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-black/40 border border-white/10 px-4 py-2.5">
                      <span className="font-mono text-base sm:text-lg font-bold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                        {alertModal.radicado}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyRadicado(alertModal.radicado!)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copiar
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Plazo legal de respuesta: 15 días hábiles (10 días para documentos e
                      información).
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setAlertModal(null)}
                  className={`mt-6 w-full rounded-full py-3 px-6 text-sm font-bold transition-all cursor-pointer ${
                    alertModal.type === "success"
                      ? "bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white shadow-[0_10px_28px_rgba(37,99,235,0.35)]"
                      : "bg-white hover:bg-gray-100 text-[#0A0A0B]"
                  }`}
                >
                  {alertModal.type === "success" ? "Entendido" : "Revisar formulario"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
