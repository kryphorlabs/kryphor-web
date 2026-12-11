"use client";
import { useState } from "react";
import Gema from "../Gema";
import e from "../maru.module.css";

/** En el televisor: se escribe el código de la sala que se creó en Maru y se abre la pantalla grande. */
export default function EscribirCodigo() {
  const [codigo, setCodigo] = useState("");
  const listo = /^\d{6}$/.test(codigo);
  return (
    <main className={e.pagina}>
      <form className={e.caja} onSubmit={(ev) => { ev.preventDefault(); if (listo) window.location.href = `/maru/sala/${codigo}`; }}>
        <Gema className={e.gema} />
        <h1 className={e.titulo}>Maru en el televisor</h1>
        <p className={e.texto}>Crea la sala en Maru (En pareja o En grupo) y escribe aquí su código de 6 números.</p>
        <input
          className={e.campo}
          inputMode="numeric"
          autoComplete="off"
          aria-label="Código de la sala"
          maxLength={6}
          value={codigo}
          onChange={(ev) => setCodigo(ev.target.value.replace(/\D/g, "").slice(0, 6))}
          autoFocus
        />
        <button className={e.principal} type="submit" disabled={!listo}>Mostrar la sala</button>
      </form>
    </main>
  );
}
