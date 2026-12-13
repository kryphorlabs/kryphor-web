/**
 * Kryphor Labs: el estudio de software del grupo. La página la protagoniza el trabajo real
 * (apps propias en Google Play y sistemas de clientes en producción), cada uno con su color.
 * Lo demás va sobrio: qué hacemos, cómo trabajamos y cómo escribirnos.
 */
import s from "./labs.module.css";

interface Trabajo {
  nombre: string;
  tipo: string;
  texto: string;
  datos: string[];
  enlace: string;
  enlaceTexto: string;
  externo?: boolean;
  color: string;
  imagen: string;
  forma: "celular" | "navegador";
  sitio?: string;
}

const TRABAJOS: Trabajo[] = [
  {
    nombre: "Mi Devocionario",
    tipo: "App propia, en Google Play",
    texto: "App de oración católica con el Santo Rosario completo, novenas paso a paso, versículo del día y recordatorio de oración.",
    datos: ["Más de 20 novenas", "17 idiomas", "Funciona sin internet"],
    enlace: "/apps/mi-devocionario",
    enlaceTexto: "Ver Mi Devocionario",
    color: "#B8860B",
    imagen: "/promo/capturas/inicio.webp",
    forma: "celular",
  },
  {
    nombre: "Maru",
    tipo: "App propia, en Google Play",
    texto: "19 juegos tranquilos para ejercitar la mente. Se juega solo o en salas con la familia, cada uno desde su celular, y el podio se ve en el televisor.",
    datos: ["19 juegos", "13 idiomas", "Salas en tiempo real"],
    enlace: "/maru",
    enlaceTexto: "Ver Maru",
    color: "#C8174F",
    imagen: "/maru/capturas/es/podio.webp",
    forma: "celular",
  },
  {
    nombre: "Anturi Multiservicios",
    tipo: "Cliente: sitio y plataforma de gestión",
    texto: "Sistema para gestionar afiliaciones a seguridad social, planillas y liquidaciones, con panel para el equipo y un asistente que responde a los clientes al instante.",
    datos: ["Panel administrativo", "Liquidaciones", "Asistente en el sitio"],
    enlace: "https://www.anturimultiservicios.com",
    enlaceTexto: "anturimultiservicios.com",
    externo: true,
    color: "#EA580C",
    imagen: "/labs/anturi.webp",
    forma: "navegador",
    sitio: "anturimultiservicios.com",
  },
  {
    nombre: "TecniHogar del Eje",
    tipo: "Cliente: sitio web y panel",
    texto: "Servicio técnico de electrodomésticos a domicilio. La gente agenda la visita desde la página y el dueño administra todo desde su celular.",
    datos: ["Agenda de visitas", "Panel desde el celular", "Asistente en el sitio"],
    enlace: "https://tecnihogardeleje.com.co",
    enlaceTexto: "tecnihogardeleje.com.co",
    externo: true,
    color: "#A0521D",
    imagen: "/labs/tecnihogar.webp",
    forma: "navegador",
    sitio: "tecnihogardeleje.com.co",
  },
];

const SERVICIOS = [
  { titulo: "Aplicaciones para celular", texto: "Apps Android que cualquier persona entiende desde el primer día, publicadas y mantenidas en Google Play." },
  { titulo: "Sistemas y páginas web", texto: "Plataformas a la medida del negocio y páginas rápidas que se ven bien en celular, tableta y computador." },
  { titulo: "Automatización", texto: "Tareas repetitivas convertidas en procesos automáticos: avisos, reportes, publicaciones y respuestas." },
];

const PASOS = [
  { titulo: "Nos cuentas tu idea", texto: "Una conversación sin compromiso para entender qué necesitas y para qué." },
  { titulo: "Te proponemos el camino", texto: "En palabras sencillas: qué vamos a hacer, cuánto tarda y cuánto cuesta." },
  { titulo: "Lo construimos contigo", texto: "Ves avances reales durante el proceso y seguimos contigo después de publicarlo." },
];

function Vista({ t, className }: { t: Trabajo; className?: string }) {
  if (t.forma === "celular") {
    return (
      <div className={`${s.celular} ${className ?? ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.imagen} alt={`Pantalla de ${t.nombre}`} width={360} height={750} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={`${s.navegador} ${className ?? ""}`}>
      <div className={s.barra} aria-hidden><i /><i /><i /><span>{t.sitio}</span></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={t.imagen} alt={`Página de ${t.nombre}`} width={960} height={600} loading="lazy" />
    </div>
  );
}

export default function PaginaLabs() {
  const [devocionario, maru, anturi, tecnihogar] = TRABAJOS;
  return (
    <div className={s.raiz}>
      {/* div y no section: la regla global de celular les quita el espacio bajo el menú a las secciones */}
      <div className={s.portada}>
        <div className={s.portadaTexto}>
          <p className={s.marca}>Kryphor Labs</p>
          <h1 className={s.titular}>Hacemos software que la gente sí usa.</h1>
          <p className={s.entrada}>
            Somos el estudio de tecnología del Grupo Kryphor, en el Quindío. Tenemos apps propias publicadas en Google Play
            y sistemas funcionando todos los días en negocios reales.
          </p>
          <div className={s.acciones}>
            <a href="/contact" className={s.botonPrincipal}>Contarnos tu idea</a>
            <a href="#trabajos" className={s.botonSecundario}>Ver lo que hemos hecho</a>
          </div>
        </div>

        {/* Collage con el trabajo real: dos sitios de clientes y las dos apps */}
        <div className={s.collage} aria-hidden>
          <Vista t={anturi} className={s.cAnturi} />
          <Vista t={tecnihogar} className={s.cTecni} />
          <Vista t={devocionario} className={s.cDevocionario} />
          <Vista t={maru} className={s.cMaru} />
        </div>
      </div>

      <section id="trabajos" className={s.trabajos}>
        <h2 className={s.h2}>Lo que ya está funcionando</h2>
        <p className={s.bajada}>Dos apps propias y dos sistemas de clientes, en uso todos los días.</p>
        <ul className={s.lista}>
          {TRABAJOS.map((t) => (
            <li key={t.nombre} className={s.trabajo} style={{ ["--marca" as string]: t.color }}>
              <div className={s.trabajoVista}><Vista t={t} /></div>
              <div className={s.trabajoTexto}>
                <p className={s.tipo}>{t.tipo}</p>
                <h3 className={s.h3}>{t.nombre}</h3>
                <p className={s.parrafo}>{t.texto}</p>
                <ul className={s.datos}>{t.datos.map((d) => <li key={d}>{d}</li>)}</ul>
                <a href={t.enlace} className={s.enlace} {...(t.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {t.enlaceTexto}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.servicios}>
        <h2 className={s.h2}>Qué podemos hacer por tu negocio</h2>
        <div className={s.columnas}>
          {SERVICIOS.map((x) => (
            <div key={x.titulo} className={s.columna}>
              <h3 className={s.h3chico}>{x.titulo}</h3>
              <p className={s.parrafo}>{x.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.proceso}>
        <h2 className={s.h2}>Cómo trabajamos</h2>
        <ol className={s.pasos}>
          {PASOS.map((p) => (
            <li key={p.titulo}>
              <h3 className={s.h3chico}>{p.titulo}</h3>
              <p className={s.parrafo}>{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.cierre}>
        <h2 className={s.cierreTitulo}>¿Tienes una idea o un proceso que te quita tiempo?</h2>
        <p className={s.cierreTexto}>Cuéntanosla. Te respondemos con un camino claro, sin tecnicismos.</p>
        <div className={s.acciones}>
          <a href="/contact" className={s.botonClaro}>Escribirnos</a>
          <a href="mailto:kryphorlabs@gmail.com" className={s.correo}>kryphorlabs@gmail.com</a>
        </div>
      </section>
    </div>
  );
}
