"use client";
/**
 * La casa de Maru en kryphorlabs.com: su propio espacio, con sus colores y en los 13
 * idiomas de la app. Bloques de color en vez del estilo sobrio del resto del sitio:
 * rubí (portada con el tablero de los 19 juegos), sol (jugar juntos), vino (el
 * televisor), hoja (el ratito de cada día).
 */
import Gema from "./Gema";
import { SelectorIdioma, useIdiomaMaru } from "./idioma";
import { IDIOMAS_MARU, JUEGOS_MARU, JUEGOS_EN_SALA, NOMBRE_IDIOMA, type IdiomaMaru, type JuegoMaru } from "./textos";
import e from "./pagina.module.css";

const PLAY = "https://play.google.com/store/apps/details?id=com.marumente.app";
const APOYO = "https://www.paypal.com/ncp/payment/2TQ9CQ5XBYJBC";

/** El color de cada juego en la pantalla de inicio de la app. */
const COLOR: Record<JuegoMaru, string> = {
  parejas: "#FDE2E4", encuentra: "#E2ECFD", falta: "#FFF0D6", calculo: "#E4F5E9", sopa: "#F1E6FB", botellas: "#DFF4F7",
  triangulos: "#FCEFD9", parqueo: "#FCE1E1", melodia: "#FDE8F1", diferencias: "#E6F2E1", sombra: "#ECE7F7",
  rompecabezas: "#E3F1FA", laberinto: "#E5F4DC", sudoku: "#FDF3D6", ordena: "#FDEBD3", stop: "#FFE4D6",
  ajedrez: "#EFE3D0", flores: "#E3F4DA", solitario: "#DDEFE3",
};

/** Hay capturas de la app en estos idiomas; los demás ven las de inglés. */
const CON_CAPTURAS: IdiomaMaru[] = ["es", "en", "pt", "fr", "de", "it"];

function Celular({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`${e.celular} ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={540} height={1126} loading="lazy" decoding="async" />
    </div>
  );
}

export default function PaginaMaru() {
  const { idioma, t, cambiar } = useIdiomaMaru();
  const capturas = `/maru/capturas/${CON_CAPTURAS.includes(idioma) ? idioma : "en"}`;

  return (
    <div className={e.raiz}>
      {/* Portada: rubí, con el tablero de juegos tal como se ve en la app */}
      <section className={e.portada}>
        <header className={e.cabeza}>
          <a href="/maru" className={e.marca}><Gema className={e.marcaGema} />Maru</a>
          <div className={e.cabezaDerecha}>
            <SelectorIdioma idioma={idioma} cambiar={cambiar} className={e.idioma} />
            <a href={PLAY} className={e.botonChico} target="_blank" rel="noopener noreferrer">Google Play</a>
          </div>
        </header>

        <div className={e.portadaCuerpo}>
          <div className={e.portadaTexto}>
            <h1 className={e.titular}>{t.subtitulo}</h1>
            <p className={e.entrada}>{t.heroTexto}</p>
            <a href={PLAY} className={e.botonPlay} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden><path d="M4 2.5v19l10-9.5L4 2.5Zm11.4 10.8L5.9 22l11.8-6.6-2.3-2.1Zm0-2.6 2.3-2.1L5.9 2l9.5 8.7ZM19 9.3l-2.6 2.6 2.6 2.4 2.5-1.4c.7-.4.7-1.4 0-1.8L19 9.3Z" /></svg>
              {t.play}
            </a>
          </div>

          <ul className={e.tablero} aria-label={t.todosLosJuegos}>
            {JUEGOS_MARU.map((j, i) => (
              <li key={j} className={e.ficha} style={{ background: COLOR[j], animationDelay: `${120 + i * 45}ms` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/maru/juegos/${j}.webp`} alt="" width={64} height={64} />
                <span lang={idioma}>{t.juegos[j]}</span>
                {JUEGOS_EN_SALA.includes(j) && <i className={e.fichaJuntos} title={t.salaJugarJuntos} aria-label={t.salaJugarJuntos}>👥</i>}
              </li>
            ))}
            <li className={`${e.ficha} ${e.fichaMaru}`} style={{ animationDelay: `${120 + 19 * 45}ms` }} aria-hidden>
              <Gema className={e.fichaGema} />
            </li>
          </ul>
        </div>
      </section>

      {/* Jugar juntos: el paso a paso real de una sala */}
      <section className={e.juntos}>
        <div className={e.juntosTexto}>
          <h2 className={e.h2}>{t.salaJugarJuntos}</h2>
          <p className={e.parrafo}>{t.juntosTexto}</p>
          <ol className={e.pasos}>
            <li>{t.paso1}</li>
            <li>{t.paso2}</li>
            <li>{t.paso3}</li>
          </ol>
          <p className={e.modos}><b>👫 {t.salaEnPareja}</b> {t.salaParejaTexto}</p>
          <p className={e.modos}><b>🏆 {t.salaEnGrupo}</b> {t.salaGrupoTexto}</p>
        </div>
        <div className={e.juntosCelulares}>
          <Celular src={`${capturas}/codigo.webp`} alt={t.altCodigo} className={e.celularAtras} />
          <Celular src={`${capturas}/podio.webp`} alt={t.altPodio} className={e.celularAdelante} />
        </div>
      </section>

      {/* El televisor */}
      <section className={e.tele}>
        <div className={e.teleMarco} aria-hidden>
          <div className={e.telePantalla}>
            <span className={e.teleTitulo}>{t.entraCodigo}</span>
            <span className={e.teleCodigo}>{"763625".split("").map((d, i) => <span key={i} className={e.teleGema}>{d}</span>)}</span>
          </div>
          <span className={e.telePata} />
        </div>
        <div className={e.teleTexto}>
          <h2 className={e.h2}>{t.teleTitulo}</h2>
          <p className={e.parrafo}>{t.teleTexto}</p>
          <a href="/maru/sala" className={e.botonClaro}>{t.teleBoton}</a>
        </div>
      </section>

      {/* El ratito de cada día */}
      <section className={e.dia}>
        <Celular src={`${capturas}/juego.webp`} alt={t.juegos.sopa} className={e.celularDia} />
        <div>
          <h2 className={e.h2}>{t.ejercicioHoy}</h2>
          <p className={e.parrafo}>{t.diaTexto}</p>
          <ul className={e.hechos}>
            <li>{t.f1}</li>
            <li>{t.f2}</li>
            <li>{t.f3}</li>
          </ul>
        </div>
      </section>

      {/* Idiomas: cada uno en su lengua; al tocarlo, la página cambia */}
      <section className={e.idiomas}>
        <h2 className={e.h2}>{t.idiomasTitulo}</h2>
        <ul className={e.listaIdiomas}>
          {IDIOMAS_MARU.map((i) => (
            <li key={i}>
              <button type="button" lang={i} aria-pressed={i === idioma} onClick={() => cambiar(i)}>{NOMBRE_IDIOMA[i]}</button>
            </li>
          ))}
        </ul>
        <a href={PLAY} className={e.botonPlay} target="_blank" rel="noopener noreferrer">{t.play}</a>
      </section>

      <footer className={e.pie}>
        <p className={e.apoyo}>{t.apoyoTexto} <a href={APOYO} target="_blank" rel="noopener noreferrer">{t.apoyoBoton} 💖</a></p>
        <p className={e.pieLinea}>
          <span>{t.hechoPor}</span>
          <a href="/">Kryphor Labs</a>
          <a href="/privacy/maru">{t.privacidad}</a>
        </p>
      </footer>
    </div>
  );
}
