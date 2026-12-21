/** Textos de las páginas de Maru Cuida (presentación e invitación). */
export const IDIOMAS_CUIDA = ["es", "en", "pt"] as const;
export type IdiomaCuida = (typeof IDIOMAS_CUIDA)[number];

export const NOMBRE_IDIOMA: Record<IdiomaCuida, string> = { es: "Español", en: "English", pt: "Português" };

export function elegirIdioma(candidatos: (string | null | undefined)[]): IdiomaCuida {
  for (const c of candidatos) {
    const base = (c ?? "").toLowerCase().slice(0, 2);
    if ((IDIOMAS_CUIDA as readonly string[]).includes(base)) return base as IdiomaCuida;
  }
  return "en";
}

export const PLAY_CUIDA = "https://play.google.com/store/apps/details?id=com.marucuida.app";

/** Google Play con el código adentro: al instalar y abrir la app por primera vez, el código ya viene escrito. */
export const playConCodigo = (codigo: string) =>
  /^\d{6}$/.test(codigo) ? `${PLAY_CUIDA}&referrer=${encodeURIComponent(`codigo=${codigo}`)}` : PLAY_CUIDA;

/** Abre Maru Cuida en "Tengo un código" con el código escrito; si no está instalada, Google Play (con el código). */
export const intentoAbrirCuida = (codigo: string) =>
  `intent://unirme?c=${codigo}#Intent;scheme=marucuida;package=com.marucuida.app;S.browser_fallback_url=${encodeURIComponent(playConCodigo(codigo))};end`;

type Textos = {
  idioma: string;
  promesa: string;
  bajada: string;
  pronto: string;
  hoy: string;
  papa: string;
  mama: string;
  yo: string;
  papaEstado: string;
  mamaEstado: string;
  yoEstado: string;
  bienHoy: string;
  preguntasTitulo: string;
  preguntas: { p: string; r: string }[];
  abueloTitulo: string;
  abueloTexto: string;
  botones: [string, string, string];
  familiaTitulo: string;
  familia: string[];
  noTitulo: string;
  no: string[];
  medico: string;
  privacidad: string;
  terminos: string;
  hecho: string;
  // invitación
  invitaron: string;
  codigoDe: string;
  abrir: string;
  instalar: string;
  despues: string;
  soloAndroid: string;
  sinCodigo: string;
  vence: string;
};

export const TEXTOS: Record<IdiomaCuida, Textos> = {
  es: {
    idioma: "Idioma",
    promesa: "Los tuyos están bien, aunque estés lejos.",
    bajada:
      "Maru Cuida le recuerda a tus papás sus pastillas y sus citas, y te avisa a ti si algo no pasó. Toda la familia cuida junta, cada quien desde su celular.",
    pronto: "Muy pronto en Google Play",
    hoy: "Hoy",
    papa: "Papá",
    mama: "Mamá",
    yo: "Yo",
    papaEstado: "3 de 3 pastillas",
    mamaEstado: "Falta la de las 2:00 p. m.",
    yoEstado: "Cita mañana, 9:30 a. m.",
    bienHoy: "Dijo «Estoy bien» a las 7:10",
    preguntasTitulo: "Las tres preguntas de todos los días",
    preguntas: [
      {
        p: "¿Sí se tomó la pastilla?",
        r: "Le suena con voz y con la foto de la caja. Toca «Ya me la tomé» y tú lo ves. Si en 30 minutos no confirma, te llega el aviso.",
      },
      {
        p: "¿Sí se levantó bien hoy?",
        r: "Cada mañana toca «Estoy bien». Si no lo hace a la hora que pusieron, la familia se entera.",
      },
      {
        p: "Si le pasa algo, ¿quién se entera?",
        r: "Con el botón de emergencia llama a su contacto principal y avisa a toda la familia, con su ficha médica a la mano.",
      },
    ],
    abueloTitulo: "Para él, solo tres botones",
    abueloTexto:
      "Letra gigante, colores fuertes y nada de menús. Si no tiene celular, no importa: todo le suena a quien lo acompaña.",
    botones: ["Mis pastillas de hoy", "Estoy bien", "Emergencia"],
    familiaTitulo: "Cuidar en familia",
    familia: [
      "Agregas a papá, a mamá o a quien cuides, cada uno con su color.",
      "Tus hermanos o la enfermera entran con un código y tú decides qué pueden hacer.",
      "Lo que uno cambia, los demás lo ven de inmediato.",
      "Y si tú también tomas algo, lo anotas en «Yo».",
    ],
    noTitulo: "Lo que Maru Cuida no hace",
    no: [
      "No vigila dónde está tu papá.",
      "No dice qué tomar ni cuánto: solo recuerda lo que anotaron ustedes o el médico.",
      "No tiene anuncios ni vende datos. Nunca.",
    ],
    medico: "Maru Cuida no reemplaza al médico. Ante cualquier duda sobre un medicamento, consulta a un profesional de la salud.",
    privacidad: "Política de privacidad",
    terminos: "Términos del servicio",
    hecho: "Hecha en Quindío, Colombia, por Kryphor Labs.",
    invitaron: "Te invitaron a cuidar en familia",
    codigoDe: "Código para unirte",
    abrir: "Abrir Maru Cuida",
    instalar: "Descargar Maru Cuida gratis",
    despues: "Después de instalarla, toca «Tengo un código» y escribe estos números.",
    soloAndroid: "Maru Cuida está en Android. En el celular, abre la app, toca «Tengo un código» y escribe estos números.",
    sinCodigo: "Este enlace no tiene un código válido. Pídele a tu familia uno nuevo.",
    vence: "El código vence en 24 horas, y quien te invitó debe aceptarte.",
  },
  en: {
    idioma: "Language",
    promesa: "Your loved ones are okay, even when you’re far away.",
    bajada:
      "Maru Cuida reminds your parents about their pills and appointments, and lets you know when something didn’t happen. The whole family cares together, each from their own phone.",
    pronto: "Coming soon to Google Play",
    hoy: "Today",
    papa: "Dad",
    mama: "Mom",
    yo: "Me",
    papaEstado: "3 of 3 pills",
    mamaEstado: "2:00 PM dose still pending",
    yoEstado: "Appointment tomorrow, 9:30 AM",
    bienHoy: "Said “I’m OK” at 7:10",
    preguntasTitulo: "The three questions, every day",
    preguntas: [
      {
        p: "Did he take his pill?",
        r: "It rings with a voice and a photo of the box. He taps “I took it” and you see it. If he doesn’t confirm within 30 minutes, you get an alert.",
      },
      {
        p: "Did she get up okay today?",
        r: "Every morning she taps “I’m OK”. If she hasn’t by the time you set, the family is told.",
      },
      {
        p: "If something happens, who finds out?",
        r: "The emergency button calls the main contact and alerts the whole family, with the medical card at hand.",
      },
    ],
    abueloTitulo: "For him, just three buttons",
    abueloTexto:
      "Huge text, strong colors and no menus. No phone of his own? That’s fine: everything rings for whoever is with him.",
    botones: ["Today’s pills", "I’m OK", "Emergency"],
    familiaTitulo: "Caring as a family",
    familia: [
      "Add Dad, Mom or whoever you care for, each with their own color.",
      "Your siblings or the nurse join with a code, and you decide what they can do.",
      "When one person changes something, everyone sees it right away.",
      "And if you take something too, add it under “Me”.",
    ],
    noTitulo: "What Maru Cuida doesn’t do",
    no: [
      "It doesn’t track where your dad is.",
      "It never says what or how much to take: it only reminds what you or the doctor wrote down.",
      "No ads and no selling data. Ever.",
    ],
    medico: "Maru Cuida does not replace a doctor. If you have any question about a medicine, ask a health professional.",
    privacidad: "Privacy policy",
    terminos: "Terms of service",
    hecho: "Made in Quindío, Colombia, by Kryphor Labs.",
    invitaron: "You’re invited to care as a family",
    codigoDe: "Code to join",
    abrir: "Open Maru Cuida",
    instalar: "Get Maru Cuida for free",
    despues: "After installing it, tap “I have a code” and type these numbers.",
    soloAndroid: "Maru Cuida is on Android. On your phone, open the app, tap “I have a code” and type these numbers.",
    sinCodigo: "This link doesn’t have a valid code. Ask your family for a new one.",
    vence: "The code expires in 24 hours, and the person who invited you has to accept you.",
  },
  pt: {
    idioma: "Idioma",
    promesa: "Os seus estão bem, mesmo com você longe.",
    bajada:
      "O Maru Cuida lembra seus pais dos remédios e das consultas, e avisa você quando algo não aconteceu. A família toda cuida junta, cada um no seu celular.",
    pronto: "Em breve no Google Play",
    hoy: "Hoje",
    papa: "Pai",
    mama: "Mãe",
    yo: "Eu",
    papaEstado: "3 de 3 remédios",
    mamaEstado: "Falta o das 14:00",
    yoEstado: "Consulta amanhã, 9:30",
    bienHoy: "Disse «Estou bem» às 7:10",
    preguntasTitulo: "As três perguntas de todo dia",
    preguntas: [
      {
        p: "Ele tomou o remédio?",
        r: "Toca com voz e com a foto da caixa. Ele aperta «Já tomei» e você vê. Se não confirmar em 30 minutos, você recebe o aviso.",
      },
      {
        p: "Ela acordou bem hoje?",
        r: "Toda manhã ela aperta «Estou bem». Se não apertar até a hora combinada, a família fica sabendo.",
      },
      {
        p: "Se acontecer algo, quem fica sabendo?",
        r: "O botão de emergência liga para o contato principal e avisa toda a família, com a ficha médica à mão.",
      },
    ],
    abueloTitulo: "Para ele, só três botões",
    abueloTexto:
      "Letra gigante, cores fortes e nada de menus. Não tem celular? Tudo bem: tudo toca para quem está com ele.",
    botones: ["Meus remédios de hoje", "Estou bem", "Emergência"],
    familiaTitulo: "Cuidar em família",
    familia: [
      "Você adiciona o pai, a mãe ou quem você cuida, cada um com sua cor.",
      "Seus irmãos ou a enfermeira entram com um código, e você decide o que podem fazer.",
      "O que um muda, os outros veem na hora.",
      "E se você também toma algo, anote em «Eu».",
    ],
    noTitulo: "O que o Maru Cuida não faz",
    no: [
      "Não vigia onde seu pai está.",
      "Nunca diz o que tomar nem quanto: só lembra o que vocês ou o médico anotaram.",
      "Não tem anúncios nem vende dados. Nunca.",
    ],
    medico: "O Maru Cuida não substitui o médico. Em caso de dúvida sobre um remédio, consulte um profissional de saúde.",
    privacidad: "Política de privacidade",
    terminos: "Termos de serviço",
    hecho: "Feito em Quindío, Colômbia, pela Kryphor Labs.",
    invitaron: "Você foi convidado para cuidar em família",
    codigoDe: "Código para entrar",
    abrir: "Abrir o Maru Cuida",
    instalar: "Baixar o Maru Cuida grátis",
    despues: "Depois de instalar, toque em «Tenho um código» e digite estes números.",
    soloAndroid: "O Maru Cuida é para Android. No celular, abra o app, toque em «Tenho um código» e digite estes números.",
    sinCodigo: "Este link não tem um código válido. Peça um novo à sua família.",
    vence: "O código vence em 24 horas, e quem convidou você precisa aceitar.",
  },
};
