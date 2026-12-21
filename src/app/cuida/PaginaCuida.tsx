"use client";
import Image from "next/image";
import { SelectorIdioma, useIdiomaCuida } from "./idioma";
import e from "./cuida.module.css";

/** Presentación de Maru Cuida: la promesa, el panel de "Hoy" tal como se ve en la app y lo que no hace. */
export default function PaginaCuida() {
  const { idioma, t, cambiar } = useIdiomaCuida();
  const estados = [e.ok, e.pendiente, e.alerta];

  return (
    <div className={e.pagina}>
      <header className={e.barra}>
        <span className={e.marca}>
          <Image src="/cuida/icono.png" alt="" width={40} height={40} priority />
          Maru Cuida
        </span>
        <SelectorIdioma idioma={idioma} cambiar={cambiar} className={e.idioma} />
      </header>

      <main>
        <section className={e.portada}>
          <div className={e.promesa}>
            <h1>{t.promesa}</h1>
            <p>{t.bajada}</p>
            <span className={e.pronto}>{t.pronto}</span>
          </div>

          <div className={e.hoy} aria-label={t.hoy}>
            <h2>{t.hoy}</h2>
            <ul>
              <li>
                <span className={e.inicial} style={{ background: "#23804F" }} aria-hidden>{t.papa[0]}</span>
                <span className={e.quien}>
                  <b>{t.papa}</b>
                  <span className={e.ok}>✓ {t.papaEstado}</span>
                  <span className={e.suave}>{t.bienHoy}</span>
                </span>
              </li>
              <li>
                <span className={e.inicial} style={{ background: "#C2366F" }} aria-hidden>{t.mama[0]}</span>
                <span className={e.quien}>
                  <b>{t.mama}</b>
                  <span className={e.pendiente}>◷ {t.mamaEstado}</span>
                </span>
              </li>
              <li>
                <span className={e.inicial} style={{ background: "#2563C9" }} aria-hidden>{t.yo[0]}</span>
                <span className={e.quien}>
                  <b>{t.yo}</b>
                  <span className={e.suave}>{t.yoEstado}</span>
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className={e.seccion}>
          <h2>{t.preguntasTitulo}</h2>
          <dl className={e.preguntas}>
            {t.preguntas.map((q, i) => (
              <div key={q.p} className={estados[i]}>
                <dt>{q.p}</dt>
                <dd>{q.r}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${e.seccion} ${e.abuelo}`}>
          <div>
            <h2>{t.abueloTitulo}</h2>
            <p>{t.abueloTexto}</p>
          </div>
          <div className={e.botones} aria-hidden>
            <span className={e.bAzul}>{t.botones[0]}</span>
            <span className={e.bVerde}>{t.botones[1]}</span>
            <span className={e.bRojo}>{t.botones[2]}</span>
          </div>
        </section>

        <section className={e.seccion}>
          <h2>{t.familiaTitulo}</h2>
          <ul className={e.lista}>
            {t.familia.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </section>

        <section className={e.seccion}>
          <h2>{t.noTitulo}</h2>
          <ul className={`${e.lista} ${e.no}`}>
            {t.no.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </section>
      </main>

      <footer className={e.pie}>
        <p className={e.medico}>{t.medico}</p>
        <p>
          <a href={`/cuida/privacidad?l=${idioma}`}>{t.privacidad}</a>{" · "}
          <a href={`/cuida/terminos?l=${idioma}`}>{t.terminos}</a>
        </p>
        <p className={e.suave}>{t.hecho}</p>
      </footer>
    </div>
  );
}
