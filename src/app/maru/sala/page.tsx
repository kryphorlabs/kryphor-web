import type { Metadata } from "next";
import { nunito } from "../fuente";
import EscribirCodigo from "./EscribirCodigo";

export const metadata: Metadata = {
  title: "Maru en el televisor",
  description: "Muestra una sala de Maru en una pantalla grande: escribe el código de la sala.",
};

export default function Page() {
  return <div className={nunito.variable}><EscribirCodigo /></div>;
}
