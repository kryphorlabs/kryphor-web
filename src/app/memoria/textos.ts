import T from "./textos.json";

// Textos sacados de la app (mi-devocionario/src/memoria/textos.ts). Si cambian allá, se vuelven a sacar.
export type IdiomaMemoria = keyof typeof T;
export type Textos = (typeof T)["es"];
export const TEXTOS = T as Record<IdiomaMemoria, Textos>;
export const IDIOMAS = Object.keys(T) as IdiomaMemoria[];
export const NOMBRE_IDIOMA: Record<IdiomaMemoria, string> = {
  es: "Español", en: "English", pt: "Português", fr: "Français", la: "Latina", it: "Italiano", de: "Deutsch", pl: "Polski", ro: "Română",
  nl: "Nederlands", hr: "Hrvatski", cs: "Čeština", sk: "Slovenčina", hu: "Magyar", uk: "Українська", ca: "Català", ar: "العربية",
};

export const elegirIdioma = (opciones: (string | null | undefined)[]): IdiomaMemoria => {
  for (const o of opciones) {
    const c = o?.slice(0, 2).toLowerCase() as IdiomaMemoria;
    if (c && c in T) return c;
  }
  return "es";
};

/** Pone el nombre y escoge la forma de hombre o mujer. */
export const conNombre = (texto: string, nombre: string, genero: "m" | "f") =>
  texto.replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, m, f) => (genero === "f" ? f : m)).split("{n}").join(nombre);
