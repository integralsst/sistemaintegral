import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const adminEmail =
    process.env.SEED_ADMIN_EMAIL?.trim() || "gerencia@sisriesgoslaborales.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;

  if (!adminPassword) {
    throw new Error(
      "Define SEED_ADMIN_PASSWORD en el entorno antes de ejecutar el seed."
    );
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Gerencia SIS",
      password: hashedPassword,
      role: "ADMIN",
      isActive: true,
    },
    create: {
      name: "Gerencia SIS",
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
      isActive: true,
    },
  });

  // Desactivar el usuario anterior por seguridad si aún existe
  await prisma.user.updateMany({
    where: { email: "admin@sisriesgos.com" },
    data: { isActive: false },
  });

  console.log("Base de datos sembrada con éxito.");
  console.log("Administrador activo:", admin.email);
}

main()
  .catch((error) => {
    console.error("Error en el seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
