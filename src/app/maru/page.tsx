import type { Metadata } from "next";
import { nunito } from "./fuente";
import PaginaMaru from "./PaginaMaru";

export const metadata: Metadata = {
  title: { absolute: "Maru — Un ratito para la mente · juegos para ejercitar la mente" },
  description:
    "19 juegos tranquilos para ejercitar la mente cada día, solo o con la familia: salas en pareja o en grupo, también en el televisor. Letra grande, 13 idiomas y gratis.",
  alternates: { canonical: "/maru" },
  openGraph: {
    title: "Maru — Un ratito para la mente",
    description: "19 juegos tranquilos, para jugar solo o juntos. Letra grande, 13 idiomas y gratis.",
    url: "/maru",
    images: ["/promo/maru-og.png"],
  },
};

export default function Page() {
  return <div className={nunito.variable}><PaginaMaru /></div>;
}
