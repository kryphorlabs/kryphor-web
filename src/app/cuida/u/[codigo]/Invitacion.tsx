"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SelectorIdioma, useIdiomaCuida } from "../../idioma";
import { intentoAbrirCuida, playConCodigo } from "../../textos";
import e from "../../cuida.module.css";

/**
 * Adonde lleva el QR de "Conectar el celular de…" o "Invitar a la familia".
 * En Android abre Maru Cuida con el código ya escrito; si no está, lleva a Google Play.
 */
export default function Invitacion({ codigo }: { codigo: string }) {
  const { idioma, t, cambiar } = useIdiomaCuida();
  const [android, setAndroid] = useState(false);
  useEffect(() => {
    const es = /android/i.test(navigator.userAgent);
    setAndroid(es);
    if (es && codigo) window.location.href = intentoAbrirCuida(codigo);
  }, [codigo]);

  return (
    <div className={e.pagina}>
      <main className={e.invitacion}>
        <SelectorIdioma idioma={idioma} cambiar={cambiar} className={e.idioma} />
        <div className={e.caja}>
          <Image src="/cuida/icono.png" alt="Maru Cuida" width={88} height={88} priority />
          {codigo ? (
            <>
              <h1>{t.invitaron}</h1>
              <span className={e.etiqueta}>{t.codigoDe}</span>
              <p className={e.codigo} aria-label={`${t.codigoDe} ${codigo.split("").join(" ")}`}>
                {codigo.slice(0, 3)} {codigo.slice(3)}
              </p>
              {android ? (
                <>
                  <a className={e.principal} href={intentoAbrirCuida(codigo)}>{t.abrir}</a>
                  <a className={e.secundario} href={playConCodigo(codigo)}>{t.instalar}</a>
                  <p>{t.despues}</p>
                </>
              ) : (
                <>
                  <p>{t.soloAndroid}</p>
                  <a className={e.secundario} href={playConCodigo(codigo)}>{t.instalar}</a>
                </>
              )}
              <p className={e.etiqueta}>{t.vence}</p>
            </>
          ) : (
            <>
              <h1>{t.sinCodigo}</h1>
              <a className={e.secundario} href={`/cuida?l=${idioma}`}>Maru Cuida</a>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
