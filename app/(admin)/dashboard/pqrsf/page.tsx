import type { Metadata } from "next";
import PqrsfManager from "./PqrsfManager";

export const metadata: Metadata = {
  title: "Gestión PQRSF | Dashboard SIS",
};

export default function DashboardPqrsfPage() {
  return <PqrsfManager />;
}
