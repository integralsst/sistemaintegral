import type { EstadoPqrsf } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { authorizeAdmin, json, sameOrigin, validId } from "@/lib/pqrsf-admin";

export const runtime = "nodejs";

const VALID_ESTADOS = new Set<EstadoPqrsf>(["PENDIENTE", "EN_PROCESO", "RESUELTA", "RECHAZADA"]);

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
    const estado = typeof body?.estado === "string" ? (body.estado as EstadoPqrsf) : null;
    if (!estado || !VALID_ESTADOS.has(estado)) {
      return json({ error: "Estado inválido." }, 400);
    }

    const updated = await prisma.pqrsf.update({
      where: { id },
      data: { estado },
      select: { id: true, estado: true, actualizadoEn: true },
    });

    return json({ ok: true, item: updated });
  } catch {
    return json({ error: "No pudimos actualizar el estado de la solicitud." }, 500);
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

    await prisma.pqrsf.delete({ where: { id } });
    return json({ ok: true });
  } catch {
    return json({ error: "No pudimos eliminar el registro PQRSF." }, 500);
  }
}
