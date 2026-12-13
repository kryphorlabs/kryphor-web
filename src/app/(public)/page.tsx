import type { Metadata } from "next";
import GrupoHeroSection from "@/components/sections/GrupoHeroSection";
import GrupoEmpresasSection from "@/components/sections/GrupoEmpresasSection";
import MaruFranjaSection from "@/components/sections/MaruFranjaSection";
import GrupoValoresSection from "@/components/sections/GrupoValoresSection";
import GrupoCtaSection from "@/components/sections/GrupoCtaSection";
import { GESTIONES_VISIBLE } from "@/data/gestiones";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <GrupoHeroSection />
      <GrupoEmpresasSection />
      <MaruFranjaSection />
      {/* Los valores y especialidades solo tienen sentido con las dos empresas a la vista */}
      {GESTIONES_VISIBLE && <GrupoValoresSection />}
      <GrupoCtaSection />
    </>
  );
}
