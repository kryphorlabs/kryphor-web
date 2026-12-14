"use client";
import { useEffect } from "react";

/** La app abre esta página con ?l=<idioma>: lleva a esa versión (o a la inglesa si no está traducida). */
export default function IrAlIdioma() {
  useEffect(() => {
    if (location.hash) return;
    const pedido = (new URLSearchParams(location.search).get("l") ?? navigator.language ?? "").slice(0, 2).toLowerCase();
    if (pedido === "es") return;
    const ancla = ["en", "pt"].includes(pedido) ? pedido : "en";
    document.getElementById(ancla)?.scrollIntoView();
  }, []);
  return null;
}
