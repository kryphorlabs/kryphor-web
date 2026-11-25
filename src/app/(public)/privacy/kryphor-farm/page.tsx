import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad — Kryphor Farm | Kryphor Labs",
  description:
    "Política de privacidad de Kryphor Farm, el cuaderno de finca de Kryphor Labs: qué datos se guardan, dónde, para qué y cómo borrarlos.",
  alternates: { canonical: "/privacy/kryphor-farm" },
};

const CORREO = "kryphorlabs@gmail.com";

type Seccion = { titulo: string; parrafos?: string[]; lista?: string[] };
type Version = { idioma: string; ancla: string; titulo: string; actualizado: string; secciones: Seccion[] };

const versiones: Version[] = [
  {
    idioma: "Español",
    ancla: "es",
    titulo: "Política de Privacidad",
    actualizado: "Última actualización: noviembre de 2026",
    secciones: [
      {
        titulo: "1. Quiénes somos",
        parrafos: [
          "Kryphor Farm es una aplicación de Kryphor Labs (Grupo Kryphor), con domicilio en Armenia, Quindío, Colombia. Kryphor Labs es el responsable del tratamiento de los datos personales, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.",
        ],
      },
      {
        titulo: "2. Qué datos guardamos",
        parrafos: ["La app guarda únicamente lo que tú escribes en tu cuaderno de finca:"],
        lista: [
          "Datos de la finca: nombre, cultivos, lotes, animales, moneda, idioma y país del celular. Si tienes varias fincas, los de cada una.",
          "Labores, lo que anotas de tus animales (producción, nacimientos, muertes, vacunas), gastos, ventas, pagos y deudas que registras (fechas, valores, notas).",
          "Nombres de los trabajadores y de las personas o negocios a quienes les compras o vendes, si decides escribirlos.",
          "Un identificador de cuenta anónimo que crea la app automáticamente. Si te registras con Google, también tu nombre, correo y foto de perfil de Google; si te registras con correo, tu correo (la contraseña la guarda Google Firebase cifrada y nosotros no la vemos).",
        ],
      },
      {
        titulo: "3. Para qué los usamos",
        parrafos: [
          "Solo para que la app funcione: mostrarte tu cuaderno, calcular tus totales y resúmenes, y guardar una copia segura en la nube para que no pierdas tu información si cambias o pierdes el celular.",
          "No vendemos ni alquilamos tus datos. No los usamos para publicidad personalizada. No los compartimos con terceros, salvo con Google Firebase, que es el servicio donde se almacenan. (La publicidad funciona aparte y no recibe estos datos: ver sección 10. El clima y el reporte de fallos, que reciben solo el lugar de la finca o datos técnicos, están en la sección 11.)",
        ],
      },
      {
        titulo: "4. Dónde se guardan y cómo se protegen",
        parrafos: [
          "Tus datos se guardan en tu celular (para que la app funcione sin internet) y en Google Firebase, en servidores ubicados en Estados Unidos. Al usar la app aceptas esta transferencia internacional, que cuenta con las garantías de seguridad de Google.",
          "Las reglas de seguridad de la app impiden que una persona vea o modifique los datos de una finca que no es suya. La comunicación con el servidor siempre va cifrada.",
        ],
      },
      {
        titulo: "5. Datos de trabajadores y terceros",
        parrafos: [
          "Si registras nombres de trabajadores u otras personas, eres responsable de contar con su autorización para hacerlo. Te recomendamos anotar solo lo necesario para llevar tus cuentas.",
        ],
      },
      {
        titulo: "6. Cuánto tiempo los guardamos y cómo borrarlos",
        lista: [
          "Si usas la app sin iniciar sesión, tus datos quedan en una cuenta anónima ligada a ese celular. Si borras la app o cambias de celular sin registrarte, ya no podrás entrar a ellos; por eso la app te invita a registrarte gratis. Puedes borrarlos tú mismo desde la app o pedirnos que los borremos.",
          "Si te registras (con Google o con correo), guardamos tus datos mientras tengas la cuenta.",
          "Puedes borrar tu cuenta y todos sus datos en cualquier momento desde la app, en Mi finca → Mi cuenta → Borrar mi cuenta y mis datos. También puedes pedirlo escribiendo a " + CORREO + ".",
          "Puedes borrar cualquier registro desde la app en cualquier momento.",
        ],
      },
      {
        titulo: "7. Tus derechos",
        parrafos: [
          "Como titular de los datos puedes conocer, actualizar, rectificar y pedir la supresión de tu información, revocar la autorización y presentar quejas ante la Superintendencia de Industria y Comercio. Para ejercerlos, escríbenos a " + CORREO + "; respondemos en un máximo de 15 días hábiles.",
        ],
      },
      {
        titulo: "8. Menores de edad",
        parrafos: ["Kryphor Farm está dirigida a personas mayores de 18 años y no recopila intencionalmente datos de menores."],
      },
      {
        titulo: "9. Cambios a esta política",
        parrafos: [
          "Si cambiamos esta política, lo publicaremos aquí y lo avisaremos en la app antes de que el cambio aplique.",
        ],
      },
      {
        titulo: "10. Publicidad",
        parrafos: [
          "La versión gratuita muestra un solo anuncio pequeño en la parte de abajo de la pantalla, servido por Google AdMob. Así la app se mantiene gratis. La versión Premium no tiene anuncios.",
          "Para mostrar y medir los anuncios, Google AdMob puede recibir el identificador de publicidad del celular, la dirección IP y datos generales del aparato (modelo, idioma, sistema). La app pide a Google anuncios no personalizados, es decir, que no se basan en un perfil tuyo.",
          "Los datos de tu finca (cultivos, animales, cuentas, trabajadores) nunca se comparten con Google AdMob ni con ningún anunciante.",
          "En Europa y otros lugares donde la ley lo pide, la app te pregunta antes de mostrar anuncios, y puedes cambiar tu decisión en Mi finca → Opciones de privacidad de los anuncios. En cualquier país puedes borrar o reiniciar el identificador de publicidad en los ajustes de Google del celular. Cómo usa Google estos datos: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        titulo: "11. Clima de la semana y reporte de fallos",
        parrafos: [
          "Clima (opcional): si escribes el pueblo o la ciudad de tu finca, la app guarda ese lugar (nombre y coordenadas aproximadas del pueblo) y lo envía a Open-Meteo (Suiza) y al Instituto Meteorológico de Noruega para traer el pronóstico, y a OpenStreetMap solo para buscar el lugar. Ellos reciben el lugar, no tu nombre, tu correo ni los datos de tu finca. La app nunca usa el GPS del celular. Puedes cambiar el lugar o apagar el clima en Mi finca.",
          "Reporte de fallos: si la app se cierra por un error, Google Firebase Crashlytics recibe datos técnicos del fallo (qué parte de la app falló, modelo del celular, versión de Android y de la app) para que podamos corregirlo. Nunca recibe lo que anotaste en la app.",
          "Teléfono de trabajadores (opcional): si escribes el número de un trabajador, se guarda con los datos de tu finca y solo se usa en tu celular para abrir WhatsApp cuando le mandas un recibo. Pídele permiso antes de guardarlo.",
        ],
      },
    ],
  },
  {
    idioma: "English",
    ancla: "en",
    titulo: "Privacy Policy",
    actualizado: "Last updated: November 2026",
    secciones: [
      {
        titulo: "1. Who we are",
        parrafos: [
          "Kryphor Farm is an app by Kryphor Labs (Grupo Kryphor), based in Armenia, Quindío, Colombia. Kryphor Labs is the data controller under Colombian Law 1581 of 2012.",
        ],
      },
      {
        titulo: "2. What we store",
        lista: [
          "Farm data: name, crops, plots, animals, currency, language and the phone's country. If you have several farms, the data of each one.",
          "The work, what you log about your animals (production, births, deaths, vaccines), expenses, sales, payments and debts you log (dates, amounts, notes).",
          "Names of workers and of the people or businesses you buy from or sell to, if you choose to write them.",
          "An anonymous account ID created automatically by the app. If you sign up with Google, also your Google name, email and profile picture; if you sign up with email, your email address (the password is stored encrypted by Google Firebase and we never see it).",
        ],
      },
      {
        titulo: "3. Why we use it",
        parrafos: [
          "Only to make the app work: show your notebook, calculate totals and summaries, and keep a secure cloud copy so you don't lose your data if you change or lose your phone. We do not sell or rent your data, use it for personalized advertising, or share it with third parties other than Google Firebase, where it is stored. (Advertising works separately and never receives this data: see section 7. Weather and crash reports, which only receive the farm’s place or technical data, are in section 8.)",
        ],
      },
      {
        titulo: "4. Where it is stored",
        parrafos: [
          "On your phone (so the app works offline) and on Google Firebase servers in the United States. Security rules prevent anyone from seeing or changing data of a farm that is not theirs. Communication is always encrypted.",
        ],
      },
      {
        titulo: "5. Retention and deletion",
        lista: [
          "If you use the app without signing in, your data is kept in an anonymous account tied to that phone. If you delete the app or change phones without signing up, you will no longer be able to access it; that is why the app invites you to sign up for free. You can delete it yourself from the app or ask us to delete it.",
          "If you sign up (with Google or email), we keep your data while you have the account.",
          "You can delete your account and all its data at any time from the app, in My farm → My account → Delete my account and data, or by writing to " + CORREO + ".",
          "You can delete any entry from the app at any time.",
        ],
      },
      {
        titulo: "6. Your rights and contact",
        parrafos: [
          "You can access, update, correct and request deletion of your data by writing to " + CORREO + ". We reply within 15 business days. Kryphor Farm is intended for adults (18+).",
        ],
      },
      {
        titulo: "7. Advertising",
        parrafos: [
          "The free version shows a single small ad at the bottom of the screen, served by Google AdMob, which keeps the app free. The Premium version has no ads.",
          "To show and measure ads, Google AdMob may receive the phone's advertising ID, IP address and general device data (model, language, system). The app asks Google for non-personalized ads, which are not based on a profile of you.",
          "Your farm data (crops, animals, accounts, workers) is never shared with Google AdMob or any advertiser.",
          "In Europe and other places where the law requires it, the app asks you before showing ads, and you can change your choice in My farm → Ad privacy choices. In any country you can delete or reset the advertising ID in your phone's Google settings. How Google uses this data: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        titulo: "8. Weather and crash reports",
        parrafos: [
          "Weather (optional): if you type the town or city of your farm, the app stores that place (name and approximate coordinates of the town) and sends it to Open-Meteo (Switzerland) and the Norwegian Meteorological Institute to get the forecast, and to OpenStreetMap only to look up the place. They receive the place, not your name, email or farm data. The app never uses the phone's GPS. You can change the place or turn the weather off in My farm.",
          "Crash reports: if the app closes because of an error, Google Firebase Crashlytics receives technical data about the crash (which part of the app failed, phone model, Android and app version) so we can fix it. It never receives what you logged in the app.",
          "Workers' phone numbers (optional): if you type a worker's number, it is stored with your farm data and only used on your phone to open WhatsApp when you send them a receipt. Ask for their permission before saving it.",
        ],
      },
    ],
  },
  {
    idioma: "Português",
    ancla: "pt",
    titulo: "Política de Privacidade",
    actualizado: "Última atualização: novembro de 2026",
    secciones: [
      {
        titulo: "1. Quem somos",
        parrafos: [
          "O Kryphor Farm é um aplicativo da Kryphor Labs (Grupo Kryphor), com sede em Armenia, Quindío, Colômbia. A Kryphor Labs é a controladora dos dados, conforme a Lei colombiana 1581 de 2012.",
        ],
      },
      {
        titulo: "2. Quais dados guardamos",
        lista: [
          "Dados da fazenda: nome, culturas, talhões, animais, moeda, idioma e país do celular. Se você tem várias fazendas, os de cada uma.",
          "Os trabalhos, o que você anota dos seus animais (produção, nascimentos, mortes, vacinas), gastos, vendas, pagamentos e dívidas que você registra (datas, valores, observações).",
          "Nomes de trabalhadores e de pessoas ou empresas de quem você compra ou para quem vende, se você decidir escrevê-los.",
          "Um identificador de conta anônimo criado automaticamente. Se você se cadastrar com o Google, também seu nome, e-mail e foto do Google; se for com e-mail, seu endereço de e-mail (a senha fica criptografada no Google Firebase e nós não a vemos).",
        ],
      },
      {
        titulo: "3. Para que usamos",
        parrafos: [
          "Apenas para o aplicativo funcionar: mostrar seu caderno, calcular totais e resumos e guardar uma cópia segura na nuvem. Não vendemos nem alugamos seus dados, não os usamos para publicidade personalizada e não os compartilhamos com terceiros, exceto o Google Firebase, onde ficam armazenados. (A publicidade funciona à parte e nunca recebe esses dados: veja a seção 7. A previsão do tempo e os relatórios de falhas, que recebem só o lugar da fazenda ou dados técnicos, estão na seção 8.)",
        ],
      },
      {
        titulo: "4. Onde ficam armazenados",
        parrafos: [
          "No seu celular (para funcionar sem internet) e nos servidores do Google Firebase nos Estados Unidos. Regras de segurança impedem que alguém veja ou altere dados de uma fazenda que não é sua. A comunicação é sempre criptografada.",
        ],
      },
      {
        titulo: "5. Prazo e exclusão",
        lista: [
          "Se você usa o aplicativo sem entrar com uma conta, seus dados ficam numa conta anônima ligada a esse celular. Se apagar o aplicativo ou trocar de celular sem se cadastrar, não poderá mais acessá-los; por isso o aplicativo convida você a se cadastrar grátis. Você mesmo pode apagá-los pelo aplicativo ou pedir que os apaguemos.",
          "Se você se cadastrar (com o Google ou e-mail), guardamos seus dados enquanto tiver a conta.",
          "Você pode apagar sua conta e todos os dados a qualquer momento pelo aplicativo, em Minha fazenda → Minha conta → Apagar minha conta e meus dados, ou escrevendo para " + CORREO + ".",
          "Você pode apagar qualquer registro pelo aplicativo a qualquer momento.",
        ],
      },
      {
        titulo: "6. Seus direitos e contato",
        parrafos: [
          "Você pode acessar, atualizar, corrigir e pedir a exclusão dos seus dados escrevendo para " + CORREO + ". Respondemos em até 15 dias úteis. O Kryphor Farm é destinado a maiores de 18 anos.",
        ],
      },
      {
        titulo: "7. Publicidade",
        parrafos: [
          "A versão gratuita mostra um único anúncio pequeno na parte de baixo da tela, servido pelo Google AdMob. Assim o aplicativo continua grátis. A versão Premium não tem anúncios.",
          "Para mostrar e medir os anúncios, o Google AdMob pode receber o identificador de publicidade do celular, o endereço IP e dados gerais do aparelho (modelo, idioma, sistema). O aplicativo pede ao Google anúncios não personalizados, que não se baseiam em um perfil seu.",
          "Os dados da sua fazenda (culturas, animais, contas, trabalhadores) nunca são compartilhados com o Google AdMob nem com nenhum anunciante.",
          "Na Europa e em outros lugares onde a lei exige, o aplicativo pergunta antes de mostrar anúncios, e você pode mudar sua escolha em Minha fazenda → Opções de privacidade dos anúncios. Em qualquer país você pode apagar ou redefinir o identificador de publicidade nas configurações do Google do celular. Como o Google usa esses dados: https://policies.google.com/technologies/partner-sites",
        ],
      },
      {
        titulo: "8. Previsão do tempo e relatórios de falhas",
        parrafos: [
          "Tempo (opcional): se você escrever a cidade da sua fazenda, o aplicativo guarda esse lugar (nome e coordenadas aproximadas da cidade) e o envia ao Open-Meteo (Suíça) e ao Instituto Meteorológico da Noruega para trazer a previsão, e ao OpenStreetMap apenas para buscar o lugar. Eles recebem o lugar, não seu nome, e-mail nem os dados da fazenda. O aplicativo nunca usa o GPS do celular. Você pode mudar o lugar ou desligar a previsão em Minha fazenda.",
          "Relatórios de falhas: se o aplicativo fechar por um erro, o Google Firebase Crashlytics recebe dados técnicos da falha (que parte do aplicativo falhou, modelo do celular, versão do Android e do aplicativo) para que possamos corrigi-la. Nunca recebe o que você anotou no aplicativo.",
          "Telefone de trabalhadores (opcional): se você escrever o número de um trabalhador, ele fica com os dados da sua fazenda e só é usado no seu celular para abrir o WhatsApp quando você enviar um recibo. Peça permissão antes de guardá-lo.",
        ],
      },
    ],
  },
];

export default function PrivacidadKryphorFarmPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-8">
          <p className="font-poppins font-semibold text-xs tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            Kryphor Labs
          </p>
          <h1 className="font-poppins font-bold text-4xl mb-3" style={{ color: "var(--fg)" }}>
            Kryphor Farm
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
