"use client";
import { useCallback, useEffect, useState } from "react";
import { elegirIdioma, IDIOMAS_CUIDA, NOMBRE_IDIOMA, TEXTOS, type IdiomaCuida } from "./textos";

const GUARDADO = "cuida-idioma";

/** Idioma: el del enlace (?l=), si no el elegido antes y si no el del navegador. */
export function useIdiomaCuida() {
  const [idioma, setIdioma] = useState<IdiomaCuida>("es");

  useEffect(() => {
    let enlace: string | null = null, guardado: string | null = null;
    try { enlace = new URLSearchParams(location.search).get("l"); guardado = localStorage.getItem(GUARDADO); } catch {}
    setIdioma(elegirIdioma([enlace, guardado, ...(navigator.languages ?? []), navigator.language]));
  }, []);

  useEffect(() => { document.documentElement.lang = idioma; }, [idioma]);

  const cambiar = useCallback((nuevo: IdiomaCuida) => {
    setIdioma(nuevo);
    try { localStorage.setItem(GUARDADO, nuevo); } catch {}
  }, []);

  return { idioma, t: TEXTOS[idioma], cambiar };
}

export function SelectorIdioma({ idioma, cambiar, className }: { idioma: IdiomaCuida; cambiar: (i: IdiomaCuida) => void; className?: string }) {
  return (
    <label className={className}>
      <span className="sr-only">{TEXTOS[idioma].idioma}</span>
      <select value={idioma} onChange={(e) => cambiar(e.target.value as IdiomaCuida)}>
        {IDIOMAS_CUIDA.map((i) => <option key={i} value={i} lang={i}>{NOMBRE_IDIOMA[i]}</option>)}
      </select>
    </label>
  );
}
