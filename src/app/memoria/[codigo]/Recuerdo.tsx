"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { autor, enviar, escuchar, intentoAbrir, MAX_FIRMA, MAX_TEXTO, PLAY_DEVOCIONARIO, quitar, reportar, type Memoria, type Palabra } from "@/lib/memoria";
import { SelectorIdioma, useIdioma } from "../idioma";
import { ajustarNombre } from "../nombre";
import { conNombre } from "../textos";
import s from "../memoria.module.css";

const OCULTOS = "memoria-ocultos";

export default function Recuerdo({ codigo }: { codigo: string }) {
  const { idioma, t, dir, cambiar } = useIdioma();
  const [m, setM] = useState<Memoria | null | undefined>(codigo ? undefined : null);
  const [palabras, setPalabras] = useState<Palabra[]>([]);
  const [ocultos, setOcultos] = useState<string[]>([]);
  const [uid, setUid] = useState("");
  const [falla, setFalla] = useState(false);
  const [intento, setIntento] = useState(0);
  const [de, setDe] = useState("");
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState<"" | "enviando" | "enviado" | "error" | "limite">("");
  const [abrirApp, setAbrirApp] = useState(PLAY_DEVOCIONARIO);

  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) setAbrirApp(intentoAbrir(codigo));
    try { setOcultos(JSON.parse(localStorage.getItem(OCULTOS) ?? "[]")); } catch {}
  }, [codigo]);

  useEffect(() => {
    if (!codigo) return;
    let vivo = true, dejar = () => {};
    const fallo = () => { if (vivo) setFalla(true); };
    setFalla(false);
    escuchar(codigo, (x) => vivo && setM(x), (p) => vivo && setPalabras(p), fallo)
      .then((r) => { if (!vivo) { r.dejar(); return; } setUid(r.uid); dejar = r.dejar; }).catch(fallo);
    return () => { vivo = false; dejar(); };
  }, [codigo, intento]);

  if (m === undefined || m === null) {
    return (
      <main className={s.entrada} dir={dir}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/memoria/ramo.webp" alt="" width={1200} height={347} className={s.ramo} />
        <h1>{t.titulo}</h1>
        {m === null && <><p role="status">{t.noExiste}</p><Link href="/memoria" className={s.boton}>{t.tengoCodigo}</Link></>}
        {m === undefined && falla && <button type="button" onClick={() => setIntento(intento + 1)} className={s.boton}>{t.abrir}</button>}
      </main>
    );
  }

  const con = (x: string) => conNombre(x, m.nombre, m.genero);
  const visibles = palabras.filter((p) => !ocultos.includes(autor(p)));
  // medidas en centésimas del ancho de la corona: el nombre cabe igual en cualquier pantalla y en papel
  const { renglones, tamano } = ajustarNombre(m.nombre, 40.5, 28, 10.5);

  const mandar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!de.trim() || !texto.trim() || estado === "enviando") return;
    setEstado("enviando");
    try {
      const r = await enviar(codigo, de, texto);
      if (r === "limite") { setEstado("limite"); return; }
      setTexto(""); setEstado("enviado");
    } catch { setEstado("error"); }
  };
  const alQuitar = (p: Palabra) => { if (window.confirm(con(t.quitarPregunta))) quitar(codigo, p.id).catch(() => setEstado("error")); };
  const alReportar = (p: Palabra) => {
    if (!window.confirm(`${t.reportar}: ${p.de}`)) return;
    const n = [...ocultos, autor(p)];
    setOcultos(n);
    try { localStorage.setItem(OCULTOS, JSON.stringify(n)); } catch {}
    reportar(codigo, p.id).catch(() => {});
  };

  return (
    <main className={s.pagina} dir={dir}>
      <header className={s.flores}>
        <SelectorIdioma idioma={idioma} cambiar={cambiar} className={s.idioma} />
        <div className={s.corona}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/memoria/corona.webp" alt="" width={1000} height={1117} />
          <div className={s.centro}>
            <p className={s.descanse}>{con(t.descanse)}</p>
            <span className={s.raya} />
            <h1 aria-label={m.nombre} style={{ fontSize: `${tamano.toFixed(2)}cqw` }}>{renglones.map((r, i) => <span key={i} aria-hidden>{r}</span>)}</h1>
          </div>
        </div>
        <p className={s.gloria}>{con(t.gloria)}</p>
      </header>

      <div className={s.contenido}>
        {m.cerrada ? <p className={s.aviso}>{t.cerrada}</p> : estado === "enviado" ? (
          <section className={s.escribir} role="status">
            <p className={s.gracias}>{con(t.enviado)}</p>
            <button type="button" className={s.contorno} onClick={() => setEstado("")}>{t.otra}</button>
          </section>
        ) : (
          <form className={s.escribir} onSubmit={mandar}>
            <h2>{con(t.escribir)}</h2>
            <label htmlFor="de">{t.firma}</label>
            <input id="de" value={de} onChange={(e) => setDe(e.target.value)} maxLength={MAX_FIRMA} autoComplete="name" />
            <label htmlFor="texto">{con(t.texto)}</label>
            <textarea id="texto" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={MAX_TEXTO} rows={5} />
            {!texto && (
              <div className={s.ideas}>
                {t.ideas.map((x) => <button key={x} type="button" onClick={() => { setTexto(con(x).replace(/…$/, " ")); document.getElementById("texto")?.focus(); }}>{con(x)}</button>)}
              </div>
            )}
            {(estado === "error" || estado === "limite") && <p role="alert" className={s.gracias}>{estado === "error" ? t.error : t.limite}</p>}
            <button type="submit" className={s.boton} disabled={!de.trim() || !texto.trim() || estado === "enviando"}>{t.enviar}</button>
            <p className={s.nota}>{t.respeto}</p>
          </form>
        )}

        <section className={s.palabras}>
          <h2>{con(t.palabras)}</h2>
          {visibles.length === 0 && <p className={s.vacio}>{con(t.sinPalabras)}</p>}
          <ul aria-live="polite">
            {visibles.map((p) => (
              <li key={p.id}>
                <p dir="auto">{p.texto}</p>
                <strong dir="auto">{p.de}</strong>
                <button type="button" onClick={() => (autor(p) === uid ? alQuitar(p) : alReportar(p))}>{autor(p) === uid ? t.quitar : t.reportar}</button>
              </li>
            ))}
          </ul>
        </section>

        <footer className={s.pie}>
          <p className={s.nota}>{t.privado}</p>
          <div>
            <button type="button" className={s.contorno} onClick={() => window.print()}>{t.imprimir}</button>
            <a className={s.contorno} href={abrirApp}>{t.abrirApp}</a>
          </div>
          <p className={s.hecho}>{t.hecho}</p>
        </footer>
      </div>
    </main>
  );
}
