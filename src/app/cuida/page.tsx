import type { Metadata } from "next";
import { atkinson } from "./fuente";
import PaginaCuida from "./PaginaCuida";

export const metadata: Metadata = {
  title: { absolute: "Maru Cuida — Los tuyos están bien, aunque estés lejos" },
  description:
    "Recordatorios de pastillas y citas para tus papás, con aviso a la familia si algo no pasó. «Estoy bien» cada mañana y botón de emergencia. Sin anuncios.",
  alternates: { canonical: "/cuida" },
  openGraph: {
    title: "Maru Cuida — Los tuyos están bien, aunque estés lejos",
    description: "Pastillas, citas y tranquilidad para toda la familia. Sin anuncios.",
    url: "/cuida",
  },
};

export default function Page() {
  return <div className={atkinson.variable}><PaginaCuida /></div>;
}
