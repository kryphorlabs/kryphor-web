"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { codigoDeMemoriaEnEnlace, codigoValido, formatoCodigo, limpiarCodigo } from "./codigo";
import { SelectorIdioma, useIdioma } from "./idioma";
import s from "./memoria.module.css";

export default function Entrada() {
  const router = useRouter();
  const { idioma, t, dir, cambiar } = useIdioma();
  const [codigo, setCodigo] = useState("");
  const [mal, setMal] = useState(false);
  const abrir = (e: React.FormEvent) => {
    e.preventDefault();
    const c = codigoDeMemoriaEnEnlace(codigo) || limpiarCodigo(codigo);
    if (!codigoValido(c)) { setMal(true); return; }
    router.push(`/memoria/${c}${location.search}`);
  };
  return (
    <main className={s.entrada} dir={dir}>
      <SelectorIdioma idioma={idioma} cambiar={cambiar} className={s.idioma} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/memoria/ramo.webp" alt="" width={1200} height={347} className={s.ramo} />
      <h1>{t.titulo}</h1>
      <form onSubmit={abrir}>
        <label htmlFor="codigo">{t.codigo}</label>
        <input id="codigo" value={codigo} autoComplete="off" autoCapitalize="characters" spellCheck={false} dir="ltr"
          onChange={(e) => { setMal(false); const v = e.target.value; setCodigo(v.length > 12 ? v : formatoCodigo(limpiarCodigo(v))); }} />
        <p role="status">{mal ? t.noExiste : ""}</p>
        <button type="submit" disabled={!codigo}>{t.abrir}</button>
      </form>
    </main>
  );
}
