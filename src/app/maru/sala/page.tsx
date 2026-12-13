import type { Metadata } from "next";
import { nunito } from "../fuente";
import EscribirCodigo from "./EscribirCodigo";

export const metadata: Metadata = {
  title: "Maru · TV",
  description: "Maru en el televisor · Maru on the TV · Maru na TV · Maru sur la télé: escribe el código de la sala / type the room code.",
};

export default function Page() {
  return <div className={nunito.variable}><EscribirCodigo /></div>;
}
