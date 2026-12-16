"use client";
import { useEffect, useState } from "react";
import { elegirIdioma, IDIOMAS, NOMBRE_IDIOMA, TEXTOS, type IdiomaMemoria } from "./textos";

/** Idioma: el del navegador de quien abre (puede ser de otro país que la familia); si no está, el del enlace. */
export function useIdioma() {
  const [idioma, setIdioma] = useState<IdiomaMemoria>("es");
  useEffect(() => {
    let guardado: string | null = null;
    try { guardado = sessionStorage.getItem("memoria-idioma"); } catch {}
    const enlace = new URLSearchParams(location.search).get("l");
    const suyos = (navigator.languages ?? [navigator.language]).slice(0, 1);
    setIdioma(elegirIdioma([guardado, ...suyos, enlace]));
  }, []);
  useEffect(() => { document.documentElement.lang = idioma; }, [idioma]);
  const cambiar = (i: IdiomaMemoria) => { setIdioma(i); try { sessionStorage.setItem("memoria-idioma", i); } catch {} };
  return { idioma, t: TEXTOS[idioma], dir: idioma === "ar" ? ("rtl" as const) : ("ltr" as const), cambiar };
}

export function SelectorIdioma({ idioma, cambiar, className }: { idioma: IdiomaMemoria; cambiar: (i: IdiomaMemoria) => void; className?: string }) {
  return (
    <select className={className} value={idioma} onChange={(e) => cambiar(e.target.value as IdiomaMemoria)} aria-label="Idioma / Language">
      {IDIOMAS.map((i) => <option key={i} value={i} lang={i}>{NOMBRE_IDIOMA[i]}</option>)}
    </select>
  );
}
