import type { Metadata } from "next";
import { nunito } from "../../fuente";
import PantallaTv from "./PantallaTv";

export const runtime = "edge";

export const metadata: Metadata = { title: "Maru · TV", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const limpio = /^\d{6}$/.test(codigo) ? codigo : "000000";
  return <div className={nunito.variable}><PantallaTv codigo={limpio} /></div>;
}
