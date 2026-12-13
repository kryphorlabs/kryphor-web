import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Kryphor es un grupo pequeño del Quindío que hace software a la medida y apps propias como Mi Devocionario y Maru.",
  alternates: { canonical: "/about" },
};

/** Lo hecho hasta hoy, con datos que se pueden comprobar. */
const HECHO = [
  { nombre: "Mi Devocionario", texto: "App de oración católica en 17 idiomas, en Google Play.", href: "/apps/mi-devocionario" },
  { nombre: "Maru", texto: "19 juegos para la mente en 13 idiomas, para jugar solo o en familia.", href: "/maru" },
  { nombre: "Anturi Multiservicios", texto: "Plataforma de afiliaciones y liquidaciones, en uso todos los días.", href: "https://www.anturimultiservicios.com" },
  { nombre: "TecniHogar del Eje", texto: "Sitio con agenda de visitas y panel para el dueño.", href: "https://tecnihogardeleje.com.co" },
];

/** Cómo decidimos, dicho en concreto. */
const CRITERIOS = [
  { titulo: "Primero quien menos sabe de tecnología", texto: "Letra grande, botones amplios y palabras sencillas. Si un abuelo lo entiende, lo entiende cualquiera." },
  { titulo: "Los datos son de cada persona", texto: "Pedimos solo lo necesario y cumplimos la Ley 1581 de 2012 de protección de datos personales." },
  { titulo: "Se publica cuando funciona", texto: "Una app aparece en este sitio solo cuando ya está en Google Play y la gente la está usando." },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="kl-container max-w-5xl pt-36 pb-16 sm:pt-44">
        <h1 className="font-inter font-semibold tracking-[-0.04em] text-slate-900" style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1 }}>
          Nosotros
        </h1>
        <p className="font-inter text-slate-700 mt-7 max-w-2xl" style={{ fontSize: "clamp(19px, 1.9vw, 24px)", lineHeight: 1.55 }}>
          Kryphor es un grupo pequeño de Armenia, en el Quindío. Empezamos en 2026 con una idea sencilla:
          hacer tecnología que la gente use de verdad, sin enredos.
        </p>
      </div>

      <div className="kl-container max-w-5xl pb-20">
        <h2 className="font-inter font-semibold tracking-[-0.03em] text-slate-900 text-3xl mb-8">Lo que hemos hecho</h2>
        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {HECHO.map((h) => (
            <li key={h.nombre}>
              <a href={h.href} {...(h.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid sm:grid-cols-[260px_1fr] gap-1 sm:gap-8 py-6 group">
                <span className="font-inter font-semibold text-lg text-slate-900 group-hover:text-indigo-700">{h.nombre}</span>
                <span className="font-inter text-[17px] text-slate-600">{h.texto}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-slate-50">
        <div className="kl-container max-w-5xl py-20">
          <h2 className="font-inter font-semibold tracking-[-0.03em] text-slate-900 text-3xl mb-10">Cómo decidimos</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {CRITERIOS.map((c) => (
              <div key={c.titulo} className="border-t-2 border-slate-900 pt-5">
                <h3 className="font-inter font-semibold text-lg text-slate-900 mb-2">{c.titulo}</h3>
                <p className="font-inter text-[16px] text-slate-600" style={{ lineHeight: 1.65 }}>{c.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="kl-container max-w-5xl py-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <p className="font-inter text-2xl font-semibold tracking-[-0.02em] text-slate-900 max-w-xl">
          ¿Quieres trabajar con nosotros o tienes una idea?
        </p>
        <a href="/contact" className="inline-flex self-start sm:self-auto items-center rounded-full px-7 py-3.5 font-inter font-semibold text-white bg-slate-900 hover:bg-slate-800">
          Escribirnos
        </a>
      </div>
    </div>
  );
}
