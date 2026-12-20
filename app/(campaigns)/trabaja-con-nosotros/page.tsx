import type { Metadata } from "next";
import TalentoLanding from "../talento-sis/_components/TalentoLanding";

export const metadata: Metadata = {
  title: "Trabaja con Nosotros | SIS Sistema Integral en Riesgos Laborales",
  description:
    "Comparte tu perfil profesional y hoja de vida con SIS Sistema Integral en Riesgos Laborales para futuras oportunidades de colaboración.",
  openGraph: {
    title: "Trabaja con Nosotros | SIS Sistema Integral",
    description: "Queremos conocer tu experiencia. Déjanos tus datos y tu hoja de vida.",
    siteName: "SIS Sistema Integral en Riesgos Laborales",
    locale: "es_CO",
    type: "website",
  },
};

export default function TrabajaConNosotrosPage() {
  return <TalentoLanding />;
}
