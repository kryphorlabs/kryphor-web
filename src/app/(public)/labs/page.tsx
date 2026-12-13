import type { Metadata } from "next";
import PaginaLabs from "@/components/labs/PaginaLabs";
export const metadata: Metadata = {
  title: "Kryphor Labs — Desarrollo de software y soluciones digitales",
  description:
    "Kryphor Labs es el estudio de desarrollo de software y soluciones digitales del Grupo Kryphor. Apps propias en Google Play como Mi Devocionario y Maru, y sistemas a la medida para negocios, desde el Quindío.",
  alternates: { canonical: "/labs" },
  openGraph: {
    title: "Kryphor Labs — Desarrollo de software y soluciones digitales",
    description: "Estudio de desarrollo de software y soluciones digitales del Grupo Kryphor.",
    url: "/labs",
  },
};

export default function LabsPage() {
  return <PaginaLabs />;
}
