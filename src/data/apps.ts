export interface App {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "Espiritual" | "Productividad" | "Conectividad" | "Agrícola" | "Finanzas" | "Bienestar";
  status: "disponible" | "en-desarrollo" | "proximamente";
  playStoreUrl?: string;
  apkUrl?: string;
  color: string;
  icon: string;
  features: string[];
  subsidiary?: string;
  /** Página propia de la app dentro del sitio. */
  pagina?: string;
  /** Ícono real de la app (el mismo de Google Play). */
  logo?: string;
}

export const statusLabels: Record<App["status"], string> = {
  disponible: "Disponible",
  "en-desarrollo": "En Desarrollo",
  proximamente: "Próximamente",
};

export const apps: App[] = [
  {
    id: "mi-devocionario",
    name: "Mi Devocionario",
    tagline: "Tu compañía diaria de oración católica",
    description:
      "App de oración católica con el Santo Rosario completo, más de 20 novenas paso a paso, versículo diario, plan de oración personalizado y recordatorio diario. Funciona sin internet y está disponible en 17 idiomas.",
    category: "Espiritual",
    status: "disponible",
    color: "#D4AF37",
    icon: "📿",
    subsidiary: "Kryphor Labs",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.devocionario.app",
    pagina: "/apps/mi-devocionario",
    logo: "/logos/mi-devocionario-icono.png",
    features: [
      "Santo Rosario completo",
      "Más de 20 novenas",
      "Funciona sin internet",
      "17 idiomas",
      "Recordatorio diario",
    ],
  },
  {
    id: "maru",
    name: "Maru",
    tagline: "Juegos suaves para ejercitar la mente cada día",
    description:
      "19 juegos tranquilos para mantener la mente activa: Stop Maru, sopa de letras, pequeñas cuentas, sudoku, flores mágicas, solitario, ajedrez y más. Se juega solo o juntos en salas, también en el televisor. Letra grande, 13 idiomas y una planta que crece contigo.",
    category: "Bienestar",
    status: "disponible",
    color: "#C8174F",
    icon: "💎",
    subsidiary: "Kryphor Labs",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.marumente.app",
    pagina: "/maru",
    logo: "/logos/maru-icono.png",
    features: ["19 juegos", "Jugar juntos", "13 idiomas", "Letra grande", "Gratis"],
  },
];
