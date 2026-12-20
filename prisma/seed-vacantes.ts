import { prisma } from "../lib/prisma";
import type { ModalidadPostulacion } from "@prisma/client";

const SAMPLE_VACANTES: Array<{
  titulo: string;
  area: string;
  ciudad: string;
  modalidad: ModalidadPostulacion;
  tipoContrato: string;
  salario: string;
  descripcion: string;
  requisitos: string;
}> = [
  {
    titulo: "Profesional en Seguridad y Salud en el Trabajo (SG-SST)",
    area: "SG-SST",
    ciudad: "Pereira",
    modalidad: "PRESENCIAL",
    tipoContrato: "Término fijo",
    salario: "$3.200.000 - $3.800.000",
    descripcion:
      "Liderar el diseño, implementación y seguimiento de Sistemas de Gestión en Seguridad y Salud en el Trabajo para empresas clientes en el Eje Cafetero, garantizando el cumplimiento del Decreto 1072 de 2015 y la Resolución 0312.",
    requisitos: [
      "Profesional en SST o áreas afines con especialización y licencia vigente en SST",
      "Experiencia mínima de 2 años en diseño y auditoría de SG-SST",
      "Curso de 50 horas (o actualización de 20 horas) en SG-SST vigente",
      "Excelente comunicación ejecutiva y manejo de indicadores de gestión",
    ].join("\n"),
  },
  {
    titulo: "Ingeniero Especialista en Riesgo Eléctrico y Seguridad Industrial",
    area: "Ingeniería",
    ciudad: "Manizales",
    modalidad: "MIXTA",
    tipoContrato: "Prestación de servicios",
    salario: "A convenir",
    descripcion:
      "Ejecutar inspecciones técnicas en planta, diagnóstico de tableros y subestaciones eléctricas, valoración de riesgos mecánicos y capacitación en procedimientos de trabajo seguro para clientes industriales.",
    requisitos: [
      "Ingeniero Eléctrico, Electromecánico o Industrial con matrícula profesional vigente",
      "Conocimiento actualizado de RETIE y control de energías peligrosas (LOTO)",
      "Experiencia demostrable en inspecciones técnicas y elaboración de informes",
      "Disponibilidad para desplazamientos regionales en el Eje Cafetero",
    ].join("\n"),
  },
  {
    titulo: "Facilitador de Brigadas de Emergencia y Actividades Lúdicas SST",
    area: "Emergencias",
    ciudad: "Armenia",
    modalidad: "PRESENCIAL",
    tipoContrato: "Obra o labor",
    salario: "$2.800.000 - $3.300.000",
    descripcion:
      "Dirigir entrenamientos prácticos de brigadas de emergencia, manejo de extintores, primeros auxilios (RCP/DEA) y jornadas lúdico-pedagógicas de cultura preventiva y seguridad vial (PESV).",
    requisitos: [
      "Tecnólogo o profesional en SST, APH o áreas afines con formación en emergencias",
      "Experiencia en entrenamiento de brigadas, simulacros y manejo de grupos",
      "Habilidades pedagógicas para dinamizar actividades lúdicas y experienciales",
      "Certificación vigente en primeros auxilios y control de incendios",
    ].join("\n"),
  },
];

async function main() {
  for (const item of SAMPLE_VACANTES) {
    const exists = await prisma.vacante.findFirst({
      where: { titulo: item.titulo },
      select: { id: true },
    });

    if (exists) {
      console.log("Ya existe:", item.titulo);
      continue;
    }

    const created = await prisma.vacante.create({
      data: {
        ...item,
        activa: true,
      },
      select: { id: true, titulo: true, ciudad: true },
    });
    console.log("Creada:", created.titulo, `(${created.ciudad})`);
  }
}

main()
  .catch((err) => {
    console.error("Error sembrando vacantes:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
