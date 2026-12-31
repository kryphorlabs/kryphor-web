import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Kumbre | Kryphor Labs",
  description:
    "Privacy policy of Kumbre, hard puzzles for young people and adults: what data is stored, where, why and how to delete it.",
  alternates: { canonical: "/privacy/kumbre" },
};

const CORREO = "kryphorlabs@gmail.com";

type Seccion = { titulo: string; parrafos?: string[]; lista?: string[] };
type Version = { idioma: string; ancla: string; titulo: string; actualizado: string; secciones: Seccion[] };

const versiones: Version[] = [
  {
    idioma: "English",
    ancla: "en",
    titulo: "Privacy Policy",
    actualizado: "Last updated: December 2026",
    secciones: [
      { titulo: "1. Who we are", parrafos: ["Kumbre is a game by Kryphor Labs (Grupo Kryphor), based in Armenia, Quindío, Colombia. Kryphor Labs is the data controller, under Colombian Law 1581 of 2012 and Decree 1377 of 2013."] },
      { titulo: "2. What the game stores", parrafos: ["Kumbre does not require an account and does not ask for your name, email, phone number or any other personal data. The game stores only on your phone:"], lista: ["Your progress: gems, levels won and the stars of each level, on the map and in each game.", "Your settings: language, music and sounds.", "The helps you already used in a level, so they are counted correctly."] },
      { titulo: "3. Where it is stored", parrafos: ["All of this stays on your phone and is not sent to our servers. We do not see or receive it, unless you connect your account to save your progress (section 4).", "The music and images come inside the game: they do not use the internet or send data.", "If Google backup is turned on on your phone, Android may keep a copy of your progress in your own account. Android manages that copy; we do not see it."] },
      { titulo: "4. Saving your progress with Google or Apple (optional)", parrafos: ["You can connect your Google account (or Apple, on iPhone) to save a copy of your progress and restore it if you change phones. It is optional and the game works the same without it.", "When you connect it, Google or Apple share with us an identifier for your account and, depending on what you allow, your name and email. The copy of your progress is stored in Firebase, a Google service, travels encrypted and only you can read it. It is not used for advertising and is not sold.", "You can delete your account and the copy from the game settings, or by writing to " + CORREO + ".", "World table (optional): if you choose to appear in the monthly world table, we store the nickname you choose, your points for the month and your country (taken from your phone language settings, not from your location) linked to an anonymous number of the phone. Other players only see your nickname, flag and points. You can leave the table at any time in Settings, which deletes your nickname and points.", "Firebase handles this data under Google's policy: https://firebase.google.com/support/privacy"] },
      { titulo: "5. Advertising (Google AdMob)", parrafos: ["Kumbre is free and shows a small ad at the bottom, provided by Google AdMob. You can also watch a video to earn gems, always and only if you choose to. An ad never appears when you win, lose or exit.", "In countries where the law requires it (for example, the European Union and the United Kingdom), the game first asks whether you accept personalized ads, and you can change your choice in the settings. To show and measure ads and prevent fraud, AdMob may collect data such as the device advertising ID, phone model, language, approximate country and how you interact with ads. Google handles that data under its own policy: https://policies.google.com/privacy", "You can reset or delete your advertising ID in your phone settings (Google → Ads)."] },
      { titulo: "6. Purchases (optional)", parrafos: ["You can buy gems, remove the bottom ad or make a voluntary tip to the creator. All of it is optional. Payment is processed by Google Play or the App Store; Kumbre does not receive or store your card details. The game only stores that a purchase was delivered, so it is not delivered twice."] },
      { titulo: "7. Permissions", lista: ["Internet: for ads and, only if you use them, to save your progress with your account and for purchases.", "Vibration: for a soft response when you tap."] },
      { titulo: "8. How to delete your data", parrafos: ["Since your progress is on your phone, you can delete it at any time by uninstalling the game or clearing its data in your phone settings (Apps → Kumbre → Storage → Clear data).", "You can delete the copy saved with your account inside the game or by writing to " + CORREO + ": we delete it within 15 business days at most."] },
      { titulo: "9. Children", parrafos: ["Kumbre is meant for young people and adults. It is not directed at children under 13 and we do not knowingly collect data from children."] },
      { titulo: "10. Changes and contact", parrafos: ["If this policy changes, we will publish the new version on this same page.", "For any privacy question, write to " + CORREO + ". We reply within 15 business days at most."] },
    ],
  },
  {
    idioma: "Español",
    ancla: "es",
    titulo: "Política de Privacidad",
    actualizado: "Última actualización: diciembre de 2026",
    secciones: [
      { titulo: "1. Quiénes somos", parrafos: ["Kumbre es un juego de Kryphor Labs (Grupo Kryphor), con domicilio en Armenia, Quindío, Colombia. Kryphor Labs es el responsable del tratamiento de los datos, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013."] },
      { titulo: "2. Qué datos guarda el juego", parrafos: ["Kumbre no obliga a crear una cuenta y no te pide tu nombre, correo, teléfono ni ningún otro dato personal. El juego guarda únicamente en tu celular:"], lista: ["Tu progreso: gemas, niveles ganados y estrellas de cada nivel, en el mapa y en cada juego.", "Tus ajustes: idioma, música y sonidos.", "Las ayudas que ya usaste en un nivel, para contarlas bien."] },
      { titulo: "3. Dónde se guardan", parrafos: ["Toda esta información se queda en tu celular y no se envía a nuestros servidores. Nosotros no la vemos ni la recibimos, salvo que conectes tu cuenta para guardar tu progreso (punto 4).", "La música y las imágenes vienen dentro del juego: no usan internet ni envían datos.", "Si tienes activada la copia de seguridad de Google en tu celular, Android puede guardar una copia de tu progreso en tu propia cuenta. Esa copia la maneja Android; nosotros no la vemos."] },
      { titulo: "4. Guardar tu progreso con Google o Apple (opcional)", parrafos: ["Puedes conectar tu cuenta de Google (o de Apple, en iPhone) para guardar una copia de tu progreso y recuperarla si cambias de celular. Es opcional y el juego funciona igual sin ella.", "Al conectarla, Google o Apple nos comparten un identificador de tu cuenta y, según lo que permitas, tu nombre y tu correo. La copia de tu progreso se guarda en Firebase, un servicio de Google, viaja cifrada y solo tú puedes leerla. No se usa para publicidad ni se vende.", "Puedes borrar tu cuenta y la copia desde los ajustes del juego, o pidiéndolo a " + CORREO + ".", "Tabla mundial (opcional): si eliges aparecer en la tabla mundial del mes, guardamos el apodo que escojas, tus puntos del mes y tu país (tomado de la configuración de idioma del celular, no de tu ubicación), unidos a un número anónimo del celular. Los demás jugadores solo ven tu apodo, la bandera y los puntos. Puedes salir de la tabla cuando quieras en Ajustes, y se borran tu apodo y tus puntos.", "Firebase trata estos datos según la política de Google: https://firebase.google.com/support/privacy"] },
      { titulo: "5. Publicidad (Google AdMob)", parrafos: ["Kumbre es gratis y muestra un anuncio pequeño en la parte de abajo, proporcionado por Google AdMob. También puedes ver un video para ganar gemas, siempre y solo si tú lo eliges. Nunca aparece un anuncio al ganar, al perder ni al salir.", "En los países donde la ley lo exige (por ejemplo, la Unión Europea y el Reino Unido), el juego te pregunta antes si aceptas anuncios personalizados, y puedes cambiar tu decisión en los ajustes. Para mostrar y medir los anuncios y prevenir fraudes, AdMob puede recopilar datos como el identificador de publicidad del dispositivo, el modelo del celular, el idioma, el país aproximado y cómo interactúas con los anuncios. Ese tratamiento lo hace Google según su propia política: https://policies.google.com/privacy", "Puedes restablecer o eliminar tu identificador de publicidad en los ajustes de tu celular (Google → Anuncios)."] },
      { titulo: "6. Compras (opcionales)", parrafos: ["Puedes comprar gemas, quitar el anuncio de abajo o hacer un aporte voluntario al creador. Todo es opcional. El pago lo procesa Google Play o la App Store; Kumbre no recibe ni guarda datos de tu tarjeta. El juego solo guarda que la compra ya se entregó, para no entregarla dos veces."] },
      { titulo: "7. Permisos", lista: ["Internet: para los anuncios y, solo si los usas, para guardar tu progreso con tu cuenta y para las compras.", "Vibración: para dar una respuesta suave al tocar."] },
      { titulo: "8. Cómo borrar tus datos", parrafos: ["Como tu progreso está en tu celular, puedes borrarlo cuando quieras desinstalando el juego o borrando sus datos desde los ajustes del celular (Aplicaciones → Kumbre → Almacenamiento → Borrar datos).", "La copia guardada con tu cuenta la puedes borrar dentro del juego o pidiéndolo a " + CORREO + ": la borramos en un plazo máximo de 15 días hábiles."] },
      { titulo: "9. Menores de edad", parrafos: ["Kumbre está pensado para jóvenes y adultos. No está dirigido a menores de 13 años y no recopilamos a sabiendas datos de menores."] },
      { titulo: "10. Cambios y contacto", parrafos: ["Si esta política cambia, publicaremos la nueva versión en esta misma página.", "Para cualquier pregunta sobre privacidad, escríbenos a " + CORREO + ". Respondemos en un plazo máximo de 15 días hábiles."] },
    ],
  },
];

export default function PrivacidadKumbrePage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-8">
          <p className="font-poppins font-semibold text-xs tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            Kryphor Labs
          </p>
          <h1 className="font-poppins font-bold text-4xl mb-3" style={{ color: "var(--fg)" }}>
            Kumbre
          </h1>
          <nav className="flex flex-wrap gap-3 font-inter text-sm">
            {versiones.map((v) => (
              <a key={v.ancla} href={`#${v.ancla}`} className="underline" style={{ color: "var(--accent)" }}>
                {v.idioma}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-12">
          {versiones.map((v) => (
            <article
              key={v.ancla}
              id={v.ancla}
              className="glass rounded-3xl p-8 sm:p-10 space-y-8 font-inter leading-relaxed scroll-mt-24"
              style={{ color: "var(--fg-muted)" }}
            >
              <header>
                <h2 className="font-poppins font-bold text-2xl mb-1" style={{ color: "var(--fg)" }}>
                  {v.titulo}
                </h2>
                <p className="text-sm">{v.actualizado}</p>
              </header>
              {v.secciones.map((s) => (
                <section key={s.titulo}>
                  <h3 className="font-poppins font-bold text-xl mb-3" style={{ color: "var(--fg)" }}>
                    {s.titulo}
                  </h3>
                  {s.parrafos?.map((p) => (
                    <p key={p} className="mb-3">
                      {p}
                    </p>
                  ))}
                  {s.lista ? (
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      {s.lista.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
