/**
 * Portada del grupo: el nombre grande y una frase clara. Sin adornos: el color lo ponen
 * las tarjetas de abajo (Labs y Maru), que son las puertas reales.
 */
export default function GrupoHeroSection() {
  return (
    <div className="pt-36 pb-14 sm:pt-44 sm:pb-16 bg-white">
      <div className="kl-container max-w-6xl">
        <h1 className="font-inter font-semibold tracking-[-0.05em] text-slate-900" style={{ fontSize: "clamp(56px, 10vw, 132px)", lineHeight: 0.92 }}>
          Kryphor
        </h1>
        <p className="font-inter font-medium tracking-[-0.02em] text-slate-900 mt-5 max-w-3xl" style={{ fontSize: "clamp(24px, 3.2vw, 40px)", lineHeight: 1.15 }}>
          Grupo de soluciones integrales del Quindío.
        </p>
        <p className="font-inter text-slate-600 max-w-2xl mt-5" style={{ fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: 1.6 }}>
          Hacemos software a la medida para negocios y tenemos apps propias en Google Play: Mi Devocionario y Maru.
        </p>
      </div>
    </div>
  );
}
