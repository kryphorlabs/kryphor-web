import { Atkinson_Hyperlegible } from "next/font/google";

/** La letra de Maru Cuida (la misma de la app): hecha para leerse bien con baja visión. */
export const atkinson = Atkinson_Hyperlegible({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--fuente-cuida" });
