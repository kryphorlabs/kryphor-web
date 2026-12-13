"use client";
import { useCallback, useEffect, useState } from "react";
import { elegirIdioma, IDIOMAS_MARU, NOMBRE_IDIOMA, TEXTOS, type IdiomaMaru } from "./textos";

const GUARDADO = "maru-idioma";

/**
 * Idioma de las páginas de Maru: el del enlace (?l=), si no el que se pide (en el
 * televisor, el de la sala), si no el que la persona eligió antes y si no el del navegador.
 * Arranca en español para que la primera pintura coincida con la del servidor.
 */
export function useIdiomaMaru(sugerido?: string) {
  const [idioma, setIdioma] = useState<IdiomaMaru>("es");

  useEffect(() => {
    let enlace: string | null = null, guardado: string | null = null;
    try { enlace = new URLSearchParams(location.search).get("l"); guardado = localStorage.getItem(GUARDADO); } catch {}
    setIdioma(elegirIdioma([enlace, sugerido, guardado, ...(navigator.languages ?? []), navigator.language]));
  }, [sugerido]);

  useEffect(() => { document.documentElement.lang = idioma; }, [idioma]);

  const cambiar = useCallback((nuevo: IdiomaMaru) => {
    setIdioma(nuevo);
    try { localStorage.setItem(GUARDADO, nuevo); } catch {}
  }, []);

  return { idioma, t: TEXTOS[idioma], cambiar };
}

/** Lista para cambiar de idioma; cada idioma escrito en su propia lengua. */
export function SelectorIdioma({ idioma, cambiar, className }: { idioma: IdiomaMaru; cambiar: (i: IdiomaMaru) => void; className?: string }) {
  return (
    <label className={className}>
      <span aria-hidden>🌐</span>
      <span className="sr-only">{TEXTOS[idioma].idioma}</span>
      <select value={idioma} onChange={(e) => cambiar(e.target.value as IdiomaMaru)}>
        {IDIOMAS_MARU.map((i) => <option key={i} value={i} lang={i}>{NOMBRE_IDIOMA[i]}</option>)}
      </select>
    </label>
  );
}
