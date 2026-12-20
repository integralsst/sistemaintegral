import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await prisma.vacante.findMany({
      where: { activa: true },
      orderBy: [{ creadoEn: "desc" }, { id: "desc" }],
      select: {
        id: true,
        titulo: true,
        area: true,
        ciudad: true,
        modalidad: true,
        tipoContrato: true,
        salario: true,
        descripcion: true,
        requisitos: true,
        creadoEn: true,
      },
    });

    return NextResponse.json(
      { items },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "No pudimos consultar las vacantes disponibles." },
      { status: 500 }
    );
  }
}
