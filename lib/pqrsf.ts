import crypto from "crypto";
import type { EstadoPqrsf, ObjetoPqrsf, TipoDocumentoPqrsf } from "@prisma/client";

export const TIPOS_DOCUMENTO: { value: TipoDocumentoPqrsf; label: string }[] = [
  { value: "CC", label: "C.C." },
  { value: "CE", label: "C.E." },
  { value: "PEP", label: "P.E.P." },
  { value: "TI", label: "T.I." },
  { value: "NIT", label: "NIT" },
];

export const OBJETOS_PQRSF: { value: ObjetoPqrsf; label: string }[] = [
  { value: "PETICION", label: "Petición" },
  { value: "QUEJA", label: "Queja" },
  { value: "RECLAMO", label: "Reclamo" },
  { value: "SUGERENCIA", label: "Sugerencia" },
  { value: "FELICITACION", label: "Felicitación" },
];

export const ESTADOS_PQRSF: { value: EstadoPqrsf; label: string }[] = [
  { value: "PENDIENTE", label: "Pendiente" },
  { value: "EN_PROCESO", label: "En proceso" },
  { value: "RESUELTA", label: "Resuelta" },
  { value: "RECHAZADA", label: "Rechazada" },
];

export const OBJETO_LABELS: Record<ObjetoPqrsf, string> = {
  PETICION: "Petición",
  QUEJA: "Queja",
  RECLAMO: "Reclamo",
  SUGERENCIA: "Sugerencia",
  FELICITACION: "Felicitación",
};

export const ESTADO_LABELS: Record<EstadoPqrsf, string> = {
  PENDIENTE: "Pendiente",
  EN_PROCESO: "En proceso",
  RESUELTA: "Resuelta",
  RECHAZADA: "Rechazada",
};

export function generateRadicado(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `PQRSF-${year}-${suffix}`;
}

export function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  const salt = process.env.AUTH_SECRET ?? "sis-pqrsf-salt";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}
