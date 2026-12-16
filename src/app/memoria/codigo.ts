// Código de un recuerdo: 8 letras y números. Es largo a propósito (cientos de miles de millones de
// combinaciones): nadie puede llegar por casualidad a las palabras de otra familia. Sin vocales ni
// caracteres que se confundan (0/O, 1/I/L).
const LETRAS = 'BCDFGHJKMNPQRSTVWXZ23456789';

export const nuevoCodigo = () => Array.from({ length: 8 }, () => LETRAS[Math.floor(Math.random() * LETRAS.length)]).join('');
export const limpiarCodigo = (c?: string | null) => (c ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
export const formatoCodigo = (c: string) => (c.length > 4 ? `${c.slice(0, 4)} ${c.slice(4)}` : c);
export const codigoValido = (c: string) => /^[B-DF-HJKMNP-TV-XZ2-9]{8}$/.test(c);

/** Código dentro de un enlace: …/memoria/ABCD2345 o midevocionario://memoria/ABCD2345 */
export function codigoDeMemoriaEnEnlace(enlace: string): string {
  const m = enlace.match(/memoria(?:\/|\?codigo=)([A-Za-z0-9]{8})(?![A-Za-z0-9])/);
  const c = m ? m[1].toUpperCase() : '';
  return codigoValido(c) ? c : '';
}

/** Enlace para dejar unas palabras desde cualquier celular, sin descargar la app. */
export const enlaceMemoria = (codigo: string, idioma: string) => `https://kryphorlabs.com/memoria/${codigo}?l=${idioma}`;
