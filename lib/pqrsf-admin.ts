import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  Vary: "Cookie",
};

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: privateHeaders });
}

export async function authorizeAdmin() {
  const token = (await cookies()).get("session")?.value;
  if (!token) return json({ error: "Inicia sesión para continuar." }, 401);

  let session;
  try {
    session = await verifySessionToken(token);
  } catch {
    return json({ error: "Tu sesión venció. Inicia sesión nuevamente." }, 401);
  }

  if (session.role !== "ADMIN" || typeof session.userId !== "string") {
    return json({ error: "Acceso exclusivo para administradores." }, 403);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { role: true, isActive: true },
  });

  if (!user?.isActive || user.role !== "ADMIN") {
    return json({ error: "Acceso exclusivo para administradores." }, 403);
  }

  return null;
}

export function sameOrigin(request: Request) {
  const expected = new URL(request.url);
  expected.host = request.headers.get("host") ?? expected.host;
  return request.headers.get("origin") === expected.origin;
}

export function validId(id: string) {
  return /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|c[a-z0-9]{24})$/.test(
    id
  );
}
