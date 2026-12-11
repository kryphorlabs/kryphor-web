"use client";
import { useEffect, useState } from "react";
import { intentoAbrirMaru, playConSala, PLAY_MARU } from "@/lib/maruSala";
import Gema from "../../Gema";
import e from "../../maru.module.css";

/**
 * Adonde lleva el QR de una sala. En Android intenta abrir Maru directo en la sala; si no
 * está instalada, Google Play la descarga y, al abrirla, entra sola (Play le pasa el código).
 */
export default function Invitacion({ codigo }: { codigo: string }) {
  const [android, setAndroid] = useState(false);
  useEffect(() => {
    const es = /android/i.test(navigator.userAgent);
    setAndroid(es);
    if (es && codigo) window.location.href = intentoAbrirMaru(codigo);
  }, [codigo]);

  if (!codigo) {
    return (
      <main className={e.pagina}>
        <div className={e.caja}>
          <Gema className={e.gema} />
          <h1 className={e.titulo}>Ese enlace no tiene una sala</h1>
          <a className={e.principal} href={PLAY_MARU}>Descargar Maru</a>
        </div>
      </main>
    );
  }

  return (
    <main className={e.pagina}>
      <div className={e.caja}>
        <Gema className={e.gema} />
        <h1 className={e.titulo}>Te invitaron a jugar en Maru</h1>
        <p className={e.codigo} aria-label={`Código ${codigo}`}>{codigo.slice(0, 3)} {codigo.slice(3)}</p>
        {android ? (
          <>
            <a className={e.principal} href={intentoAbrirMaru(codigo)}>Abrir la sala en Maru</a>
            <a className={e.secundario} href={playConSala(codigo)}>Descargar Maru gratis</a>
            <p className={e.texto}>Si la descargas ahora, al abrirla entras sola a la sala.</p>
          </>
        ) : (
          <>
            <p className={e.texto}>Maru está en Google Play por ahora. En el celular Android, abre este enlace o escribe el código en Maru, en <b>Tengo un código</b>.</p>
            <a className={e.principal} href={playConSala(codigo)}>Ver Maru en Google Play</a>
            <a className={e.secundario} href={`/maru/sala/${codigo}`}>Mostrar la sala en esta pantalla</a>
          </>
        )}
      </div>
    </main>
  );
}
