"use client";

import React, { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { CheckCircle2, Send, ShieldCheck } from "lucide-react";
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
  "w-full rounded-xl border border-gray-200 bg-gray-50/80 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-all focus:border-[#080a9c] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2ab7f6]/15 disabled:opacity-60";

export default function PqrsfForm() {
  const [formData, setFormData] = useState<PqrsfFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);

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
      await Swal.fire({
        title: "Correo no coincide",
        text: "Verifica que el correo electrónico y su confirmación sean idénticos.",
        icon: "error",
        confirmButtonColor: "#080a9c",
      });
      return;
    }

    if (!formData.autorizacionDatos) {
      await Swal.fire({
        title: "Autorización requerida",
        text: "Debes autorizar el tratamiento de datos personales para radicar tu solicitud.",
        icon: "warning",
        confirmButtonColor: "#080a9c",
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
        await Swal.fire({
          title: "No se pudo radicar",
          text: data.error || "Verifica los campos e intenta nuevamente.",
          icon: "error",
          confirmButtonColor: "#080a9c",
        });
        return;
      }

      await Swal.fire({
        title: "Solicitud radicada",
        html: `Gracias por comunicarte con <strong>${SIS_LEGAL.nombreComercial}</strong>.<br/><br/>Tu número de radicado es:<br/><strong style="font-size:1.15rem;color:#080a9c;">${data.radicado}</strong><br/><span style="font-size:0.85rem;color:#6b7280;">Guárdalo para hacer seguimiento a tu solicitud.</span>`,
        icon: "success",
        confirmButtonColor: "#080a9c",
      });

      setFormData(INITIAL_STATE);
    } catch {
      await Swal.fire({
        title: "Error de conexión",
        text: "No se pudo enviar la solicitud. Intenta nuevamente en unos minutos.",
        icon: "error",
        confirmButtonColor: "#080a9c",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isDisabled = !formData.autorizacionDatos || submitting;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] space-y-6"
    >
      <div className="space-y-2 border-b border-gray-100 pb-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#080a9c]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2ab7f6]" />
          Radicación oficial PQRSF
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950">
          Formulario PQRSF
        </h2>
        <p className="text-sm text-gray-500">
          Completa los campos marcados con <span className="font-semibold text-gray-900">*</span> para
          recibir respuesta dentro de los términos legales (Ley 1755 de 2015).
        </p>
      </div>

      {/* Identificación */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="tipoDocumento" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="numeroDocumento" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="nombres" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="apellidos" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="correoElectronico" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="confirmacionCorreo" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="telefonoPrincipal" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
          <label htmlFor="telefonoAdicional" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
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
                    ? "border-[#080a9c] bg-[#080a9c] text-white shadow-sm"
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
                {selected && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2ab7f6]" />}
                <span>{item.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Descripción */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="descripcion" className="block text-xs font-semibold uppercase tracking-wider text-gray-600">
            Hechos en los que se fundamenta la solicitud *
          </label>
          <span className="text-xs text-gray-400">
            {formData.descripcion.length} / 2.000
          </span>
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
            : "bg-[#0A0A0B] text-white hover:bg-[#080a9c] shadow-lg shadow-black/10 hover:shadow-[#080a9c]/25 cursor-pointer"
        }`}
      >
        <Send className="h-4 w-4" />
        {submitting ? "Radicando solicitud..." : "Enviar solicitud PQRSF"}
      </button>
    </form>
  );
}
