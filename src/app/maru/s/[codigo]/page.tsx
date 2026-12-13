import type { Metadata } from "next";
import { nunito } from "../../fuente";
import Invitacion from "./Invitacion";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Maru 💎",
  description: "Te invitaron a jugar en Maru · You’re invited to play in Maru · Você foi convidado para jogar na Maru",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  return <div className={nunito.variable}><Invitacion codigo={/^\d{6}$/.test(codigo) ? codigo : ""} /></div>;
}
