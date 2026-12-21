import type { Metadata } from "next";
import { atkinson } from "../fuente";
import IrAlIdioma from "../privacidad/IrAlIdioma";
import e from "../privacidad/privacidad.module.css";

export const metadata: Metadata = {
  title: { absolute: "Términos del servicio — Maru Cuida | Kryphor Labs" },
  description:
    "Condiciones de uso de Maru Cuida: qué es y qué no es, avisos, versión gratis y Premium Familiar, suscripciones con Google Play y cómo cancelar.",
  alternates: { canonical: "/cuida/terminos" },
};

const CORREO = "kryphorlabs@gmail.com";

type Seccion = { titulo: string; parrafos?: string[]; lista?: string[] };
type Version = { idioma: string; ancla: string; titulo: string; actualizado: string; secciones: Seccion[] };

const versiones: Version[] = [
  {
    idioma: "Español",
    ancla: "es",
    titulo: "Términos del servicio de Maru Cuida",
    actualizado: "Última actualización: 21 de diciembre de 2026",
    secciones: [
      {
        titulo: "1. Qué es Maru Cuida",
        parrafos: [
          "Maru Cuida es una aplicación de Kryphor Labs (Grupo Kryphor), de Armenia, Quindío, Colombia, que ayuda a una familia a recordar los medicamentos y las citas de una persona, a saber si los tomó y a avisarse entre todos. Al usar la app aceptas estos términos y la política de privacidad: https://kryphorlabs.com/cuida/privacidad",
        ],
      },
      {
        titulo: "2. Lo que Maru Cuida no es",
        lista: [
          "No es un servicio médico ni un dispositivo médico. No diagnostica, no interpreta medidas de salud y nunca recomienda medicamentos ni dosis: solo recuerda lo que la familia o el médico anotaron.",
          "No es un servicio de emergencias. En una emergencia, llama a la línea de emergencias de tu país (123 en Colombia).",
          "No reemplaza la atención de una persona. Es una ayuda para la familia, no una garantía de que alguien esté bien.",
        ],
      },
      {
        titulo: "3. Avisos y alarmas",
        parrafos: [
          "Hacemos todo lo posible para que las alarmas suenen y los avisos lleguen: las alarmas viven en el celular y funcionan sin internet, y los avisos a la familia salen de dos servidores, uno de respaldo del otro. Aun así, pueden fallar por causas que no controlamos: celular apagado o sin batería, sin internet, ajustes de ahorro de batería, permisos desactivados o fallas de Google o de la red. Por eso no podemos garantizar que cada alarma o aviso llegue.",
          "La app incluye una guía para dejar el celular listo. Te pedimos seguirla y probar las alarmas.",
        ],
      },
      {
        titulo: "4. Uso responsable",
        lista: [
          "Crea un perfil para otra persona solo si tienes su autorización o eres su representante o cuidador.",
          "Usa la app para cuidar, no para vigilar a alguien sin su conocimiento.",
          "El administrador de cada perfil decide quién entra y con qué permiso. Comparte los códigos solo con personas de confianza.",
          "No uses la app para nada ilegal ni intentes entrar a datos de otras familias.",
        ],
      },
      {
        titulo: "5. Versión gratis y Premium Familiar",
        parrafos: [
          "Todo lo que protege la vida es gratis para siempre: alarmas, avisos a la familia, citas, «Estoy bien», botón de emergencia y ficha de emergencia. La versión gratis permite cuidar hasta 2 personas, con hasta 4 personas en la familia de cada una, y muestra el historial de los últimos 30 días.",
          "Premium Familiar agrega personas y familiares sin límite, inventario de pastillas, salud diaria con gráficas, resumen en PDF, muro de la familia e historial completo. Si una persona lo paga, lo tienen todos los perfiles en los que esa persona está.",
        ],
      },
      {
        titulo: "6. Suscripciones con Google Play",
        lista: [
          "Premium Familiar es una suscripción mensual o anual que se paga con Google Play. El precio en tu moneda aparece en la app antes de pagar.",
          "Quien no la ha usado antes recibe 7 días gratis. Si cancelas antes de que terminen, no se cobra nada.",
          "La suscripción se renueva sola al final de cada periodo, hasta que la canceles. Puedes cancelarla cuando quieras en Google Play → Pagos y suscripciones → Suscripciones. Al cancelar, Premium sigue hasta el final del periodo pagado.",
          "Los reembolsos se rigen por las políticas de Google Play y por la ley de tu país. Si tienes un problema con un cobro, escríbenos a " + CORREO + " y te ayudamos.",
          "Si dejas de pagar, la app sigue funcionando en la versión gratis y no se borra nada de lo que la familia anotó.",
        ],
      },
      {
        titulo: "7. Tus datos",
        parrafos: [
          "Lo que la familia anota es de la familia. El administrador puede borrar un perfil y todo lo suyo desde la app, y cualquiera puede salirse cuando quiera. El detalle está en la política de privacidad.",
        ],
      },
      {
        titulo: "8. Propiedad de la app",
        parrafos: [
          "El nombre Maru Cuida, el diseño y el código de la app son de Kryphor Labs. Te damos permiso para usar la app en tus dispositivos, de forma personal y para tu familia.",
        ],
      },
      {
        titulo: "9. Responsabilidad",
        parrafos: [
          "En la medida en que la ley lo permita, Kryphor Labs no responde por daños causados por un aviso que no llegó, por datos mal anotados o por decisiones de salud tomadas con base en la app. Esto no limita los derechos que te da la ley como consumidor, incluido el Estatuto del Consumidor de Colombia (Ley 1480 de 2011) y las leyes de protección al consumidor de tu país.",
        ],
      },
      {
        titulo: "10. Cambios",
        parrafos: [
          "Si cambiamos estos términos, actualizaremos la fecha de arriba y, si el cambio es importante, lo avisaremos dentro de la app. Si un cambio afecta el precio de tu suscripción, Google Play te avisará antes de cobrar.",
        ],
      },
      {
        titulo: "11. Ley aplicable y contacto",
        parrafos: [
          "Estos términos se rigen por las leyes de Colombia, sin quitarte la protección de las leyes de tu país. Para cualquier pregunta o reclamo: " + CORREO + ".",
        ],
      },
    ],
  },
  {
    idioma: "English",
    ancla: "en",
    titulo: "Maru Cuida Terms of Service",
    actualizado: "Last updated: December 21, 2026",
    secciones: [
      {
        titulo: "1. What Maru Cuida is",
        parrafos: [
          "Maru Cuida is an app by Kryphor Labs (Grupo Kryphor), from Armenia, Quindío, Colombia, that helps a family remember a person’s medicines and appointments, know whether they were taken and alert each other. By using the app you accept these terms and the privacy policy: https://kryphorlabs.com/cuida/privacidad",
        ],
      },
      {
        titulo: "2. What Maru Cuida is not",
        lista: [
          "It is not a medical service or a medical device. It does not diagnose, does not interpret health readings and never recommends medicines or doses: it only reminds what the family or the doctor entered.",
          "It is not an emergency service. In an emergency, call your country’s emergency number.",
          "It does not replace a person’s care. It helps the family; it is not a guarantee that someone is fine.",
        ],
      },
      {
        titulo: "3. Alerts and alarms",
        parrafos: [
          "We do everything we can so alarms ring and alerts arrive: alarms live on the phone and work without internet, and family alerts are sent from two servers, one backing up the other. Even so, they can fail for reasons beyond our control: a phone that is off or out of battery, no internet, battery-saving settings, disabled permissions, or failures at Google or in the network. That is why we cannot guarantee that every alarm or alert arrives.",
          "The app includes a guide to get the phone ready. Please follow it and test the alarms.",
        ],
      },
      {
        titulo: "4. Responsible use",
        lista: [
          "Create a profile for someone else only if you have their authorization or are their representative or caregiver.",
          "Use the app to care, not to watch someone without their knowledge.",
          "Each profile’s admin decides who joins and with what permission. Share codes only with people you trust.",
          "Do not use the app for anything illegal or try to access other families’ data.",
        ],
      },
      {
        titulo: "5. Free version and Family Premium",
        parrafos: [
          "Everything that protects life is free forever: alarms, family alerts, appointments, “I’m OK”, the emergency button and the emergency card. The free version lets you care for up to 2 people, with up to 4 people in each one’s family, and shows the last 30 days of history.",
          "Family Premium adds unlimited people and family members, pill count, daily health with charts, PDF summary, family wall and full history. If one person pays, every profile that person belongs to has it.",
        ],
      },
      {
        titulo: "6. Google Play subscriptions",
        lista: [
          "Family Premium is a monthly or yearly subscription paid through Google Play. The price in your currency is shown in the app before you pay.",
          "People who have not used it before get 7 days free. If you cancel before they end, you pay nothing.",
          "The subscription renews automatically at the end of each period until you cancel it. You can cancel anytime in Google Play → Payments & subscriptions → Subscriptions. After cancelling, Premium lasts until the end of the paid period.",
          "Refunds follow Google Play’s policies and the law of your country. If you have a problem with a charge, write to " + CORREO + " and we will help.",
          "If you stop paying, the app keeps working in the free version and nothing the family entered is deleted.",
        ],
      },
      {
        titulo: "7. Your data",
        parrafos: [
          "What the family enters belongs to the family. The admin can delete a profile and everything in it from the app, and anyone can leave at any time. Details are in the privacy policy.",
        ],
      },
      {
        titulo: "8. Ownership of the app",
        parrafos: [
          "The Maru Cuida name, design and code belong to Kryphor Labs. We give you permission to use the app on your devices, personally and for your family.",
        ],
      },
      {
        titulo: "9. Liability",
        parrafos: [
          "To the extent the law allows, Kryphor Labs is not liable for harm caused by an alert that did not arrive, by incorrectly entered data, or by health decisions made based on the app. This does not limit the rights the law gives you as a consumer, including the consumer protection laws of your country.",
        ],
      },
      {
        titulo: "10. Changes",
        parrafos: [
          "If we change these terms, we will update the date above and, if the change is important, let you know in the app. If a change affects your subscription price, Google Play will notify you before charging.",
        ],
      },
      {
        titulo: "11. Governing law and contact",
        parrafos: [
          "These terms are governed by the laws of Colombia, without taking away the protection of the laws of your country. For any question or complaint: " + CORREO + ".",
        ],
      },
    ],
  },
  {
    idioma: "Português",
    ancla: "pt",
    titulo: "Termos de serviço do Maru Cuida",
    actualizado: "Última atualização: 21 de dezembro de 2026",
    secciones: [
      {
        titulo: "1. O que é o Maru Cuida",
        parrafos: [
          "O Maru Cuida é um app da Kryphor Labs (Grupo Kryphor), de Armenia, Quindío, Colômbia, que ajuda uma família a lembrar os remédios e as consultas de uma pessoa, saber se foram tomados e avisar uns aos outros. Ao usar o app, você aceita estes termos e a política de privacidade: https://kryphorlabs.com/cuida/privacidad",
        ],
      },
      {
        titulo: "2. O que o Maru Cuida não é",
        lista: [
          "Não é um serviço médico nem um dispositivo médico. Não faz diagnósticos, não interpreta medições de saúde e nunca recomenda remédios nem doses: só lembra o que a família ou o médico anotaram.",
          "Não é um serviço de emergência. Em uma emergência, ligue para o número de emergência do seu país (192 ou 193 no Brasil).",
          "Não substitui o cuidado de uma pessoa. É uma ajuda para a família, não uma garantia de que alguém está bem.",
        ],
      },
      {
        titulo: "3. Avisos e alarmes",
        parrafos: [
          "Fazemos todo o possível para que os alarmes toquem e os avisos cheguem: os alarmes ficam no celular e funcionam sem internet, e os avisos à família saem de dois servidores, um de reserva do outro. Mesmo assim, podem falhar por motivos fora do nosso controle: celular desligado ou sem bateria, sem internet, ajustes de economia de bateria, permissões desativadas ou falhas do Google ou da rede. Por isso não podemos garantir que cada alarme ou aviso chegue.",
          "O app inclui um guia para deixar o celular pronto. Pedimos que você o siga e teste os alarmes.",
        ],
      },
      {
        titulo: "4. Uso responsável",
        lista: [
          "Crie um perfil para outra pessoa só se tiver a autorização dela ou for seu representante ou cuidador.",
          "Use o app para cuidar, não para vigiar alguém sem que saiba.",
          "O administrador de cada perfil decide quem entra e com qual permissão. Compartilhe os códigos só com pessoas de confiança.",
          "Não use o app para nada ilegal nem tente acessar dados de outras famílias.",
        ],
      },
      {
        titulo: "5. Versão grátis e Premium Família",
        parrafos: [
          "Tudo o que protege a vida é grátis para sempre: alarmes, avisos à família, consultas, «Estou bem», botão de emergência e ficha de emergência. A versão grátis permite cuidar de até 2 pessoas, com até 4 pessoas na família de cada uma, e mostra o histórico dos últimos 30 dias.",
          "O Premium Família adiciona pessoas e familiares sem limite, estoque de remédios, saúde diária com gráficos, resumo em PDF, mural da família e histórico completo. Se uma pessoa paga, todos os perfis de que essa pessoa participa têm acesso.",
        ],
      },
      {
        titulo: "6. Assinaturas pelo Google Play",
        lista: [
          "O Premium Família é uma assinatura mensal ou anual paga pelo Google Play. O preço na sua moeda aparece no app antes de pagar.",
          "Quem nunca usou recebe 7 dias grátis. Se cancelar antes do fim, não paga nada.",
          "A assinatura se renova sozinha ao final de cada período, até você cancelar. Você pode cancelar quando quiser em Google Play → Pagamentos e assinaturas → Assinaturas. Ao cancelar, o Premium continua até o fim do período pago.",
          "Os reembolsos seguem as políticas do Google Play e a lei do seu país, incluindo o Código de Defesa do Consumidor no Brasil. Se tiver um problema com uma cobrança, escreva para " + CORREO + " e ajudaremos.",
          "Se deixar de pagar, o app continua funcionando na versão grátis e nada do que a família anotou é apagado.",
        ],
      },
      {
        titulo: "7. Seus dados",
        parrafos: [
          "O que a família anota é da família. O administrador pode apagar um perfil e tudo dele pelo app, e qualquer pessoa pode sair quando quiser. Os detalhes estão na política de privacidade.",
        ],
      },
      {
        titulo: "8. Propriedade do app",
        parrafos: [
          "O nome Maru Cuida, o design e o código do app pertencem à Kryphor Labs. Damos permissão para você usar o app nos seus dispositivos, de forma pessoal e para sua família.",
        ],
      },
      {
        titulo: "9. Responsabilidade",
        parrafos: [
          "Na medida em que a lei permitir, a Kryphor Labs não responde por danos causados por um aviso que não chegou, por dados anotados errado ou por decisões de saúde tomadas com base no app. Isso não limita os direitos que a lei lhe dá como consumidor.",
        ],
      },
      {
        titulo: "10. Mudanças",
        parrafos: [
          "Se mudarmos estes termos, atualizaremos a data acima e, se a mudança for importante, avisaremos no app. Se uma mudança afetar o preço da sua assinatura, o Google Play avisará antes de cobrar.",
        ],
      },
      {
        titulo: "11. Lei aplicável e contato",
        parrafos: [
          "Estes termos são regidos pelas leis da Colômbia, sem tirar a proteção das leis do seu país. Para qualquer dúvida ou reclamação: " + CORREO + ".",
        ],
      },
    ],
  },
];

export default function Page() {
  return (
    <div className={atkinson.variable}>
      <main className={e.pagina}>
        <IrAlIdioma />
        <nav className={e.idiomas} aria-label="Idioma / Language">
          {versiones.map((v) => <a key={v.ancla} href={`#${v.ancla}`} lang={v.ancla}>{v.idioma}</a>)}
        </nav>
        {versiones.map((v) => (
          <article key={v.ancla} id={v.ancla} lang={v.ancla} className={e.version}>
            <h1>{v.titulo}</h1>
            <p className={e.fecha}>{v.actualizado}</p>
            {v.secciones.map((s) => (
              <section key={s.titulo}>
                <h2>{s.titulo}</h2>
                {s.parrafos?.map((p) => <p key={p}>{p}</p>)}
                {s.lista && <ul>{s.lista.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
          </article>
        ))}
        <p className={e.pie}><a href="/cuida">Maru Cuida</a> · <a href="/cuida/privacidad">Privacidad / Privacy</a> · Kryphor Labs</p>
      </main>
    </div>
  );
}
