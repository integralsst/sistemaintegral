import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import CareersClient, { type PublicVacante } from "./CareersClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trabaja con Nosotros | Vacantes SIS Sistema Integral en Riesgos Laborales",
  description:
    "Explora las vacantes disponibles en SIS Sistema Integral en Riesgos Laborales y postula tu hoja de vida en línea.",
};

export default async function TrabajaConNosotrosPage() {
  const rows = await prisma.vacante.findMany({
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

  const vacantes: PublicVacante[] = rows.map((row) => ({
    ...row,
    creadoEn: row.creadoEn.toISOString(),
  }));

  return <CareersClient initialVacantes={vacantes} />;
}
