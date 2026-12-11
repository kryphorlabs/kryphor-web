"use client";
/**
 * Salas de Maru (jugar en pareja o en grupo) vistas desde kryphorlabs.com: la pantalla
 * grande de un televisor y la página a la que lleva el QR. Solo lee (entrada anónima):
 * lo que se escribe lo hace la app. Son los datos públicos del proyecto de Firebase de
 * Maru; la seguridad la dan sus reglas.
 */
import { initializeApp, getApps } from "firebase/app";
import { connectAuthEmulator, getAuth, signInAnonymously } from "firebase/auth";
import { connectDatabaseEmulator, getDatabase, onValue, ref } from "firebase/database";

const FIREBASE = {
  apiKey: "AIzaSyDlu4Yc8RWAwtdpEEGhOR4za3qsVE8dpxQ",
  authDomain: "maru-cd6a7.firebaseapp.com",
  projectId: "maru-cd6a7",
  databaseURL: "https://maru-cd6a7-default-rtdb.firebaseio.com",
};

export const PLAY_MARU = "https://play.google.com/store/apps/details?id=com.marumente.app";

/** Al instalar desde este enlace, Maru entra sola a la sala (Play le pasa el código). */
export const playConSala = (codigo: string) => `${PLAY_MARU}&referrer=${encodeURIComponent(`sala=${codigo}`)}`;

/** Abre Maru en la sala si está instalada; si no, Google Play (Android). */
export const intentoAbrirMaru = (codigo: string) =>
  `intent://sala/${codigo}#Intent;scheme=maru;package=com.marumente.app;S.browser_fallback_url=${encodeURIComponent(playConSala(codigo))};end`;

export const enlaceSala = (codigo: string) => `https://kryphorlabs.com/maru/s/${codigo}`;

export interface Jugador { uid: string; n: string; c?: string }
export interface Resultado { uid: string; p?: number; s?: number; fin: number }
export interface Sala {
  juego: string;
  modo: "pareja" | "grupo";
  estado: "esperando" | "jugando" | "stop" | "terminada";
  letra?: string;
  inicio?: number;
  jugadores: Jugador[];
  resultados: Resultado[];
}

export const NOMBRES_JUEGO: Record<string, string> = {
  stop: "Stop Maru", sopa: "Sopa de letras", ordena: "Ordena las letras", sudoku: "Sudoku",
  calculo: "Pequeñas cuentas", botellas: "Botellas de colores", parqueo: "Saca el carro", laberinto: "Laberinto",
};

/** Pruebas en este computador: ?emu=1 en localhost usa el emulador de Firebase. */
const usarEmulador = () => typeof window !== "undefined" && location.hostname === "localhost" && location.search.includes("emu=1");

function app() {
  const ya = getApps()[0];
  if (ya) return ya;
  const nueva = initializeApp(usarEmulador() ? { ...FIREBASE, projectId: "demo-maru", databaseURL: "http://127.0.0.1:9000?ns=demo-maru" } : FIREBASE);
  if (usarEmulador()) {
    connectAuthEmulator(getAuth(nueva), "http://127.0.0.1:9099", { disableWarnings: true });
    connectDatabaseEmulator(getDatabase(nueva), "127.0.0.1", 9000);
  }
  return nueva;
}

/** Escucha una sala en vivo. Devuelve cómo dejar de escuchar. */
export async function escucharSala(codigo: string, alCambiar: (s: Sala | null) => void): Promise<() => void> {
  const auth = getAuth(app());
  if (!auth.currentUser) await signInAnonymously(auth);
  return onValue(ref(getDatabase(app()), `salas/${codigo}`), (f) => {
    const v = f.val();
    if (!v?.juego) return alCambiar(null);
    alCambiar({
      juego: v.juego,
      modo: v.modo,
      estado: v.estado,
      letra: v.letra,
      inicio: v.inicio,
      jugadores: Object.entries(v.jugadores ?? {}).map(([uid, j]) => ({ uid, ...(j as { n: string; c?: string }) })),
      resultados: Object.entries(v.resultados ?? {}).map(([uid, r]) => ({ uid, ...(r as { p?: number; s?: number; fin: number }) })),
    });
  }, () => alCambiar(null));
}

/** Podio: Stop por puntos; los demás, quien terminó primero. Los que no han terminado, al final. */
export function podio(s: Sala) {
  const res = new Map(s.resultados.map((r) => [r.uid, r]));
  const lista = s.jugadores.map((j) => ({ jugador: j, resultado: res.get(j.uid) }));
  lista.sort((a, b) => {
    if (!a.resultado || !b.resultado) return a.resultado ? -1 : b.resultado ? 1 : 0;
    if (s.juego === "stop") return (b.resultado.p ?? 0) - (a.resultado.p ?? 0) || a.resultado.fin - b.resultado.fin;
    return (a.resultado.s ?? 1e9) - (b.resultado.s ?? 1e9) || a.resultado.fin - b.resultado.fin;
  });
  return lista;
}

/** Bandera como imagen (en Windows las banderas emoji salen como letras). */
export const urlBandera = (pais?: string) => (pais && /^[A-Z]{2}$/.test(pais) ? `https://flagcdn.com/w80/${pais.toLowerCase()}.png` : "");

/** CO → 🇨🇴 */
export const bandera = (pais?: string) =>
  pais && /^[A-Z]{2}$/.test(pais) ? String.fromCodePoint(...[...pais].map((l) => 0x1f1e6 + l.charCodeAt(0) - 65)) : "🙂";
