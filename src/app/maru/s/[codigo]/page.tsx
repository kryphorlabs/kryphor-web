import type { Metadata } from "next";
import { nunito } from "../../fuente";
import Invitacion from "./Invitacion";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Te invitaron a jugar en Maru",
  description: "Entra a la sala con tu celular. Si no tienes Maru, descárgala gratis y entrarás sola a la sala.",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  return <div className={nunito.variable}><Invitacion codigo={/^\d{6}$/.test(codigo) ? codigo : ""} /></div>;
}
