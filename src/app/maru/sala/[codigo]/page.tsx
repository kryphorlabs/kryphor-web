import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import PantallaTv from "./PantallaTv";

export const runtime = "edge";

const nunito = Nunito({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--fuente-maru" });

export const metadata: Metadata = { title: "Sala de Maru", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const limpio = /^\d{6}$/.test(codigo) ? codigo : "000000";
  return <div className={nunito.variable}><PantallaTv codigo={limpio} /></div>;
}
