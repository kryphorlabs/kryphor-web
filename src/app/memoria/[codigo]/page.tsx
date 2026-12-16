import type { Metadata } from "next";
import { codigoValido, limpiarCodigo } from "../codigo";
import { conNombre, elegirIdioma, TEXTOS } from "../textos";
import Recuerdo from "./Recuerdo";

export const runtime = "edge";

type P = { params: Promise<{ codigo: string }>; searchParams: Promise<{ l?: string }> };

/** La vista previa del enlace es general a propósito: el nombre solo lo ve quien abre la página. */
export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const t = TEXTOS[elegirIdioma([(await searchParams).l])];
  const descripcion = conNombre(t.escribir, "", "m");
  return {
    title: { absolute: t.titulo },
    description: descripcion,
    openGraph: { title: t.titulo, description: descripcion, images: [{ url: "/memoria/compartir.jpg", width: 1200, height: 630 }], siteName: "Mi Devocionario", type: "website" },
    twitter: { card: "summary_large_image", title: t.titulo, description: descripcion, images: ["/memoria/compartir.jpg"] },
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}

export default async function Page({ params }: P) {
  const c = limpiarCodigo((await params).codigo);
  return <Recuerdo codigo={codigoValido(c) ? c : ""} />;
}
