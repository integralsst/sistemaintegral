import type { EstadoPqrsf, ObjetoPqrsf, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { authorizeAdmin, json } from "@/lib/pqrsf-admin";

export const runtime = "nodejs";

const VALID_ESTADOS = new Set<EstadoPqrsf>(["PENDIENTE", "EN_PROCESO", "RESUELTA", "RECHAZADA"]);
const VALID_OBJETOS = new Set<ObjetoPqrsf>([
  "PETICION",
  "QUEJA",
  "RECLAMO",
  "SUGERENCIA",
  "FELICITACION",
]);

export async function GET(request: Request) {
  try {
    const denied = await authorizeAdmin();
    if (denied) return denied;

    const params = new URL(request.url).searchParams;
    const q = (params.get("q") ?? "").trim();
    const estado = (params.get("estado") ?? "").trim() as EstadoPqrsf | "";
    const objeto = (params.get("objeto") ?? "").trim() as ObjetoPqrsf | "";
    const pageRaw = params.get("page") ?? "1";
    const sizeRaw = params.get("pageSize") ?? "20";

    if (
      q.length > 120 ||
      (estado && !VALID_ESTADOS.has(estado)) ||
      (objeto && !VALID_OBJETOS.has(objeto)) ||
      !/^[1-9]\d{0,4}$/.test(pageRaw) ||
      !/^(10|20|50)$/.test(sizeRaw)
    ) {
      return json({ error: "Filtros o paginación inválidos." }, 400);
    }

    const page = Number(pageRaw);
    const pageSize = Number(sizeRaw);

    const where: Prisma.PqrsfWhereInput = {
      ...(estado ? { estado } : {}),
      ...(objeto ? { objeto } : {}),
      ...(q
        ? {
            OR: [
              { radicado: { contains: q } },
              { nombres: { contains: q } },
              { apellidos: { contains: q } },
              { numeroDocumento: { contains: q } },
              { correoElectronico: { contains: q } },
            ],
          }
        : {}),
    };

    const [total, items, pendiente, enProceso, resuelta, rechazada] = await prisma.$transaction([
      prisma.pqrsf.count({ where }),
      prisma.pqrsf.findMany({
        where,
        orderBy: [{ creadoEn: "desc" }, { id: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          radicado: true,
          tipoDocumento: true,
          numeroDocumento: true,
          nombres: true,
          apellidos: true,
          correoElectronico: true,
          telefonoPrincipal: true,
          telefonoAdicional: true,
          objeto: true,
          descripcion: true,
          autorizacionDatos: true,
          autorizacionComercial: true,
          autorizacionFecha: true,
          formularioOrigen: true,
          politicaVersion: true,
          estado: true,
          creadoEn: true,
          actualizadoEn: true,
        },
      }),
      prisma.pqrsf.count({ where: { estado: "PENDIENTE" } }),
      prisma.pqrsf.count({ where: { estado: "EN_PROCESO" } }),
      prisma.pqrsf.count({ where: { estado: "RESUELTA" } }),
      prisma.pqrsf.count({ where: { estado: "RECHAZADA" } }),
    ]);

    return json({
      items,
      total,
      page,
      pageSize,
      stats: {
        total: pendiente + enProceso + resuelta + rechazada,
        PENDIENTE: pendiente,
        EN_PROCESO: enProceso,
        RESUELTA: resuelta,
        RECHAZADA: rechazada,
      },
    });
  } catch {
    return json({ error: "No pudimos consultar las solicitudes PQRSF." }, 500);
  }
}
