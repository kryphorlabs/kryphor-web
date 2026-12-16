"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";

/** Anuncios de Google, menos donde no van: las páginas de luto y Maru Cuida (que promete no tenerlos). */
const SIN_ANUNCIOS = ["/memoria", "/cuida"];

export default function Publicidad() {
  const ruta = usePathname() ?? "";
  if (SIN_ANUNCIOS.some((r) => ruta === r || ruta.startsWith(`${r}/`))) return null;
  return (
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5185495129250136"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
