import type { Metadata } from "next";
import { atkinson } from "../fuente";
import IrAlIdioma from "./IrAlIdioma";
import e from "./privacidad.module.css";

export const metadata: Metadata = {
  title: { absolute: "Política de privacidad — Maru Cuida | Kryphor Labs" },
  description:
    "Qué datos guarda Maru Cuida, quién los ve, dónde se guardan y cómo borrarlos. Datos de salud tratados como datos sensibles. Sin anuncios y sin venta de datos.",
  alternates: { canonical: "/cuida/privacidad" },
};

const CORREO = "kryphorlabs@gmail.com";

type Seccion = { titulo: string; parrafos?: string[]; lista?: string[] };
type Version = { idioma: string; ancla: string; titulo: string; actualizado: string; secciones: Seccion[] };

const versiones: Version[] = [
  {
    idioma: "Español",
    ancla: "es",
    titulo: "Política de privacidad de Maru Cuida",
    actualizado: "Última actualización: 21 de diciembre de 2026",
    secciones: [
      {
        titulo: "1. Quiénes somos",
        parrafos: [
          "Maru Cuida es una aplicación de Kryphor Labs (Grupo Kryphor), con domicilio en Armenia, Quindío, Colombia. Kryphor Labs es el responsable del tratamiento de los datos, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013. Contacto: " + CORREO + ".",
        ],
      },
      {
        titulo: "2. Para qué sirve la app",
        parrafos: [
          "Maru Cuida ayuda a una familia a recordar los medicamentos y las citas de una persona, a saber si los tomó, a recibir un «Estoy bien» cada mañana y a avisar a la familia en una emergencia.",
          "Maru Cuida no es un dispositivo médico, no hace diagnósticos y nunca recomienda qué medicamento tomar ni en qué dosis. Solo recuerda lo que la familia o el médico anotaron. No reemplaza al médico.",
        ],
      },
      {
        titulo: "3. Qué datos guarda",
        parrafos: [
          "No pedimos correo, teléfono ni cuenta de Google. Al abrir la app, Firebase (un servicio de Google) le asigna al celular un identificador anónimo: un número al azar, sin tu nombre.",
          "Lo demás lo escribe la familia, y solo lo que quiera escribir:",
        ],
        lista: [
          "De cada persona cuidada: nombre o apodo, un color y su zona horaria.",
          "Medicamentos: nombre, dosis, horas, días, notas y, si la toman, una foto pequeña de la caja.",
          "Historial de tomas: si se tomó, se tomó tarde o no se tomó, a qué hora y quién lo marcó.",
          "Citas médicas: fecha, motivo, médico, lugar, qué llevar y lo que dijo el médico.",
          "Ficha de emergencia: tipo de sangre, alergias, enfermedades, seguro médico y notas.",
          "Contactos de emergencia: nombre, teléfono y parentesco.",
          "«Estoy bien» y botón de emergencia: el día y la hora en que se tocaron, y quién los tocó.",
          "De quienes cuidan: el nombre que escriben y su permiso (administrador, cuidador o solo ver).",
          "Una dirección de notificaciones de cada celular, su idioma y su zona horaria, para poder avisarle a la hora correcta (incluido el resumen de las 9 de la noche, que se puede apagar).",
          "Con Premium Familiar, si la familia los usa: cuántas pastillas quedan en casa; medidas de salud (presión, azúcar, peso, temperatura, oxígeno y pulso) con la fecha y quién las anotó; y las notas del muro de la familia.",
          "Si se instala la app desde el enlace de invitación, Google Play le pasa a la app el código de 6 números, para que no haya que escribirlo. No se usa para nada más.",
        ],
      },
      {
        titulo: "4. Datos de salud: datos sensibles",
        parrafos: [
          "Los medicamentos, el historial, las citas y la ficha son datos relativos a la salud. La ley colombiana los trata como datos sensibles, y en Europa son una categoría especial de datos. Por eso:",
        ],
        lista: [
          "Ninguno es obligatorio: la app funciona aunque no se llene la ficha ni se tome la foto.",
          "Se tratan con el consentimiento de la persona cuidada o de quien la representa. Quien crea un perfil para otra persona declara que cuenta con su autorización o que es su representante o cuidador.",
          "Solo se usan para lo que se explica en esta política: recordar y avisar a la familia.",
          "Las medidas de salud se guardan tal como la familia las escribe. Maru Cuida no las interpreta ni dice si un valor está bien o mal.",
        ],
      },
      {
        titulo: "5. Quién puede verlos",
        parrafos: [
          "Solo las personas que el administrador del perfil aceptó, con el permiso que les dio. Para unirse hace falta un código de 6 números que se vence en 24 horas, y además que el administrador acepte la solicitud. Quien tiene permiso «solo ver» no puede cambiar nada.",
          "Nosotros no miramos los datos de las familias. Nadie fuera de la familia puede leerlos: las reglas de la base de datos lo impiden.",
        ],
      },
      {
        titulo: "6. Dónde se guardan",
        parrafos: [
          "En Firebase Realtime Database, de Google, en servidores de Estados Unidos. Los datos viajan cifrados. Al usar la app aceptas esta transferencia internacional, que se hace con un proveedor que ofrece garantías de protección adecuadas.",
          "El celular guarda una copia de lo último que vio, para que la app funcione sin internet.",
          "Un servicio de Kryphor Labs, en servidores propios en Colombia, revisa cada minuto si una toma o un «Estoy bien» no se confirmó, y envía el aviso por Firebase Cloud Messaging (de Google). Ese servicio no guarda copias de los datos: solo anota qué avisos ya envió, y esas notas se borran a los 3 días.",
          "Firebase trata los datos según la política de Google: https://firebase.google.com/support/privacy",
        ],
      },
      {
        titulo: "6a. Pagos de Premium Familiar",
        parrafos: [
          "La suscripción se paga con Google Play. Google procesa el pago: nosotros nunca vemos ni guardamos datos de tarjetas. La app nos entrega un comprobante de la compra, que nuestro servicio consulta con Google Play para saber hasta qué fecha está vigente. Guardamos ese comprobante y esa fecha mientras la suscripción exista.",
        ],
      },
      {
        titulo: "7. Permisos del celular",
        lista: [
          "Notificaciones y alarmas exactas: para que el recordatorio suene a su hora, aunque no haya internet.",
          "Pantalla completa: para que la alarma se vea aunque el celular esté bloqueado.",
          "Cámara: solo si se toma la foto de la caja. Las fotos no se guardan en la galería.",
          "Llamadas: el botón de llamar abre el marcador del teléfono; la app no hace llamadas sola.",
        ],
      },
      {
        titulo: "8. Lo que no hacemos",
        lista: [
          "No hay anuncios. Nunca.",
          "No vendemos ni compartimos datos con nadie para publicidad.",
          "No seguimos la ubicación de nadie.",
          "No usamos herramientas de analítica ni de seguimiento.",
        ],
      },
      {
        titulo: "9. Cuánto tiempo se guardan y cómo borrarlos",
        parrafos: [
          "Los datos se guardan mientras exista el perfil. El administrador puede borrar un perfil desde la app, y con eso se borra todo lo suyo: medicamentos, historial, fotos, citas, ficha, contactos, medidas de salud, notas del muro y avisos. Cualquiera puede salirse de un perfil cuando quiera.",
          "Si desinstalas la app sin borrar nada, o quieres que borremos tus datos, escríbenos a " + CORREO + " y lo hacemos en un plazo máximo de 15 días hábiles.",
        ],
      },
      {
        titulo: "10. Tus derechos",
        parrafos: [
          "Puedes conocer, actualizar, corregir y borrar tus datos, revocar tu autorización y pedir prueba de ella, escribiendo a " + CORREO + ". En Colombia también puedes acudir a la Superintendencia de Industria y Comercio. Si estás en Europa, tienes además los derechos del Reglamento General de Protección de Datos, incluida la portabilidad y la reclamación ante tu autoridad de protección de datos.",
        ],
      },
      {
        titulo: "11. Menores de edad",
        parrafos: [
          "La app está pensada para personas adultas. Si se crea un perfil para un menor, debe hacerlo su madre, padre o representante legal.",
        ],
      },
      {
        titulo: "12. Cambios",
        parrafos: [
          "Si cambiamos esta política, actualizaremos la fecha de arriba y, si el cambio es importante, lo avisaremos dentro de la app.",
        ],
      },
    ],
  },
  {
    idioma: "English",
    ancla: "en",
    titulo: "Maru Cuida Privacy Policy",
    actualizado: "Last updated: December 21, 2026",
    secciones: [
      {
        titulo: "1. Who we are",
        parrafos: [
          "Maru Cuida is an app by Kryphor Labs (Grupo Kryphor), based in Armenia, Quindío, Colombia. Kryphor Labs is the data controller under Colombian Law 1581 of 2012 and Decree 1377 of 2013. Contact: " + CORREO + ".",
        ],
      },
      {
        titulo: "2. What the app is for",
        parrafos: [
          "Maru Cuida helps a family remember a person’s medicines and appointments, know whether they were taken, get an “I’m OK” every morning and alert the family in an emergency.",
          "Maru Cuida is not a medical device, does not diagnose and never recommends which medicine to take or in what dose. It only reminds what the family or the doctor wrote down. It does not replace a doctor.",
        ],
      },
      {
        titulo: "3. What data it stores",
        parrafos: [
          "We don’t ask for an email, phone number or Google account. When the app opens, Firebase (a Google service) gives the phone an anonymous identifier: a random number, without your name.",
          "Everything else is written by the family, and only what they choose to write:",
        ],
        lista: [
          "For each person cared for: name or nickname, a color and their time zone.",
          "Medicines: name, dose, times, days, notes and, if taken, a small photo of the box.",
          "Dose history: taken, taken late or not taken, at what time and who marked it.",
          "Medical appointments: date, reason, doctor, place, what to bring and what the doctor said.",
          "Emergency card: blood type, allergies, conditions, health insurance and notes.",
          "Emergency contacts: name, phone and relationship.",
          "“I’m OK” and the emergency button: the day and time they were pressed, and by whom.",
          "For caregivers: the name they type and their permission (admin, caregiver or view only).",
          "A notification address for each phone, its language and time zone, so alerts arrive at the right time (including the 9 p.m. summary, which can be turned off).",
          "With Family Premium, if the family uses them: how many pills are left at home; health readings (blood pressure, sugar, weight, temperature, oxygen and pulse) with the date and who entered them; and the notes on the family wall.",
          "If the app is installed from the invitation link, Google Play passes the 6-digit code to the app so nobody has to type it. It is not used for anything else.",
        ],
      },
      {
        titulo: "4. Health data: sensitive data",
        parrafos: [
          "Medicines, history, appointments and the emergency card are health data. Colombian law treats them as sensitive data, and in Europe they are a special category of data. That’s why:",
        ],
        lista: [
          "None of it is required: the app works without filling in the card or taking the photo.",
          "They are processed with the consent of the person cared for or of whoever represents them. Whoever creates a profile for someone else declares that they have that person’s authorization or are their representative or caregiver.",
          "They are used only for what this policy explains: reminding and alerting the family.",
          "Health readings are stored exactly as the family enters them. Maru Cuida does not interpret them or say whether a value is good or bad.",
        ],
      },
      {
        titulo: "5. Who can see it",
        parrafos: [
          "Only the people the profile’s admin accepted, with the permission they were given. Joining requires a 6-digit code that expires in 24 hours, and the admin must also accept the request. People with “view only” permission can’t change anything.",
          "We don’t look at families’ data. No one outside the family can read it: the database rules prevent it.",
        ],
      },
      {
        titulo: "6. Where it is stored",
        parrafos: [
          "In Google’s Firebase Realtime Database, on servers in the United States. Data travels encrypted. By using the app you accept this international transfer, made with a provider that offers adequate protection safeguards.",
          "The phone keeps a copy of what it last saw, so the app works without internet.",
          "A Kryphor Labs service, on our own servers in Colombia, checks every minute whether a dose or an “I’m OK” was not confirmed, and sends the alert through Google’s Firebase Cloud Messaging. That service keeps no copy of the data: it only notes which alerts it has sent, and those notes are deleted after 3 days.",
          "Firebase handles data under Google’s policy: https://firebase.google.com/support/privacy",
        ],
      },
      {
        titulo: "6a. Family Premium payments",
        parrafos: [
          "The subscription is paid through Google Play. Google processes the payment: we never see or store card details. The app gives us a purchase receipt, which our service checks with Google Play to know until what date it is valid. We keep that receipt and that date while the subscription exists.",
        ],
      },
      {
        titulo: "7. Phone permissions",
        lista: [
          "Notifications and exact alarms: so the reminder rings on time, even without internet.",
          "Full screen: so the alarm shows even when the phone is locked.",
          "Camera: only if you take the photo of the box. Photos are not saved to the gallery.",
          "Calls: the call button opens the phone’s dialer; the app never calls on its own.",
        ],
      },
      {
        titulo: "8. What we don’t do",
        lista: [
          "No ads. Ever.",
          "We don’t sell or share data with anyone for advertising.",
          "We don’t track anyone’s location.",
          "We don’t use analytics or tracking tools.",
        ],
      },
      {
        titulo: "9. How long it’s kept and how to delete it",
        parrafos: [
          "Data is kept while the profile exists. The admin can delete a profile from the app, which deletes everything in it: medicines, history, photos, appointments, card, contacts, health readings, wall notes and alerts. Anyone can leave a profile at any time.",
          "If you uninstall the app without deleting anything, or want us to delete your data, write to " + CORREO + " and we will do it within 15 business days.",
        ],
      },
      {
        titulo: "10. Your rights",
        parrafos: [
          "You can access, update, correct and delete your data, withdraw your consent and ask for proof of it by writing to " + CORREO + ". In Colombia you may also contact the Superintendencia de Industria y Comercio. If you are in Europe, you also have your rights under the General Data Protection Regulation, including portability and the right to complain to your data protection authority.",
        ],
      },
      {
        titulo: "11. Children",
        parrafos: [
          "The app is meant for adults. If a profile is created for a minor, it must be created by their parent or legal guardian.",
        ],
      },
      {
        titulo: "12. Changes",
        parrafos: [
          "If we change this policy, we will update the date above and, if the change is important, let you know inside the app.",
        ],
      },
    ],
  },
  {
    idioma: "Português",
    ancla: "pt",
    titulo: "Política de privacidade do Maru Cuida",
    actualizado: "Última atualização: 21 de dezembro de 2026",
    secciones: [
      {
        titulo: "1. Quem somos",
        parrafos: [
          "O Maru Cuida é um aplicativo da Kryphor Labs (Grupo Kryphor), com sede em Armenia, Quindío, Colômbia. A Kryphor Labs é a controladora dos dados, conforme a Lei colombiana 1581 de 2012 e o Decreto 1377 de 2013. Contato: " + CORREO + ".",
        ],
      },
      {
        titulo: "2. Para que serve o app",
        parrafos: [
          "O Maru Cuida ajuda uma família a lembrar os remédios e as consultas de uma pessoa, saber se foram tomados, receber um «Estou bem» toda manhã e avisar a família em uma emergência.",
          "O Maru Cuida não é um dispositivo médico, não faz diagnósticos e nunca recomenda qual remédio tomar nem em que dose. Só lembra o que a família ou o médico anotaram. Não substitui o médico.",
        ],
      },
      {
        titulo: "3. Quais dados guarda",
        parrafos: [
          "Não pedimos e-mail, telefone nem conta Google. Ao abrir o app, o Firebase (um serviço do Google) dá ao celular um identificador anônimo: um número aleatório, sem o seu nome.",
          "O resto é escrito pela família, e só o que ela quiser escrever:",
        ],
        lista: [
          "De cada pessoa cuidada: nome ou apelido, uma cor e seu fuso horário.",
          "Remédios: nome, dose, horários, dias, notas e, se tirada, uma foto pequena da caixa.",
          "Histórico das doses: tomado, tomado atrasado ou não tomado, a que horas e quem marcou.",
          "Consultas: data, motivo, médico, local, o que levar e o que o médico disse.",
          "Ficha de emergência: tipo sanguíneo, alergias, doenças, plano de saúde e notas.",
          "Contatos de emergência: nome, telefone e parentesco.",
          "«Estou bem» e botão de emergência: o dia e a hora em que foram tocados, e por quem.",
          "De quem cuida: o nome que escreve e sua permissão (administrador, cuidador ou só ver).",
          "Um endereço de notificações de cada celular, seu idioma e fuso horário, para que os avisos cheguem na hora certa (incluindo o resumo das 9 da noite, que pode ser desligado).",
          "Com o Premium Família, se a família usar: quantos remédios restam em casa; medições de saúde (pressão, glicose, peso, temperatura, oxigênio e pulso) com a data e quem anotou; e os recados do mural da família.",
          "Se o app for instalado pelo link de convite, o Google Play passa ao app o código de 6 números, para que ninguém precise digitá-lo. Não é usado para mais nada.",
        ],
      },
      {
        titulo: "4. Dados de saúde: dados sensíveis",
        parrafos: [
          "Remédios, histórico, consultas e a ficha são dados de saúde. A lei colombiana os trata como dados sensíveis, assim como a LGPD no Brasil e o RGPD na Europa. Por isso:",
        ],
        lista: [
          "Nenhum é obrigatório: o app funciona sem preencher a ficha nem tirar a foto.",
          "São tratados com o consentimento da pessoa cuidada ou de quem a representa. Quem cria um perfil para outra pessoa declara ter a autorização dela ou ser seu representante ou cuidador.",
          "São usados apenas para o que esta política explica: lembrar e avisar a família.",
          "As medições de saúde são guardadas exatamente como a família as anota. O Maru Cuida não as interpreta nem diz se um valor está bom ou ruim.",
        ],
      },
      {
        titulo: "5. Quem pode ver",
        parrafos: [
          "Só as pessoas que o administrador do perfil aceitou, com a permissão que recebeu. Para entrar é preciso um código de 6 números que vence em 24 horas, e o administrador também precisa aceitar o pedido. Quem tem permissão «só ver» não pode mudar nada.",
          "Nós não olhamos os dados das famílias. Ninguém fora da família pode lê-los: as regras do banco de dados impedem.",
        ],
      },
      {
        titulo: "6. Onde ficam guardados",
        parrafos: [
          "No Firebase Realtime Database, do Google, em servidores nos Estados Unidos. Os dados viajam criptografados. Ao usar o app você aceita essa transferência internacional, feita com um fornecedor que oferece garantias adequadas de proteção.",
          "O celular guarda uma cópia do que viu por último, para o app funcionar sem internet.",
          "Um serviço da Kryphor Labs, em servidores próprios na Colômbia, verifica a cada minuto se uma dose ou um «Estou bem» não foi confirmado, e envia o aviso pelo Firebase Cloud Messaging, do Google. Esse serviço não guarda cópias dos dados: só anota quais avisos já enviou, e essas notas são apagadas após 3 dias.",
          "O Firebase trata os dados conforme a política do Google: https://firebase.google.com/support/privacy",
        ],
      },
      {
        titulo: "6a. Pagamentos do Premium Família",
        parrafos: [
          "A assinatura é paga pelo Google Play. O Google processa o pagamento: nunca vemos nem guardamos dados de cartão. O app nos entrega um comprovante da compra, que nosso serviço consulta no Google Play para saber até que data é válida. Guardamos esse comprovante e essa data enquanto a assinatura existir.",
        ],
      },
      {
        titulo: "7. Permissões do celular",
        lista: [
          "Notificações e alarmes exatos: para o lembrete tocar na hora, mesmo sem internet.",
          "Tela cheia: para o alarme aparecer mesmo com o celular bloqueado.",
          "Câmera: só se for tirada a foto da caixa. As fotos não vão para a galeria.",
          "Ligações: o botão de ligar abre o discador do telefone; o app nunca liga sozinho.",
        ],
      },
      {
        titulo: "8. O que não fazemos",
        lista: [
          "Não há anúncios. Nunca.",
          "Não vendemos nem compartilhamos dados com ninguém para publicidade.",
          "Não seguimos a localização de ninguém.",
          "Não usamos ferramentas de análise nem de rastreamento.",
        ],
      },
      {
        titulo: "9. Por quanto tempo e como apagar",
        parrafos: [
          "Os dados ficam guardados enquanto o perfil existir. O administrador pode apagar um perfil pelo app, e com isso apaga tudo dele: remédios, histórico, fotos, consultas, ficha, contatos, medições de saúde, recados do mural e avisos. Qualquer pessoa pode sair de um perfil quando quiser.",
          "Se você desinstalar o app sem apagar nada, ou quiser que apaguemos seus dados, escreva para " + CORREO + " e faremos isso em no máximo 15 dias úteis.",
        ],
      },
      {
        titulo: "10. Seus direitos",
        parrafos: [
          "Você pode acessar, atualizar, corrigir e apagar seus dados, revogar o consentimento e pedir comprovação dele escrevendo para " + CORREO + ". No Brasil, você também tem os direitos da LGPD, incluindo reclamar à ANPD. Na Europa, tem os direitos do RGPD.",
        ],
      },
      {
        titulo: "11. Menores de idade",
        parrafos: [
          "O app é pensado para adultos. Se for criado um perfil para um menor, deve ser feito por sua mãe, pai ou responsável legal.",
        ],
      },
      {
        titulo: "12. Mudanças",
        parrafos: [
          "Se mudarmos esta política, atualizaremos a data acima e, se a mudança for importante, avisaremos dentro do app.",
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
        <p className={e.pie}><a href="/cuida">Maru Cuida</a> · <a href="/cuida/terminos">Términos / Terms</a> · Kryphor Labs</p>
      </main>
    </div>
  );
}
