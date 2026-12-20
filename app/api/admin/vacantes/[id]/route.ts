import type { ModalidadPostulacion } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { authorizeAdmin, confirmedWhere, json, sameOrigin, validId } from "@/lib/postulaciones-admin";

export const runtime = "nodejs";

const VALID_MODALIDADES = new Set<ModalidadPostulacion>(["PRESENCIAL", "VIRTUAL", "MIXTA"]);

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!sameOrigin(request)) {
      return json({ error: "Origen no permitido." }, 403);
    }
    const denied = await authorizeAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    if (!validId(id)) {
      return json({ error: "Identificador inválido." }, 400);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return json({ error: "Solicitud inválida." }, 400);
    }

    const data: Record<string, unknown> = {};

    if (typeof body.activa === "boolean") {
      data.activa = body.activa;
    }
    if (body.titulo !== undefined) {
      const titulo = clean(body.titulo, 140);
      if (titulo.length < 3) return json({ error: "Título inválido." }, 400);
      data.titulo = titulo;
    }
    if (body.area !== undefined) {
      const area = clean(body.area, 100);
      if (area.length < 2) return json({ error: "Área inválida." }, 400);
      data.area = area;
    }
    if (body.ciudad !== undefined) {
      const ciudad = clean(body.ciudad, 100);
      if (ciudad.length < 2) return json({ error: "Ciudad inválida." }, 400);
      data.ciudad = ciudad;
    }
    if (body.modalidad !== undefined) {
      const modalidad = clean(body.modalidad, 20).toUpperCase() as ModalidadPostulacion;
      if (!VALID_MODALIDADES.has(modalidad)) return json({ error: "Modalidad inválida." }, 400);
      data.modalidad = modalidad;
    }
    if (body.tipoContrato !== undefined) {
      data.tipoContrato = clean(body.tipoContrato, 80) || "Término fijo";
    }
    if (body.salario !== undefined) {
      data.salario = clean(body.salario, 80) || null;
    }
    if (body.descripcion !== undefined) {
      const descripcion = clean(body.descripcion, 4000);
      if (descripcion.length < 15) return json({ error: "Descripción demasiado corta." }, 400);
      data.descripcion = descripcion;
    }
    if (body.requisitos !== undefined) {
      const requisitos = clean(body.requisitos, 4000);
      if (requisitos.length < 5) return json({ error: "Requisitos inválidos." }, 400);
      data.requisitos = requisitos;
    }

    if (Object.keys(data).length === 0) {
      return json({ error: "No hay campos para actualizar." }, 400);
    }

    const updated = await prisma.vacante.update({
      where: { id },
      data,
      include: {
        _count: {
          select: {
            postulaciones: {
              where: confirmedWhere,
            },
          },
        },
      },
    });

    return json({ ok: true, item: updated });
  } catch {
    return json({ error: "No pudimos actualizar la vacante." }, 500);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!sameOrigin(request)) {
      return json({ error: "Origen no permitido." }, 403);
    }
    const denied = await authorizeAdmin();
    if (denied) return denied;

    const { id } = await context.params;
    if (!validId(id)) {
      return json({ error: "Identificador inválido." }, 400);
    }

    await prisma.vacante.delete({ where: { id } });
    return json({ ok: true });
  } catch {
    return json({ error: "No pudimos eliminar la vacante." }, 500);
  }
}
