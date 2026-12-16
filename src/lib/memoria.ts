"use client";
/**
 * "En su memoria" (Mi Devocionario) en kryphorlabs.com/memoria: leer y dejar palabras para
 * alguien que falleció, sin descargar la app. Entrada anónima; son los datos públicos del
 * proyecto de Firebase de la app y la seguridad la dan sus reglas.
 */
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { connectAuthEmulator, getAuth, signInAnonymously } from "firebase/auth";
import { connectDatabaseEmulator, get, getDatabase, onValue, ref, remove, serverTimestamp, set } from "firebase/database";

const FIREBASE = {
  apiKey: "AIzaSyB-h1jHhwdVXDJ-WL6eAiGqRr6KgLd-tyc",
  authDomain: "midevocionario.firebaseapp.com",
  projectId: "midevocionario",
  databaseURL: "https://midevocionario-default-rtdb.firebaseio.com",
};

const PAQUETE = "com.devocionario.app";
export const PLAY_DEVOCIONARIO = `https://play.google.com/store/apps/details?id=${PAQUETE}`;
/** Abre el recuerdo en la app si está instalada; si no, Google Play (Android). */
export const intentoAbrir = (codigo: string) =>
  `intent://memoria/${codigo}#Intent;scheme=midevocionario;package=${PAQUETE};S.browser_fallback_url=${encodeURIComponent(PLAY_DEVOCIONARIO)};end`;

export interface Memoria { nombre: string; genero: "m" | "f"; idioma: string; cerrada?: boolean }
export interface Palabra { id: string; de: string; texto: string; hora: number }
export const MAX_TEXTO = 600;
export const MAX_FIRMA = 60;
const MAX_POR_PERSONA = 10;
export const autor = (p: Palabra) => p.id.replace(/_\d$/, "");

/** Pruebas en este computador: ?emu=1 en localhost usa el emulador de Firebase. */
const usarEmulador = () => location.hostname === "localhost" && location.search.includes("emu=1");

let laApp: FirebaseApp | null = null;
function app() {
  if (laApp) return laApp;
  const emu = usarEmulador();
  laApp = getApps().find((a) => a.name === "memoria")
    ?? initializeApp(emu ? { ...FIREBASE, projectId: "demo-midevocionario", databaseURL: "http://127.0.0.1:9000?ns=demo-midevocionario-default-rtdb" } : FIREBASE, "memoria");
  if (emu) {
    connectAuthEmulator(getAuth(laApp), "http://127.0.0.1:9099", { disableWarnings: true });
    connectDatabaseEmulator(getDatabase(laApp), "127.0.0.1", 9000);
  }
  return laApp;
}

const conLimite = <T,>(p: Promise<T>, ms = 12000) =>
  Promise.race([p, new Promise<T>((_, no) => setTimeout(() => no(new Error("sin-red")), ms))]);

export async function entrar() {
  const auth = getAuth(app());
  await auth.authStateReady();
  if (!auth.currentUser) await conLimite(signInAnonymously(auth));
  return { uid: auth.currentUser!.uid, db: getDatabase(app()) };
}

/** Escucha el recuerdo y sus palabras en vivo. */
export async function escuchar(codigo: string, alMemoria: (m: Memoria | null) => void, alPalabras: (p: Palabra[]) => void, alFallar: () => void) {
  const { uid, db } = await entrar();
  const a = onValue(ref(db, `memorias/${codigo}`), (f) => alMemoria(f.val()), alFallar);
  const b = onValue(ref(db, `palabras/${codigo}`), (f) => alPalabras(
    Object.entries((f.val() ?? {}) as Record<string, Omit<Palabra, "id">>).map(([id, p]) => ({ id, ...p })).sort((x, y) => x.hora - y.hora),
  ), alFallar);
  return { uid, dejar: () => { a(); b(); } };
}

export async function enviar(codigo: string, de: string, texto: string): Promise<"lista" | "limite"> {
  const { uid, db } = await entrar();
  const ya = (await conLimite(get(ref(db, `palabras/${codigo}`)))).val() ?? {};
  const n = Array.from({ length: MAX_POR_PERSONA }, (_, i) => i).find((i) => !ya[`${uid}_${i}`]);
  if (n === undefined) return "limite";
  await conLimite(set(ref(db, `palabras/${codigo}/${uid}_${n}`), { de: de.trim().slice(0, MAX_FIRMA), texto: texto.trim().slice(0, MAX_TEXTO), hora: serverTimestamp() }));
  return "lista";
}

export async function quitar(codigo: string, id: string) {
  const { db } = await entrar();
  await conLimite(remove(ref(db, `palabras/${codigo}/${id}`)));
}

export async function reportar(codigo: string, id: string) {
  const { uid, db } = await entrar();
  await conLimite(set(ref(db, `reportes/${codigo}/${id}/${uid}`), serverTimestamp()));
}
