"use client";
import { useEffect, useState } from "react";
import { intentoAbrirMaru, playConSala, PLAY_MARU } from "@/lib/maruSala";
import Gema from "../../Gema";
import { SelectorIdioma, useIdiomaMaru } from "../../idioma";
import e from "../../maru.module.css";

/** «… en {b}» con el nombre del botón de la app en negrita. */
function conNegrita(texto: string, boton: string) {
  const [antes, despues = ""] = texto.split("{b}");
  return <>{antes}<b>{boton}</b>{despues}</>;
}

/**
 * Adonde lleva el QR de una sala. En Android intenta abrir Maru directo en la sala; si no
 * está instalada, Google Play la descarga y, al abrirla, entra sola (Play le pasa el código).
 */
export default function Invitacion({ codigo }: { codigo: string }) {
  const { idioma, t, cambiar } = useIdiomaMaru();
  const [android, setAndroid] = useState(false);
  useEffect(() => {
    const es = /android/i.test(navigator.userAgent);
    setAndroid(es);
    if (es && codigo) window.location.href = intentoAbrirMaru(codigo);
  }, [codigo]);

  const selector = <SelectorIdioma idioma={idioma} cambiar={cambiar} className={e.idioma} />;

  if (!codigo) {
    return (
      <main className={e.pagina}>
        {selector}
        <div className={e.caja}>
          <Gema className={e.gema} />
          <h1 className={e.titulo}>{t.sinSala}</h1>
          <a className={e.principal} href={PLAY_MARU}>{t.descargar}</a>
        </div>
      </main>
    );
  }

  return (
    <main className={e.pagina}>
      {selector}
      <div className={e.caja}>
        <Gema className={e.gema} />
        <h1 className={e.titulo}>{t.invitaron}</h1>
        <p className={e.codigo} aria-label={`${t.salaCodigo} ${codigo}`}>{codigo.slice(0, 3)} {codigo.slice(3)}</p>
        {android ? (
          <>
            <a className={e.principal} href={intentoAbrirMaru(codigo)}>{t.abrir}</a>
            <a className={e.secundario} href={playConSala(codigo)}>{t.descargarGratis}</a>
            <p className={e.texto}>{t.entrasSola}</p>
          </>
        ) : (
          <>
            <p className={e.texto}>{conNegrita(t.soloAndroid, t.salaTengoCodigo)}</p>
            <a className={e.principal} href={playConSala(codigo)}>{t.verPlay}</a>
            <a className={e.secundario} href={`/maru/sala/${codigo}`}>{t.mostrarAqui}</a>
          </>
        )}
      </div>
    </main>
  );
}
