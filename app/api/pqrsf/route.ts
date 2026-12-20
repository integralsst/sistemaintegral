import { NextResponse } from "next/server";
import type { ObjetoPqrsf, TipoDocumentoPqrsf } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { generateRadicado, hashIp } from "@/lib/pqrsf";
import { SIS_LEGAL } from "@/lib/legal-config";

export const runtime = "nodejs";

const VALID_DOC_TYPES = new Set<TipoDocumentoPqrsf>(["CC", "CE", "PEP", "TI", "NIT"]);
const VALID_OBJETOS = new Set<ObjetoPqrsf>([
  "PETICION",
  "QUEJA",
  "RECLAMO",
  "SUGERENCIA",
  "FELICITACION",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
    }

    const tipoDocumento = cleanText(body.tipoDocumento).toUpperCase() as TipoDocumentoPqrsf;
    const numeroDocumento = cleanText(body.numeroDocumento);
    const nombres = cleanText(body.nombres);
    const apellidos = cleanText(body.apellidos);
    const correoElectronico = cleanText(body.correoElectronico).toLowerCase();
    const confirmacionCorreo = cleanText(body.confirmacionCorreo).toLowerCase();
    const telefonoPrincipal = cleanText(body.telefonoPrincipal);
    const telefonoAdicional = cleanText(body.telefonoAdicional);
    const objeto = cleanText(body.objeto).toUpperCase() as ObjetoPqrsf;
    const descripcion = cleanText(body.descripcion);
    const autorizacionDatos =
      body.autorizacionDatos === true ||
      body.autorizacionDatos === "1" ||
      body.autorizacionDatos === 1;
    const autorizacionComercial =
      body.autorizacionComercial === true ||
      body.autorizacionComercial === "1" ||
      body.autorizacionComercial === 1;
    const rawOrigen = cleanText(body.formularioOrigen);
    const formularioOrigen =
      rawOrigen && rawOrigen.length <= 80 && rawOrigen.startsWith("/") ? rawOrigen : "/pqr";

    if (!VALID_DOC_TYPES.has(tipoDocumento)) {
      return NextResponse.json({ error: "Selecciona un tipo de documento válido." }, { status: 400 });
    }
    if (numeroDocumento.length < 4 || numeroDocumento.length > 40) {
      return NextResponse.json({ error: "Ingresa un número de documento válido." }, { status: 400 });
    }
    if (nombres.length < 2 || nombres.length > 120) {
      return NextResponse.json({ error: "Ingresa tu(s) nombre(s)." }, { status: 400 });
    }
    if (apellidos.length < 2 || apellidos.length > 120) {
      return NextResponse.json({ error: "Ingresa tu(s) apellido(s)." }, { status: 400 });
    }
    if (!EMAIL_RE.test(correoElectronico) || correoElectronico.length > 190) {
      return NextResponse.json({ error: "Ingresa un correo electrónico válido." }, { status: 400 });
    }
    if (correoElectronico !== confirmacionCorreo) {
      return NextResponse.json({ error: "El correo de confirmación no coincide." }, { status: 400 });
    }
    if (telefonoPrincipal.length < 7 || telefonoPrincipal.length > 30) {
      return NextResponse.json({ error: "Ingresa un teléfono de contacto válido." }, { status: 400 });
    }
    if (telefonoAdicional.length > 30) {
      return NextResponse.json({ error: "El teléfono adicional supera el límite permitido." }, { status: 400 });
    }
    if (!VALID_OBJETOS.has(objeto)) {
      return NextResponse.json({ error: "Selecciona el objeto de tu solicitud." }, { status: 400 });
    }
    if (descripcion.length < 10 || descripcion.length > 2000) {
      return NextResponse.json(
        { error: "La descripción debe tener entre 10 y 2.000 caracteres." },
        { status: 400 }
      );
    }
    if (!autorizacionDatos) {
      return NextResponse.json(
        { error: "Debes autorizar el tratamiento de datos personales para radicar la solicitud." },
        { status: 400 }
      );
    }

    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0]?.trim() ?? null : null;

    const record = await prisma.pqrsf.create({
      data: {
        radicado: generateRadicado(),
        tipoDocumento,
        numeroDocumento,
        nombres,
        apellidos,
        correoElectronico,
        telefonoPrincipal,
        telefonoAdicional: telefonoAdicional || null,
        objeto,
        descripcion,
        autorizacionDatos: true,
        autorizacionComercial,
        autorizacionFecha: new Date(),
        formularioOrigen,
        politicaVersion: SIS_LEGAL.version,
        ipHash: hashIp(ip),
      },
      select: {
        id: true,
        radicado: true,
        creadoEn: true,
      },
    });

    return NextResponse.json({ ok: true, ...record }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "No pudimos radicar tu solicitud en este momento. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
