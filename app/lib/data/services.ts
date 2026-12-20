// lib/data/services.ts

export interface ServiceCategory {
  id: string; 
  title: string;
  description: string;
  items: string[];
  bannerImage: string;       // Nueva propiedad para el banner horizontal
  bannerVideo?: string;      // Video opcional en reemplazo del banner horizontal
  showVideoShowcase?: boolean; // Muestra la galería de videos con autoplay
  verticalImage: string;     // Nueva propiedad para la imagen lateral
}

export const servicesData: Record<string, ServiceCategory> = {
  "gestion-documental": {
    id: "gestion-documental",
    title: "Gestión Documental y Sistemas Integrados",
    description: "Consultoría, asesoría, documentación y auditoría en SG-SST y Sistemas Integrados de Gestión alineados a normatividad nacional e internacional.",
    items: [
      "Implementación, mantenimiento y auditoría del SG-SST (Decreto 1072 de 2015 y Resolución 0312)",
      "Consultoría en Sistemas Integrados de Gestión: ISO 9001, ISO 14001 e ISO 45001",
      "Asesoría en MIPG, ISO 37001:2016, ISO 17025:2017, RUC, NORSOK y Responsabilidad Social",
      "Auditorías técnicas a centros de entrenamiento en trabajo en alturas (NTC 6072:2014)",
      "Elaboración de matrices de peligros, valoración de riesgos y matrices de requisitos legales",
      "Formación y fortalecimiento de competencias para auditores internos"
    ],
    bannerImage: "/images/portafolio/banner-lineas.jpg",
    bannerVideo: "/videos/gestion-documental.mp4",
    verticalImage: "/images/portafolio/portafolio-hero.jpg"
  },
  "gestion-a-la-intervencion": {
    id: "gestion-a-la-intervencion",
    title: "Gestión de la Intervención Operativa",
    description: "Ejecución de estrategias técnicas de control del riesgo en sitio, tareas de alto riesgo, seguridad industrial y Plan Estratégico de Seguridad Vial (PESV).",
    items: [
      "Intervención y soluciones certificadas de ingeniería en Trabajo en Alturas y Espacios Confinados",
      "Inspección técnica de equipos de protección contra caídas y acceso a espacios confinados",
      "Elaboración e implementación de programas de Bloqueo y Etiquetado de energías peligrosas (LOTO)",
      "Inspecciones de seguridad industrial, señalización y demarcación normativa de áreas",
      "PESV: inspección de rutas internas y externas, Planes de Manejo de Tránsito (PMT) e inspección vehicular",
      "Observaciones de comportamiento, evaluaciones teórico-prácticas a conductores e investigación de accidentes"
    ],
    bannerImage: "/images/portafolio/espacios-confinados.jpg",
    bannerVideo: "/videos/habitos-seguros.mp4",
    showVideoShowcase: true,
    verticalImage: "/images/portafolio/seguridad-industrial.jpg"
  },
  "gestion-a-emergencias": {
    id: "gestion-a-emergencias",
    title: "Gestión a Emergencias y Contingencias",
    description: "Asesoría, consultoría, diseño, implementación y entrenamiento práctico en prevención, preparación y respuesta ante emergencias y contingencias.",
    items: [
      "Formación y entrenamiento táctico a brigadas de emergencia (RCP, primeros auxilios y rescate)",
      "Inspección técnica de equipos de emergencia y sistemas contra incendios, incluida la red contra incendios",
      "Asesoría en el diseño y desarrollo de Planes de Ayuda Mutua (PAM) y espacios cardioprotegidos (DEA)",
      "Formación de brigadas en atención de emergencias con materiales peligrosos (MATPEL)",
      "Diseño, planeación y ejecución de simulacros de evacuación, rescate vehicular y control de incendios",
      "Apoyo logístico integral en Semana de la Salud, congresos y jornadas masivas de entrenamiento"
    ],
    bannerImage: "/images/portafolio/emergencias-extintores.jpg",
    verticalImage: "/images/portafolio/brigada-rcp.jpg"
  },
  "gestion-especializada": {
    id: "gestion-especializada",
    title: "Gestión Especializada e Interdisciplinaria",
    description: "Soluciones técnicas, jurídicas y operativas ejecutadas por profesionales especialistas para empresas y Administradoras de Riesgos Laborales (ARL), adaptadas al sector económico y gestión del riesgo.",
    items: [
      "Psicología Ocupacional: prevención del riesgo psicosocial, protocolos de salud mental, Comités de Convivencia y prevención de acoso laboral y sexual",
      "Ingeniería Química: almacenamiento seguro de sustancias y matrices de compatibilidad de productos químicos",
      "Ingeniería Eléctrica, Ingeniería Mecánica, Ergonomía y control de Riesgo Biológico",
      "Gestión Ambiental: auditorías de cumplimiento legal ambiental, investigación de incidentes ambientales y RSC",
      "Innovación pedagógica con Realidad Virtual (SST, Habilidades Blandas y Bienestar Laboral) y actividades lúdicas",
      "Asesoría en Derecho Laboral y Comercial y soporte técnico estratégico para empresas afiliadas a ARL"
    ],
    bannerImage: "/images/portafolio/riesgo-electrico.jpg",
    verticalImage: "/images/portafolio/vr-simulacion.jpg"
  }
};