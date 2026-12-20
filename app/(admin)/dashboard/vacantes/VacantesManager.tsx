"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Clock,
  ExternalLink,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  Users,
  X,
} from "lucide-react";
import type { ModalidadPostulacion } from "@prisma/client";

interface VacanteItem {
  id: string;
  titulo: string;
  area: string;
  ciudad: string;
  modalidad: ModalidadPostulacion;
  tipoContrato: string;
  salario: string | null;
  descripcion: string;
  requisitos: string;
  activa: boolean;
  creadoEn: string;
  _count: {
    postulaciones: number;
  };
}

interface Stats {
  total: number;
  activas: number;
  pausadas: number;
  postulaciones: number;
}

const MODALIDAD_LABELS: Record<ModalidadPostulacion, string> = {
  PRESENCIAL: "Presencial",
  VIRTUAL: "Remoto / Virtual",
  MIXTA: "Híbrido",
};

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none";

interface FormState {
  titulo: string;
  area: string;
  ciudad: string;
  modalidad: ModalidadPostulacion;
  tipoContrato: string;
  salario: string;
  descripcion: string;
  requisitos: string;
  activa: boolean;
}

const EMPTY_FORM: FormState = {
  titulo: "",
  area: "SG-SST",
  ciudad: "Pereira",
  modalidad: "PRESENCIAL",
  tipoContrato: "Término fijo",
  salario: "",
  descripcion: "",
  requisitos: "",
  activa: true,
};

export default function VacantesManager() {
  const [items, setItems] = useState<VacanteItem[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    activas: 0,
    pausadas: 0,
    postulaciones: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const [refreshTick, setRefreshTick] = useState(0);

  const fetchVacantes = useCallback(() => {
    setRefreshTick((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/admin/vacantes", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await res.json();
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setError(data.error || "No pudimos cargar las vacantes.");
          return;
        }
        setError(null);
        setItems(data.items ?? []);
        if (data.stats) setStats(data.stats);
      } catch {
        if (!controller.signal.aborted) {
          setError("Error de conexión al consultar las vacantes.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [refreshTick]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (v: VacanteItem) => {
    setEditingId(v.id);
    setForm({
      titulo: v.titulo,
      area: v.area,
      ciudad: v.ciudad,
      modalidad: v.modalidad,
      tipoContrato: v.tipoContrato,
      salario: v.salario ?? "",
      descripcion: v.descripcion,
      requisitos: v.requisitos,
      activa: v.activa,
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const url = editingId ? `/api/admin/vacantes/${editingId}` : "/api/admin/vacantes";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "No pudimos guardar la vacante.");
        return;
      }
      setModalOpen(false);
      fetchVacantes();
    } catch {
      setFormError("Error de conexión al guardar.");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (v: VacanteItem) => {
    setBusyId(v.id);
    try {
      const res = await fetch(`/api/admin/vacantes/${v.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activa: !v.activa }),
      });
      if (res.ok) {
        fetchVacantes();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (v: VacanteItem) => {
    if (
      !window.confirm(
        `¿Eliminar la vacante "${v.titulo}"? Las postulaciones ya recibidas se conservarán en el historial.`
      )
    ) {
      return;
    }
    setBusyId(v.id);
    try {
      const res = await fetch(`/api/admin/vacantes/${v.id}`, { method: "DELETE" });
      if (res.ok) {
        fetchVacantes();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950">
            Gestión de Vacantes
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Crea y administra los cargos visibles en{" "}
            <Link
              href="/trabaja-con-nosotros"
              target="_blank"
              className="text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              /trabaja-con-nosotros
              <ExternalLink className="h-3 w-3" />
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchVacantes}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 rounded-full bg-black hover:bg-blue-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nueva Vacante
          </button>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total vacantes", value: stats.total, color: "text-gray-950" },
          { label: "Publicadas", value: stats.activas, color: "text-emerald-600" },
          { label: "Pausadas", value: stats.pausadas, color: "text-amber-600" },
          { label: "Postulaciones en cargos", value: stats.postulaciones, color: "text-blue-600" },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-white/80 bg-white/80 backdrop-blur-xl p-5 shadow-sm"
          >
            <p className="text-xs font-medium text-gray-500">{card.label}</p>
            <p className={`text-2xl sm:text-3xl font-bold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Listado */}
      {loading ? (
        <div className="rounded-3xl bg-white/80 p-12 text-center text-sm text-gray-500">
          Cargando vacantes...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-white/80 bg-white/90 p-12 text-center space-y-3 shadow-sm">
          <Briefcase className="h-8 w-8 text-gray-400 mx-auto" />
          <p className="text-base font-semibold text-gray-900">Aún no hay vacantes creadas</p>
          <p className="text-sm text-gray-500">
            Crea el primer cargo para publicarlo automáticamente en la página de Trabaja con
            nosotros.
          </p>
          <button
            type="button"
            onClick={openNew}
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-2.5 text-xs font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Crear primera vacante
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((v) => (
            <div
              key={v.id}
              className="rounded-3xl border border-white/80 bg-white/90 backdrop-blur-xl p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      v.activa
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {v.activa ? "Publicada" : "Pausada"}
                  </span>
                  <span className="text-xs font-semibold text-blue-600">{v.area}</span>
                  <span className="text-xs text-gray-400">·</span>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {v.ciudad}
                  </span>
                  <span className="text-xs text-gray-400">·</span>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3.5 w-3.5" />
                    {MODALIDAD_LABELS[v.modalidad]}
                  </span>
                  <span className="text-xs text-gray-400">·</span>
                  <span className="text-xs text-gray-500">{v.tipoContrato}</span>
                </div>

                <h2 className="text-lg font-bold text-gray-950">{v.titulo}</h2>
                <p className="text-xs sm:text-sm text-gray-500 line-clamp-2">{v.descripcion}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/dashboard/postulaciones?vacanteId=${v.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <Users className="h-3.5 w-3.5" />
                  Postulantes ({v._count.postulaciones})
                </Link>

                <button
                  type="button"
                  disabled={busyId === v.id}
                  onClick={() => toggleActive(v)}
                  className="rounded-full border border-gray-200 bg-white hover:bg-gray-50 px-3.5 py-2 text-xs font-semibold text-gray-700 transition-colors cursor-pointer disabled:opacity-40"
                >
                  {v.activa ? "Pausar" : "Publicar"}
                </button>

                <button
                  type="button"
                  onClick={() => openEdit(v)}
                  title="Editar"
                  className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  disabled={busyId === v.id}
                  onClick={() => handleDelete(v)}
                  title="Eliminar"
                  className="p-2 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-40"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Crear / Editar Vacante */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden my-auto max-h-[92dvh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-950">
                {editingId ? "Editar vacante" : "Nueva vacante"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Título del cargo *
                </label>
                <input
                  required
                  minLength={3}
                  maxLength={140}
                  value={form.titulo}
                  onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                  placeholder="Ej. Profesional en Seguridad y Salud en el Trabajo"
                  className={inputClasses}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Área *
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    placeholder="Ej. SG-SST, Ingeniería, Salud, Emergencias"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Ciudad / Ubicación *
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.ciudad}
                    onChange={(e) => setForm({ ...form, ciudad: e.target.value })}
                    placeholder="Ej. Pereira, Manizales, Remoto"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Modalidad *
                  </label>
                  <select
                    value={form.modalidad}
                    onChange={(e) =>
                      setForm({ ...form, modalidad: e.target.value as ModalidadPostulacion })
                    }
                    className={inputClasses}
                  >
                    <option value="PRESENCIAL">Presencial</option>
                    <option value="MIXTA">Híbrido</option>
                    <option value="VIRTUAL">Remoto / Virtual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Tipo de contrato *
                  </label>
                  <input
                    required
                    maxLength={80}
                    value={form.tipoContrato}
                    onChange={(e) => setForm({ ...form, tipoContrato: e.target.value })}
                    placeholder="Ej. Término indefinido"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Salario (opcional)
                  </label>
                  <input
                    maxLength={80}
                    value={form.salario}
                    onChange={(e) => setForm({ ...form, salario: e.target.value })}
                    placeholder="Ej. A convenir"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Descripción del cargo *
                </label>
                <textarea
                  required
                  minLength={15}
                  maxLength={4000}
                  rows={3}
                  value={form.descripcion}
                  onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                  placeholder="Describe las responsabilidades principales y el propósito del rol."
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Requisitos (uno por línea) *
                </label>
                <textarea
                  required
                  minLength={5}
                  maxLength={4000}
                  rows={4}
                  value={form.requisitos}
                  onChange={(e) => setForm({ ...form, requisitos: e.target.value })}
                  placeholder={"Profesional en SST con licencia vigente\nExperiencia mínima de 2 años en SG-SST\nDisponibilidad para trabajo en campo"}
                  className={inputClasses}
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.activa}
                  onChange={(e) => setForm({ ...form, activa: e.target.checked })}
                  className="h-4 w-4 accent-blue-600"
                />
                Publicar inmediatamente en /trabaja-con-nosotros
              </label>

              {formError && (
                <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">{formError}</p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-gray-200 px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-black hover:bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {saving ? "Guardando..." : editingId ? "Guardar cambios" : "Crear vacante"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
