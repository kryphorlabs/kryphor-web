import { Nunito } from "next/font/google";

/** La letra de Maru (la misma de la app). */
export const nunito = Nunito({ subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext", "vietnamese"], weight: ["600", "700", "800", "900"], variable: "--fuente-maru" });
