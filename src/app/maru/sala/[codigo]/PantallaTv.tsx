"use client";
/**
 * La sala de Maru en un televisor (estilo Kahoot): el código en gemas grandes y el QR
 * mientras la gente entra; durante el juego, quién ya terminó; al final, el podio.
 * Todo se maneja desde el celular de quien creó la sala: esta pantalla solo muestra.
 */
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { enlaceSala, escucharSala, podio, urlBandera, type Sala } from "@/lib/maruSala";
import { useIdiomaMaru, SelectorIdioma } from "../../idioma";
import { llenar, TEXTOS, type JuegoMaru } from "../../textos";

type Textos = (typeof TEXTOS)["es"];

/** La bandera del país del jugador (o una carita si no se sabe). */
function Bandera({ pais, className }: { pais?: string; className?: string }) {
  const url = urlBandera(pais);
  // eslint-disable-next-line @next/next/no-img-element
  return url ? <img className={className} src={url} alt={pais} /> : <span className={className} aria-hidden>🙂</span>;
}
import estilos from "./tv.module.css";

function Gema({ digito }: { digito: string }) {
  return (
    <span className={estilos.gema}>
      <svg viewBox="0 0 100 110" aria-hidden className={estilos.gemaFondo}>
        <polygon points="18,4 82,4 98,30 50,106 2,30" fill="#C8174F" />
        <polygon points="18,4 82,4 70,30 30,30" fill="#E8457A" />
        <polygon points="2,30 30,30 50,106" fill="#A3103F" />
        <polygon points="98,30 70,30 50,106" fill="#7C0A2F" />
        <polygon points="26,9 48,9 42,24 22,24" fill="#FFFFFF" opacity="0.45" />
      </svg>
      <span className={estilos.gemaDigito}>{digito}</span>
    </span>
  );
}

function Qr({ texto, etiqueta }: { texto: string; etiqueta: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    QRCode.toString(texto, { type: "svg", margin: 1, color: { dark: "#2B0614", light: "#FFFFFF" } }).then(setSvg).catch(() => setSvg(""));
  }, [texto]);
  return <div className={estilos.qr} role="img" aria-label={etiqueta} dangerouslySetInnerHTML={{ __html: svg }} />;
}

export default function PantallaTv({ codigo }: { codigo: string }) {
  const [sala, setSala] = useState<Sala | null | undefined>(undefined);
  // La pantalla habla el idioma de la sala (el de quien la creó), salvo que se cambie a mano.
  const { idioma, t, cambiar } = useIdiomaMaru(sala?.idioma);

  useEffect(() => {
    let quitar: (() => void) | null = null;
    let vivo = true;
    escucharSala(codigo, (s) => vivo && setSala(s))
      .then((q) => (vivo ? (quitar = q) : q()))
      .catch(() => vivo && setSala(null));
    return () => { vivo = false; quitar?.(); };
  }, [codigo]);

  if (sala === undefined) return <main className={estilos.pantalla}><p className={estilos.aviso}>{llenar(t.buscando, { c: codigo })}</p></main>;
  if (sala === null) {
    return (
      <main className={estilos.pantalla}>
        <p className={estilos.aviso}>{codigo} · {t.salaNoExiste}</p>
        <a className={estilos.otraSala} href="/maru/sala">{t.verOtra}</a>
      </main>
    );
  }

  const juego = t.juegos[sala.juego as JuegoMaru] ?? "Maru";
  const modo = sala.modo === "grupo" ? t.salaEnGrupo : t.salaEnPareja;
  const terminaron = new Set(sala.resultados.map((r) => r.uid));

  return (
    <main className={estilos.pantalla}>
      <header className={estilos.cabeza}>
        <span className={estilos.marca}>
          <svg viewBox="0 0 100 90" aria-hidden><polygon points="20,8 80,8 98,32 50,88 2,32" fill="#E8457A" /><polygon points="2,32 98,32 50,88" fill="#C8174F" /></svg>
          Maru
        </span>
        <span className={estilos.juego}>{juego} · {modo}</span>
        <SelectorIdioma idioma={idioma} cambiar={cambiar} className={estilos.idioma} />
      </header>

      {sala.estado === "esperando" && (
        <section className={estilos.espera}>
          <div className={estilos.entrar}>
            <h1 className={estilos.titulo}>{t.entraCodigo}</h1>
            <div className={estilos.codigo} aria-label={`${t.salaCodigo} ${codigo}`}>
              {codigo.slice(0, 3).split("").map((d, i) => <Gema key={`a${i}`} digito={d} />)}
              <span className={estilos.separador} />
              {codigo.slice(3).split("").map((d, i) => <Gema key={`b${i}`} digito={d} />)}
            </div>
            <p className={estilos.como}>{conNegrita(t.comoEntrar, t.salaTengoCodigo)}</p>
          </div>
          <div className={estilos.lado}>
            <Qr texto={enlaceSala(codigo)} etiqueta={`QR · ${t.salaCodigo} ${codigo}`} />
            <p className={estilos.qrTexto}>{t.qrSinMaru}</p>
          </div>
        </section>
      )}

      {(sala.estado === "jugando" || sala.estado === "stop") && (
        <section className={estilos.juegoEnCurso}>
          {sala.juego === "stop" && sala.letra
            ? <div className={estilos.letraGrande}><Gema digito={sala.letra} /><h1 className={estilos.titulo}>{llenar(t.todasCon, { l: sala.letra })}</h1></div>
            : <h1 className={estilos.titulo}>{t.aJugar}</h1>}
          <p className={estilos.como}>{sala.estado === "stop" ? t.stopEspera : llenar(t.terminaron, { a: terminaron.size, b: sala.jugadores.length })}</p>
        </section>
      )}

      {(sala.estado === "terminada" || sala.resultados.length === sala.jugadores.length) && sala.estado !== "esperando" && (
        <Podio sala={sala} t={t} />
      )}

      {sala.estado !== "terminada" && (
        <ul className={estilos.jugadores} aria-label={t.salaJugadores}>
          {sala.jugadores.map((j) => (
            <li key={j.uid} className={`${estilos.jugador} ${terminaron.has(j.uid) ? estilos.listo : ""}`}>
              <Bandera pais={j.c} className={estilos.bandera} />
              {j.n}
              {terminaron.has(j.uid) && <span aria-label={t.termino}> ✓</span>}
            </li>
          ))}
          {sala.jugadores.length < 2 && sala.estado === "esperando" && <li className={estilos.vacio}>{t.salaEsperandoGente}</li>}
        </ul>
      )}
    </main>
  );
}

/** «… toca {b} …» con el nombre del botón en negrita, como se ve en la app. */
function conNegrita(texto: string, boton: string) {
  const [antes, despues = ""] = texto.split("{b}");
  return <>{antes}<b>{boton}</b>{despues}</>;
}

function Podio({ sala, t }: { sala: Sala; t: Textos }) {
  const lista = podio(sala);
  const valor = (i: number) => {
    const r = lista[i]?.resultado;
    if (!r) return "";
    return sala.juego === "stop" ? llenar(t.puntos, { n: r.p ?? 0 }) : llenar(t.segundos, { n: r.s ?? 0 });
  };
  const escalones = [1, 0, 2].filter((i) => lista[i]);
  return (
    <section className={estilos.podioCaja}>
      <h1 className={estilos.titulo}>{lista[0] ? llenar(t.gano, { n: lista[0].jugador.n }) : t.salaResultados}</h1>
      <div className={estilos.podio}>
        {escalones.map((i) => (
          <div key={i} className={`${estilos.puesto} ${estilos[`p${i + 1}`]}`}>
            <Bandera pais={lista[i].jugador.c} className={estilos.banderaGrande} />
            <span className={estilos.nombrePodio}>{lista[i].jugador.n}</span>
            <span className={estilos.valor}>{valor(i)}</span>
            <div className={estilos.escalon}><span>{i + 1}</span></div>
          </div>
        ))}
      </div>
      {lista.length > 3 && (
        <ol className={estilos.resto} start={4}>
          {lista.slice(3).map((x) => (
            <li key={x.jugador.uid}><Bandera pais={x.jugador.c} className={estilos.banderaChica} /> {x.jugador.n} <span>{x.resultado ? (sala.juego === "stop" ? x.resultado.p : `${x.resultado.s} s`) : t.jugandoUno}</span></li>
          ))}
        </ol>
      )}
    </section>
  );
}
