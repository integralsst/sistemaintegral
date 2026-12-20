import type { ModalidadPostulacion } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { authorizeAdmin, confirmedWhere, json, sameOrigin } from "@/lib/postulaciones-admin";

export const runtime = "nodejs";

const VALID_MODALIDADES = new Set<ModalidadPostulacion>(["PRESENCIAL", "VIRTUAL", "MIXTA"]);

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function GET() {
  try {
    const denied = await authorizeAdmin();
    if (denied) return denied;

    const items = await prisma.vacante.findMany({
      orderBy: [{ activa: "desc" }, { creadoEn: "desc" }],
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

    const stats = {
      total: items.length,
      activas: items.filter((v) => v.activa).length,
      pausadas: items.filter((v) => !v.activa).length,
      postulaciones: items.reduce((acc, v) => acc + v._count.postulaciones, 0),
    };

    return json({ items, stats });
  } catch {
    return json({ error: "No pudimos consultar las vacantes." }, 500);
  }
}

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) {
      return json({ error: "Origen no permitido." }, 403);
    }
    const denied = await authorizeAdmin();
    if (denied) return denied;

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return json({ error: "Solicitud inválida." }, 400);
    }

    const titulo = clean(body.titulo, 140);
    const area = clean(body.area, 100);
    const ciudad = clean(body.ciudad, 100);
    const modalidad = clean(body.modalidad, 20).toUpperCase() as ModalidadPostulacion;
    const tipoContrato = clean(body.tipoContrato, 80) || "Término fijo";
    const salario = clean(body.salario, 80);
    const descripcion = clean(body.descripcion, 4000);
    const requisitos = clean(body.requisitos, 4000);
    const activa = body.activa === undefined ? true : Boolean(body.activa);

    if (titulo.length < 3) {
      return json({ error: "Ingresa un título para el cargo (mínimo 3 caracteres)." }, 400);
    }
    if (area.length < 2) {
      return json({ error: "Ingresa el área de la vacante." }, 400);
    }
    if (ciudad.length < 2) {
      return json({ error: "Ingresa la ciudad o ubicación." }, 400);
    }
    if (!VALID_MODALIDADES.has(modalidad)) {
      return json({ error: "Selecciona una modalidad válida." }, 400);
    }
    if (descripcion.length < 15) {
      return json({ error: "Ingresa una descripción más detallada del cargo." }, 400);
    }
    if (requisitos.length < 5) {
      return json({ error: "Ingresa al menos un requisito del cargo." }, 400);
    }

    const created = await prisma.vacante.create({
      data: {
        titulo,
        area,
        ciudad,
        modalidad,
        tipoContrato,
        salario: salario || null,
        descripcion,
        requisitos,
        activa,
      },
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

    return json({ ok: true, item: created }, 201);
  } catch {
    return json({ error: "No pudimos crear la vacante." }, 500);
  }
}
