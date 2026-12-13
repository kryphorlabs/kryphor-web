import type { Metadata } from "next";
import { apps } from "@/data/apps";

export const metadata: Metadata = {
  title: "Apps",
  description: "Las apps de Kryphor Labs publicadas en Google Play: Mi Devocionario y Maru.",
  alternates: { canonical: "/apps" },
};

/**
 * Las apps publicadas, abiertas de una vez: ícono real, qué es, qué trae y dónde bajarla.
 * Regla del sitio: aquí solo aparecen las que ya están en Google Play.
 */
export default function AppsPage() {
  const publicadas = apps.filter((a) => a.status === "disponible");
  return (
    <div className="bg-white">
      <div className="kl-container max-w-5xl pt-36 pb-12 sm:pt-44">
        <h1 className="font-inter font-semibold tracking-[-0.04em] text-slate-900" style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1 }}>
          Nuestras apps
        </h1>
        <p className="font-inter text-slate-600 mt-5 max-w-xl" style={{ fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: 1.6 }}>
          Gratis en Google Play. Una app aparece aquí solo cuando ya está publicada y funcionando.
        </p>
      </div>

      <ul className="kl-container max-w-5xl pb-28 grid gap-6">
        {publicadas.map((app) => (
          <li key={app.id} className="rounded-[1.75rem] p-7 sm:p-10 grid sm:grid-cols-[112px_1fr] gap-7 items-start"
            style={{ background: `color-mix(in srgb, ${app.color} 9%, #fff)` }}>
            {app.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={app.logo} alt={`Ícono de ${app.name}`} width={112} height={112} className="w-20 sm:w-28 h-auto rounded-[1.6rem] shadow-[0_14px_30px_-14px_rgba(15,23,42,0.45)]" />
            )}
            <div>
              <h2 className="font-inter font-semibold tracking-[-0.03em] text-slate-900" style={{ fontSize: "clamp(28px, 3vw, 38px)", lineHeight: 1.1 }}>
                {app.name}
              </h2>
              <p className="font-inter text-lg text-slate-700 mt-2">{app.tagline}</p>
              <p className="font-inter text-[16px] text-slate-600 mt-4 max-w-2xl" style={{ lineHeight: 1.7 }}>{app.description}</p>
              <ul className="flex flex-wrap gap-2 mt-6">
                {app.features.map((f) => (
                  <li key={f} className="font-inter text-sm font-medium text-slate-700 bg-white rounded-full px-3.5 py-1.5 border border-slate-200">{f}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 mt-8">
                {app.pagina && (
                  <a href={app.pagina} className="inline-flex items-center rounded-full px-6 py-3 font-inter font-semibold text-white" style={{ background: `color-mix(in srgb, ${app.color} 72%, #000)` }}>
                    Conocer {app.name}
                  </a>
                )}
                {app.playStoreUrl && (
                  <a href={app.playStoreUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full px-6 py-3 font-inter font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-900">
                    Abrir en Google Play
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
