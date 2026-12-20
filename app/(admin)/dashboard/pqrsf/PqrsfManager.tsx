"use client";

import React, { useCallback, useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  Eye,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
  FileText,
  Calendar,
  Hash,
} from "lucide-react";
import type { EstadoPqrsf, ObjetoPqrsf, TipoDocumentoPqrsf } from "@prisma/client";
import { ESTADO_LABELS, ESTADOS_PQRSF, OBJETO_LABELS, OBJETOS_PQRSF } from "@/lib/pqrsf";

interface PqrsfRecord {
  id: string;
  radicado: string;
  tipoDocumento: TipoDocumentoPqrsf;
  numeroDocumento: string;
  nombres: string;
  apellidos: string;
  correoElectronico: string;
  telefonoPrincipal: string;
  telefonoAdicional: string | null;
  objeto: ObjetoPqrsf;
  descripcion: string;
  autorizacionDatos: boolean;
  autorizacionComercial: boolean;
  autorizacionFecha: string;
  formularioOrigen: string;
  politicaVersion: string;
  estado: EstadoPqrsf;
  creadoEn: string;
  actualizadoEn: string;
}

interface Stats {
  total: number;
  PENDIENTE: number;
  EN_PROCESO: number;
  RESUELTA: number;
  RECHAZADA: number;
}

const OBJETO_BADGE: Record<ObjetoPqrsf, string> = {
  PETICION: "bg-blue-50 text-blue-700 border-blue-200",
  QUEJA: "bg-rose-50 text-rose-700 border-rose-200",
  RECLAMO: "bg-amber-50 text-amber-700 border-amber-200",
  SUGERENCIA: "bg-violet-50 text-violet-700 border-violet-200",
  FELICITACION: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const ESTADO_BADGE: Record<EstadoPqrsf, string> = {
  PENDIENTE: "bg-amber-50 text-amber-700 border-amber-200",
  EN_PROCESO: "bg-blue-50 text-blue-700 border-blue-200",
  RESUELTA: "bg-emerald-50 text-emerald-700 border-emerald-200",
  RECHAZADA: "bg-gray-100 text-gray-600 border-gray-200",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export default function PqrsfManager() {
  const [items, setItems] = useState<PqrsfRecord[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    PENDIENTE: 0,
    EN_PROCESO: 0,
    RESUELTA: 0,
    RECHAZADA: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [estadoFilter, setEstadoFilter] = useState("");
  const [objetoFilter, setObjetoFilter] = useState("");
  const [selected, setSelected] = useState<PqrsfRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (estadoFilter) params.set("estado", estadoFilter);
      if (objetoFilter) params.set("objeto", objetoFilter);

      const res = await fetch(`/api/admin/pqrsf?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudieron cargar las solicitudes.");
        return;
      }
      setItems(data.items ?? []);
      if (data.stats) setStats(data.stats);
    } catch {
      setError("Error de conexión al consultar las solicitudes PQRSF.");
    } finally {
      setLoading(false);
    }
  }, [q, estadoFilter, objetoFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleStatusChange = async (id: string, nuevoEstado: EstadoPqrsf) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/pqrsf/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: nuevoEstado }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        await Swal.fire("Error", data.error || "No se pudo actualizar el estado.", "error");
        return;
      }
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, estado: nuevoEstado } : item))
      );
      if (selected?.id === id) {
        setSelected((prev) => (prev ? { ...prev, estado: nuevoEstado } : null));
      }
      fetchItems();
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (record: PqrsfRecord) => {
    const confirm = await Swal.fire({
      title: "¿Eliminar solicitud?",
      text: `Se eliminará el radicado ${record.radicado} de ${record.nombres} ${record.apellidos}. Esta acción no se puede deshacer.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/pqrsf/${record.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        await Swal.fire("Error", "No se pudo eliminar el registro.", "error");
        return;
      }
      if (selected?.id === record.id) setSelected(null);
      await Swal.fire({
        title: "Eliminado",
        text: "El registro PQRSF fue eliminado.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      fetchItems();
    } catch {
      await Swal.fire("Error", "Ocurrió un error al eliminar.", "error");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950">
            Gestión de PQRSF
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Bandeja de entrada de Peticiones, Quejas, Reclamos, Sugerencias y Felicitaciones.
          </p>
        </div>
        <button
          onClick={fetchItems}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Actualizar
        </button>
      </div>

      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total radicados", value: stats.total, color: "text-gray-950" },
          { label: "Pendientes", value: stats.PENDIENTE, color: "text-amber-600" },
          { label: "En proceso", value: stats.EN_PROCESO, color: "text-blue-600" },
          { label: "Resueltas", value: stats.RESUELTA, color: "text-emerald-600" },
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

      {/* Barra de filtros */}
      <div className="rounded-2xl border border-white/80 bg-white/80 backdrop-blur-xl p-4 shadow-sm flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por radicado, nombre, documento o correo..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={objetoFilter}
          onChange={(e) => setObjetoFilter(e.target.value)}
          className="rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-gray-700 focus:border-blue-500 focus:bg-white focus:outline-none"
        >
          <option value="">Todos los tipos</option>
          {OBJETOS_PQRSF.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <select
          value={estadoFilter}
          onChange={(e) => setEstadoFilter(e.target.value)}
          className="rounded-xl border border-gray-200 bg-gray-50/70 px-3.5 py-2.5 text-sm text-gray-700 focus:border-blue-500 focus:bg-white focus:outline-none"
        >
          <option value="">Todos los estados</option>
          {ESTADOS_PQRSF.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Tabla */}
      <div className="rounded-3xl border border-white/80 bg-white/90 backdrop-blur-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm text-gray-500">Cargando solicitudes PQRSF...</div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center text-sm text-gray-500">
            No hay solicitudes PQRSF que coincidan con los filtros actuales.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/60 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  <th className="px-5 py-3.5">Radicado / Solicitante</th>
                  <th className="px-5 py-3.5">Contacto</th>
                  <th className="px-5 py-3.5">Tipo</th>
                  <th className="px-5 py-3.5">Estado</th>
                  <th className="px-5 py-3.5">Fecha</th>
                  <th className="px-5 py-3.5 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {items.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs font-bold text-[#080a9c]">{record.radicado}</p>
                      <p className="font-semibold text-gray-900">
                        {record.nombres} {record.apellidos}
                      </p>
                      <p className="text-xs text-gray-400">
                        {record.tipoDocumento} {record.numeroDocumento}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-600 space-y-1">
                      <p className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-gray-400" />
                        {record.correoElectronico}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-gray-400" />
                        {record.telefonoPrincipal}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${OBJETO_BADGE[record.objeto]}`}
                      >
                        {OBJETO_LABELS[record.objeto]}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={record.estado}
                        disabled={updatingId === record.id}
                        onChange={(e) =>
                          handleStatusChange(record.id, e.target.value as EstadoPqrsf)
                        }
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold focus:outline-none ${ESTADO_BADGE[record.estado]}`}
                      >
                        {ESTADOS_PQRSF.map((est) => (
                          <option key={est.value} value={est.value}>
                            {est.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-500 whitespace-nowrap">
                      {formatDate(record.creadoEn)}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => setSelected(record)}
                          title="Ver detalle"
                          className="p-2 rounded-xl text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(record)}
                          title="Eliminar"
                          className="p-2 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Drawer de detalle */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div>
                <p className="font-mono text-xs font-bold text-[#080a9c]">{selected.radicado}</p>
                <h2 className="text-lg font-bold text-gray-950">Detalle de solicitud PQRSF</h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${OBJETO_BADGE[selected.objeto]}`}
                >
                  {OBJETO_LABELS[selected.objeto]}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${ESTADO_BADGE[selected.estado]}`}
                >
                  {ESTADO_LABELS[selected.estado]}
                </span>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Solicitante
                  </p>
                  <p className="font-semibold text-gray-950 text-base">
                    {selected.nombres} {selected.apellidos}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700">
                  <p className="flex items-center gap-2">
                    <Hash className="h-3.5 w-3.5 text-gray-400" />
                    {selected.tipoDocumento} {selected.numeroDocumento}
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-gray-400" />
                    {formatDate(selected.creadoEn)}
                  </p>
                  <p className="flex items-center gap-2 sm:col-span-2">
                    <Mail className="h-3.5 w-3.5 text-gray-400" />
                    <a
                      href={`mailto:${selected.correoElectronico}`}
                      className="text-blue-600 hover:underline"
                    >
                      {selected.correoElectronico}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-gray-400" />
                    {selected.telefonoPrincipal}
                  </p>
                  {selected.telefonoAdicional && (
                    <p className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-gray-400" />
                      Alt: {selected.telefonoAdicional}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <FileText className="h-3.5 w-3.5" />
                  Descripción de los hechos
                </p>
                <div className="rounded-2xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
                  {selected.descripcion}
                </div>
              </div>

              {/* Evidencia de autorizaciones */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 space-y-2 text-xs text-gray-600">
                <p className="font-semibold uppercase tracking-wider text-gray-400">
                  Evidencia de autorizaciones
                </p>
                <p>
                  <strong className="text-gray-800">Tratamiento PQRSF:</strong>{" "}
                  {selected.autorizacionDatos ? "Autorizado" : "No autorizado"}
                </p>
                <p>
                  <strong className="text-gray-800">Comunicaciones comerciales:</strong>{" "}
                  {selected.autorizacionComercial ? "Autorizado" : "No autorizado"}
                </p>
                <p>
                  <strong className="text-gray-800">Política informada:</strong>{" "}
                  {selected.politicaVersion}
                </p>
                <p>
                  <strong className="text-gray-800">Formulario origen:</strong>{" "}
                  {selected.formularioOrigen}
                </p>
                <p>
                  <strong className="text-gray-800">Fecha de autorización:</strong>{" "}
                  {formatDate(selected.autorizacionFecha)}
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Cambiar estado
                </label>
                <select
                  value={selected.estado}
                  disabled={updatingId === selected.id}
                  onChange={(e) =>
                    handleStatusChange(selected.id, e.target.value as EstadoPqrsf)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                >
                  {ESTADOS_PQRSF.map((est) => (
                    <option key={est.value} value={est.value}>
                      {est.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
