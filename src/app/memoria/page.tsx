import type { Metadata } from "next";
import Entrada from "./Entrada";

export const metadata: Metadata = {
  title: { absolute: "En su memoria" },
  description: "Deja unas palabras para alguien que partió, con el código que te compartió la familia.",
  openGraph: { title: "En su memoria", description: "Mi Devocionario", images: ["/memoria/compartir.jpg"] },
  robots: { index: false, follow: false },
};

export default function Page() { return <Entrada />; }
