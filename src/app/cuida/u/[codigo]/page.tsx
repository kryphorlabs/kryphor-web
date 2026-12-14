import type { Metadata } from "next";
import { atkinson } from "../../fuente";
import Invitacion from "./Invitacion";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Maru Cuida",
  description: "Te invitaron a cuidar en familia · You’re invited to care as a family · Você foi convidado para cuidar em família",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  return <div className={atkinson.variable}><Invitacion codigo={/^\d{6}$/.test(codigo) ? codigo : ""} /></div>;
}
