// El nombre siempre cabe dentro de las flores: se parte en renglones por palabras y se escoge el
// tamaño de letra más grande que no toque los pétalos. Corto queda grande y centrado; largo, más
// pequeño y en varios renglones. (La página web usa esta misma cuenta.)
export const MAX_NOMBRE = 40;

const anchoLetra = (c: string) =>
  /[iljtf.,'’I ]/.test(c) ? 0.34 : /[а-яіїєґ]/.test(c) ? (/[жмшщюф]/.test(c) ? 0.9 : 0.66) : /[А-ЯІЇЄҐ]/.test(c) ? 0.92 : /[mwMWŽШЩЖЮ]/.test(c) ? 0.95 : c !== c.toLowerCase() ? 0.74 : 0.55;
// los apellidos con guion también se pueden partir en el guion
const unir = (p: string[]) => p.join(' ').replace(/- /g, '-');
const largo = (t: string) => [...t].reduce((s, c) => s + anchoLetra(c), 0);

// reparte las palabras en n renglones lo más parejos posible
function repartir(palabras: string[], n: number): string[] {
  if (n === 1) return [unir(palabras)];
  let mejor: string[] = [], menor = Infinity;
  for (let i = 1; i <= palabras.length - n + 1; i++) {
    const r = [unir(palabras.slice(0, i)), ...repartir(palabras.slice(i), n - 1)];
    const m = Math.max(...r.map(largo));
    if (m < menor) { menor = m; mejor = r; }
  }
  return mejor;
}

export function ajustarNombre(nombre: string, ancho: number, alto: number, maximo: number): { renglones: string[]; tamano: number } {
  const palabras = nombre.trim().replace(/-(?=\S)/g, '- ').split(/\s+/).filter(Boolean).slice(0, 8);
  if (!palabras.length) return { renglones: [''], tamano: maximo };
  let mejor = { renglones: [nombre], tamano: 0 };
  for (let n = 1; n <= Math.min(4, palabras.length); n++) {
    const renglones = repartir(palabras, n);
    const tamano = Math.min(maximo, ancho / Math.max(...renglones.map(largo)), alto / (n * 1.2));
    if (tamano > mejor.tamano + 0.5) mejor = { renglones, tamano };
  }
  return mejor;
}
