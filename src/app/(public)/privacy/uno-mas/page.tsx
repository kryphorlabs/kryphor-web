import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — 1+ (One more) | Kryphor Labs",
  description:
    "Privacy policy of 1+, the workout app with a coach that talks to you: everything stays on your phone, no account and no ads.",
  alternates: { canonical: "/privacy/uno-mas" },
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
      { titulo: "1. Who we are", parrafos: ["1+ (One more) is a workout app by Kryphor Labs (Grupo Kryphor), based in Armenia, Quindío, Colombia. Kryphor Labs is the data controller, under Colombian Law 1581 of 2012 and Decree 1377 of 2013."] },
      { titulo: "2. What the app stores", parrafos: ["1+ does not require an account and does not ask for your name, email, phone number, weight, age or any other personal data. The app stores only on your phone:"], lista: ["Your routines: exercises, sets, reps, times, rests and the weight you choose to write down.", "Your workout history: date, duration, sets and reps of each workout, and your streak.", "Your settings: language, the coach you chose, weight unit and voice options.", "The voice audio of the coach you chose (once downloaded)."] },
      { titulo: "3. Where it is stored", parrafos: ["All of this stays on your phone. It is not sent to our servers and we do not see or receive it. There is no advertising and no analytics inside the app.", "If Google backup is turned on on your phone, Android may keep a copy in your own account. Android manages that copy; we do not see it."] },
      { titulo: "4. Downloading the coach's voice", parrafos: ["The first time you choose a coach, 1+ downloads that coach's voice pack (about 2 MB) from GitHub, a service of GitHub Inc. (Microsoft). After that the voice works without internet. Like any website, GitHub receives your IP address to deliver the file; we do not receive it. GitHub's policy: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", "If the pack is not downloaded yet, the app speaks with your phone's built-in voice, on the phone itself."] },
      { titulo: "5. Updates", parrafos: ["When you open the app, it asks Google Play whether there is a new version, to offer you the update. Google handles that check under its own policy: https://policies.google.com/privacy"] },
      { titulo: "6. Permissions", lista: ["Internet: only to download the coach's voice and to check for updates.", "Keep the screen on: so the screen stays on while you train.", "Vibration: for a soft response when each set starts.", "1+ does not use the microphone, camera, location or contacts."] },
      { titulo: "7. Health", parrafos: ["1+ is a tool to organize and accompany your workouts; it is not medical advice. Consult a health professional before starting an exercise program, especially if you have any condition."] },
      { titulo: "8. How to delete your data", parrafos: ["Since everything is on your phone, you can delete it at any time by deleting a routine inside the app, uninstalling it, or clearing its data in your phone settings (Apps → 1+ → Storage → Clear data)."] },
      { titulo: "9. Children", parrafos: ["1+ is meant for teenagers and adults. It is not directed at children under 13 and does not collect data from anyone."] },
      { titulo: "10. Changes and contact", parrafos: ["If this policy changes, we will publish the new version on this same page.", "For any privacy question, write to " + CORREO + ". We reply within 15 business days at most."] },
    ],
  },
  {
    idioma: "Español",
    ancla: "es",
    titulo: "Política de Privacidad",
    actualizado: "Última actualización: diciembre de 2026",
    secciones: [
      { titulo: "1. Quiénes somos", parrafos: ["1+ (Una más) es una app de entrenamiento de Kryphor Labs (Grupo Kryphor), con domicilio en Armenia, Quindío, Colombia. Kryphor Labs es el responsable del tratamiento de los datos, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013."] },
      { titulo: "2. Qué datos guarda la app", parrafos: ["1+ no obliga a crear una cuenta y no te pide tu nombre, correo, teléfono, peso, edad ni ningún otro dato personal. La app guarda únicamente en tu celular:"], lista: ["Tus rutinas: ejercicios, series, repeticiones, tiempos, descansos y el peso que decidas anotar.", "Tu historial: fecha, duración, series y repeticiones de cada entreno, y tu racha.", "Tus ajustes: idioma, el personaje que elegiste, unidad de peso y opciones de voz.", "El audio de la voz del personaje que elegiste (una vez descargado)."] },
      { titulo: "3. Dónde se guardan", parrafos: ["Todo esto se queda en tu celular. No se envía a nuestros servidores y nosotros no lo vemos ni lo recibimos. La app no tiene publicidad ni mediciones de uso.", "Si tienes activada la copia de seguridad de Google en tu celular, Android puede guardar una copia en tu propia cuenta. Esa copia la maneja Android; nosotros no la vemos."] },
      { titulo: "4. Descarga de la voz del personaje", parrafos: ["La primera vez que eliges un personaje, 1+ descarga su paquete de voz (unos 2 MB) desde GitHub, un servicio de GitHub Inc. (Microsoft). Después la voz funciona sin internet. Como cualquier sitio web, GitHub recibe tu dirección IP para entregar el archivo; nosotros no la recibimos. Política de GitHub: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", "Si el paquete todavía no está, la app habla con la voz que trae tu celular, en el mismo celular."] },
      { titulo: "5. Actualizaciones", parrafos: ["Al abrir la app, se le pregunta a Google Play si hay una versión nueva, para ofrecerte actualizar. Esa consulta la maneja Google según su propia política: https://policies.google.com/privacy"] },
      { titulo: "6. Permisos", lista: ["Internet: solo para descargar la voz del personaje y revisar actualizaciones.", "Mantener la pantalla encendida: para que no se apague mientras entrenas.", "Vibración: para una respuesta suave al empezar cada serie.", "1+ no usa el micrófono, la cámara, la ubicación ni los contactos."] },
      { titulo: "7. Salud", parrafos: ["1+ es una herramienta para organizar y acompañar tus entrenos; no es consejo médico. Consulta a un profesional de la salud antes de empezar un programa de ejercicio, sobre todo si tienes alguna condición."] },
      { titulo: "8. Cómo borrar tus datos", parrafos: ["Como todo está en tu celular, puedes borrarlo cuando quieras: borrando una rutina dentro de la app, desinstalándola o borrando sus datos desde los ajustes del celular (Aplicaciones → 1+ → Almacenamiento → Borrar datos)."] },
      { titulo: "9. Menores de edad", parrafos: ["1+ está pensada para adolescentes y adultos. No está dirigida a menores de 13 años y no recopila datos de nadie."] },
      { titulo: "10. Cambios y contacto", parrafos: ["Si esta política cambia, publicaremos la nueva versión en esta misma página.", "Para cualquier pregunta sobre privacidad, escríbenos a " + CORREO + ". Respondemos en un plazo máximo de 15 días hábiles."] },
    ],
  },
  {
    idioma: "Português",
    ancla: "pt",
    titulo: "Política de Privacidade",
    actualizado: "Última atualização: dezembro de 2026",
    secciones: [
      { titulo: "1. Quem somos", parrafos: ["1+ (Uma a mais) é um app de treino da Kryphor Labs (Grupo Kryphor), com sede em Armênia, Quindío, Colômbia. A Kryphor Labs é a controladora dos dados, conforme a Lei colombiana 1581 de 2012 e o Decreto 1377 de 2013."] },
      { titulo: "2. Quais dados o app guarda", parrafos: ["O 1+ não exige conta e não pede seu nome, e-mail, telefone, peso, idade nem nenhum outro dado pessoal. O app guarda somente no seu celular:"], lista: ["Suas rotinas: exercícios, séries, repetições, tempos, descansos e o peso que você decidir anotar.", "Seu histórico: data, duração, séries e repetições de cada treino, e sua sequência.", "Seus ajustes: idioma, o personagem escolhido, unidade de peso e opções de voz.", "O áudio da voz do personagem escolhido (depois de baixado)."] },
      { titulo: "3. Onde ficam", parrafos: ["Tudo isso fica no seu celular. Não é enviado aos nossos servidores e nós não vemos nem recebemos. O app não tem publicidade nem medições de uso.", "Se o backup do Google estiver ativado no seu celular, o Android pode guardar uma cópia na sua própria conta. Essa cópia é gerenciada pelo Android; nós não a vemos."] },
      { titulo: "4. Download da voz do personagem", parrafos: ["Na primeira vez que você escolhe um personagem, o 1+ baixa o pacote de voz dele (cerca de 2 MB) do GitHub, um serviço da GitHub Inc. (Microsoft). Depois a voz funciona sem internet. Como qualquer site, o GitHub recebe seu endereço IP para entregar o arquivo; nós não o recebemos. Política do GitHub: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", "Se o pacote ainda não estiver baixado, o app fala com a voz do próprio celular."] },
      { titulo: "5. Atualizações", parrafos: ["Ao abrir o app, ele pergunta ao Google Play se há uma versão nova, para oferecer a atualização. O Google trata essa consulta conforme sua própria política: https://policies.google.com/privacy"] },
      { titulo: "6. Permissões", lista: ["Internet: só para baixar a voz do personagem e verificar atualizações.", "Manter a tela ligada: para que ela não apague enquanto você treina.", "Vibração: para uma resposta suave ao começar cada série.", "O 1+ não usa microfone, câmera, localização nem contatos."] },
      { titulo: "7. Saúde", parrafos: ["O 1+ é uma ferramenta para organizar e acompanhar seus treinos; não é orientação médica. Consulte um profissional de saúde antes de começar um programa de exercícios, principalmente se tiver alguma condição."] },
      { titulo: "8. Como apagar seus dados", parrafos: ["Como tudo está no seu celular, você pode apagar quando quiser: apagando uma rotina no app, desinstalando-o ou limpando os dados nos ajustes do celular (Apps → 1+ → Armazenamento → Limpar dados)."] },
      { titulo: "9. Crianças", parrafos: ["O 1+ é pensado para adolescentes e adultos. Não é direcionado a menores de 13 anos e não coleta dados de ninguém."] },
      { titulo: "10. Mudanças e contato", parrafos: ["Se esta política mudar, publicaremos a nova versão nesta mesma página.", "Para qualquer dúvida sobre privacidade, escreva para " + CORREO + ". Respondemos em no máximo 15 dias úteis."] },
    ],
  },
];

export default function PrivacidadUnoMasPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-8">
          <p className="font-poppins font-semibold text-xs tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            Kryphor Labs
          </p>
          <h1 className="font-poppins font-bold text-4xl mb-3" style={{ color: "var(--fg)" }}>
            1+ (Una más)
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
