import type { Metadata } from "next";
import VacantesManager from "./VacantesManager";

export const metadata: Metadata = {
  title: "Gestión de Vacantes | Dashboard SIS",
};

export default function DashboardVacantesPage() {
  return <VacantesManager />;
}
