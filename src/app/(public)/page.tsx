import type { Metadata } from "next";
import GrupoHeroSection from "@/components/sections/GrupoHeroSection";
import GrupoEmpresasSection from "@/components/sections/GrupoEmpresasSection";
import MaruFranjaSection from "@/components/sections/MaruFranjaSection";
import GrupoValoresSection from "@/components/sections/GrupoValoresSection";
import GrupoCtaSection from "@/components/sections/GrupoCtaSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <GrupoHeroSection />
      <GrupoEmpresasSection />
      <MaruFranjaSection />
      <GrupoValoresSection />
      <GrupoCtaSection />
    </>
  );
}
