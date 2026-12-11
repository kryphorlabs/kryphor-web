"use client";
/**
 * La sala de Maru en un televisor (estilo Kahoot): el código en gemas grandes y el QR
 * mientras la gente entra; durante el juego, quién ya terminó; al final, el podio.
 * Todo se maneja desde el celular de quien creó la sala: esta pantalla solo muestra.
 */
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { enlaceSala, escucharSala, NOMBRES_JUEGO, podio, urlBandera, type Sala } from "@/lib/maruSala";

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

function Qr({ texto }: { texto: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    QRCode.toString(texto, { type: "svg", margin: 1, color: { dark: "#2B0614", light: "#FFFFFF" } }).then(setSvg).catch(() => setSvg(""));
  }, [texto]);
  return <div className={estilos.qr} role="img" aria-label="Código QR para entrar a la sala" dangerouslySetInnerHTML={{ __html: svg }} />;
}

export default function PantallaTv({ codigo }: { codigo: string }) {
  const [sala, setSala] = useState<Sala | null | undefined>(undefined);

  useEffect(() => {
    let quitar: (() => void) | null = null;
    let vivo = true;
    escucharSala(codigo, (s) => vivo && setSala(s))
      .then((q) => (vivo ? (quitar = q) : q()))
      .catch(() => vivo && setSala(null));
    return () => { vivo = false; quitar?.(); };
  }, [codigo]);

  if (sala === undefined) return <main className={estilos.pantalla}><p className={estilos.aviso}>Buscando la sala {codigo}…</p></main>;
  if (sala === null) {
    return (
      <main className={estilos.pantalla}>
        <p className={estilos.aviso}>La sala {codigo} no existe o ya se cerró.</p>
        <a className={estilos.otraSala} href="/maru/sala">Ver otra sala</a>
      </main>
    );
  }

  const juego = NOMBRES_JUEGO[sala.juego] ?? "Maru";
  const modo = sala.modo === "grupo" ? "en grupo" : "en pareja";
  const terminaron = new Set(sala.resultados.map((r) => r.uid));

  return (
    <main className={estilos.pantalla}>
      <header className={estilos.cabeza}>
        <span className={estilos.marca}>
          <svg viewBox="0 0 100 90" aria-hidden><polygon points="20,8 80,8 98,32 50,88 2,32" fill="#E8457A" /><polygon points="2,32 98,32 50,88" fill="#C8174F" /></svg>
          Maru
        </span>
        <span className={estilos.juego}>{juego} {modo}</span>
      </header>

      {sala.estado === "esperando" && (
        <section className={estilos.espera}>
          <div className={estilos.entrar}>
            <h1 className={estilos.titulo}>Entra con este código</h1>
            <div className={estilos.codigo} aria-label={`Código ${codigo}`}>
              {codigo.slice(0, 3).split("").map((d, i) => <Gema key={`a${i}`} digito={d} />)}
              <span className={estilos.separador} />
              {codigo.slice(3).split("").map((d, i) => <Gema key={`b${i}`} digito={d} />)}
            </div>
            <p className={estilos.como}>En Maru, toca <b>Tengo un código</b>, o escanea el QR con la cámara.</p>
          </div>
          <div className={estilos.lado}>
            <Qr texto={enlaceSala(codigo)} />
            <p className={estilos.qrTexto}>Sin Maru, el QR lleva a descargarla y luego entra solo.</p>
          </div>
        </section>
      )}

      {(sala.estado === "jugando" || sala.estado === "stop") && (
        <section className={estilos.juegoEnCurso}>
          {sala.juego === "stop" && sala.letra
            ? <div className={estilos.letraGrande}><Gema digito={sala.letra} /><h1 className={estilos.titulo}>Todas con la {sala.letra}</h1></div>
            : <h1 className={estilos.titulo}>¡A jugar! Gana quien termine primero</h1>}
          <p className={estilos.como}>{sala.estado === "stop" ? "¡Stop! Esperando los últimos resultados…" : `Ya terminaron ${terminaron.size} de ${sala.jugadores.length}`}</p>
        </section>
      )}

      {(sala.estado === "terminada" || sala.resultados.length === sala.jugadores.length) && sala.estado !== "esperando" && (
        <Podio sala={sala} />
      )}

      {sala.estado !== "terminada" && (
        <ul className={estilos.jugadores} aria-label="Jugadores">
          {sala.jugadores.map((j) => (
            <li key={j.uid} className={`${estilos.jugador} ${terminaron.has(j.uid) ? estilos.listo : ""}`}>
              <Bandera pais={j.c} className={estilos.bandera} />
              {j.n}
              {terminaron.has(j.uid) && <span aria-label="terminó"> ✓</span>}
            </li>
          ))}
          {sala.jugadores.length < 2 && sala.estado === "esperando" && <li className={estilos.vacio}>Esperando jugadores</li>}
        </ul>
      )}
    </main>
  );
}

function Podio({ sala }: { sala: Sala }) {
  const lista = podio(sala);
  const valor = (i: number) => {
    const r = lista[i]?.resultado;
    if (!r) return "";
    return sala.juego === "stop" ? `${r.p ?? 0} puntos` : `${r.s ?? 0} segundos`;
  };
  const escalones = [1, 0, 2].filter((i) => lista[i]);
  return (
    <section className={estilos.podioCaja}>
      <h1 className={estilos.titulo}>{lista[0] ? `¡Ganó ${lista[0].jugador.n}!` : "Resultados"}</h1>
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
            <li key={x.jugador.uid}><Bandera pais={x.jugador.c} className={estilos.banderaChica} /> {x.jugador.n} <span>{x.resultado ? (sala.juego === "stop" ? x.resultado.p : `${x.resultado.s} s`) : "jugando"}</span></li>
          ))}
        </ol>
      )}
    </section>
  );
}
