"use client";
import { useState } from "react";
import Gema from "../Gema";
import { SelectorIdioma, useIdiomaMaru } from "../idioma";
import { llenar } from "../textos";
import e from "../maru.module.css";

/** En el televisor: se escribe el código de la sala que se creó en Maru y se abre la pantalla grande. */
export default function EscribirCodigo() {
  const { idioma, t, cambiar } = useIdiomaMaru();
  const [codigo, setCodigo] = useState("");
  const listo = /^\d{6}$/.test(codigo);
  return (
    <main className={e.pagina}>
      <SelectorIdioma idioma={idioma} cambiar={cambiar} className={e.idioma} />
      <form className={e.caja} onSubmit={(ev) => { ev.preventDefault(); if (listo) window.location.href = `/maru/sala/${codigo}`; }}>
        <Gema className={e.gema} />
        <h1 className={e.titulo}>{t.tvTitulo}</h1>
        <p className={e.texto}>{llenar(t.tvTexto, { p: t.salaEnPareja, g: t.salaEnGrupo })}</p>
        <input
          className={e.campo}
          inputMode="numeric"
          autoComplete="off"
          aria-label={t.salaCodigo}
          maxLength={6}
          value={codigo}
          onChange={(ev) => setCodigo(ev.target.value.replace(/\D/g, "").slice(0, 6))}
          autoFocus
        />
        <button className={e.principal} type="submit" disabled={!listo}>{t.mostrar}</button>
        <p className={e.pequeno}>{t.salaSeisNumeros}</p>
      </form>
    </main>
  );
}
