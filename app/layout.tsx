import type { Metadata } from "next";
// Importamos Plus Jakarta Sans, la reina del diseño geométrico actual
import { Plus_Jakarta_Sans } from "next/font/google"; 
import "./globals.css";
import CookieBanner from "./components/legal/CookieBanner";

// Configuramos la nueva tipografía
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"], // Nos aseguramos de traer todos los grosores
});

export const metadata: Metadata = {
  title: "SIS | Sistema Integral en Riesgos Laborales",
  description: "Servicios técnicos y estratégicos en Seguridad y Salud en el Trabajo (SG-SST). Gestión documental, a la intervención, a emergencias y especializada para ARL y empresas en general.",
  keywords: [
    "SST", 
    "riesgos laborales", 
    "SG-SST", 
    "salud ocupacional", 
    "Colombia", 
    "ARL", 
    "seguridad industrial",
    "gestión especializada"
  ],
  openGraph: {
    title: "SIS | Sistema Integral en Riesgos Laborales",
    description: "Cumplimiento Legal. Sin Complicaciones.",
    url: "https://www.sisriesgoslaborales.com",
    siteName: "SIS Riesgos Laborales",
    locale: "es_CO",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      {/* Inyectamos la clase de Jakarta */}
      <body className={`antialiased bg-white ${jakarta.className}`}>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}