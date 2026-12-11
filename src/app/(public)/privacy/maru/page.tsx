import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad — Maru | Kryphor Labs",
  description:
    "Política de privacidad de Maru, juegos para ejercitar la mente cada día: qué datos se guardan, dónde, para qué y cómo borrarlos.",
  alternates: { canonical: "/privacy/maru" },
};

const CORREO = "kryphorlabs@gmail.com";

type Seccion = { titulo: string; parrafos?: string[]; lista?: string[] };
type Version = { idioma: string; ancla: string; titulo: string; actualizado: string; secciones: Seccion[] };

const versiones: Version[] = [
  {
    idioma: "Español",
    ancla: "es",
    titulo: "Política de Privacidad",
    actualizado: "Última actualización: diciembre de 2026",
    secciones: [
      {
        titulo: "1. Quiénes somos",
        parrafos: [
          "Maru es una aplicación de Kryphor Labs (Grupo Kryphor), con domicilio en Armenia, Quindío, Colombia. Kryphor Labs es el responsable del tratamiento de los datos, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.",
        ],
      },
      {
        titulo: "2. Qué datos guarda la app",
        parrafos: [
          "Maru no obliga a crear una cuenta y no te pide tu nombre, correo, teléfono ni ningún otro dato personal. Conectar una cuenta de Google es opcional (punto 4e).",
          "La app guarda únicamente en tu celular:",
        ],
        lista: [
          "Tu progreso: rubíes, nivel de cada juego, la planta que cuidas y tu jardín.",
          "La partida que tengas a medias, para que puedas seguir donde ibas.",
          "Tus ajustes: tamaño de la letra, música, sonidos, voz y la hora del recordatorio.",
          "Tu nombre, solo si lo escribes en Ajustes, para que la app te salude. No sale de tu celular, salvo que juegues ajedrez en línea: ahí lo ven las personas de tu partida (ver punto 4).",
        ],
      },
      {
        titulo: "3. Dónde se guardan",
        parrafos: [
          "Toda esta información se queda en tu celular y no se envía a nuestros servidores. Nosotros no la vemos ni la recibimos. Las únicas excepciones son el ajedrez en línea, la tabla mundial (de la que puedes salir), el chat de la ventana y la copia con tu cuenta de Google (puntos 4 a 4e).",
          "La voz que lee las instrucciones es la del propio celular, y la música viene dentro de la app: ninguna de las dos usa internet ni envía datos.",
          "Si tienes activada la copia de seguridad de Google en tu celular, Android puede guardar una copia de tu progreso en tu propia cuenta de Google, para recuperarlo si cambias de celular. Esa copia la maneja Android; nosotros no la vemos.",
        ],
      },
      {
        titulo: "4. Ajedrez en línea (solo si lo usas)",
        parrafos: [
          "Si eliges jugar ajedrez en línea con un código, la app se conecta a Firebase, un servicio de Google, para que las jugadas lleguen a las demás personas de la partida. No hace falta crear una cuenta ni iniciar sesión.",
          "Para eso Firebase le asigna al celular un identificador anónimo (un número al azar, sin tu nombre, correo ni teléfono). En la partida se guardan: el código de 6 números, el nombre que se ve en la sala (el que escribiste en Ajustes, o “Jugador” si no escribiste ninguno), si estás conectado y las jugadas.",
          "Esos datos solo los pueden ver quienes están en esa misma partida, viajan cifrados y se usan únicamente para jugar: no se usan para publicidad ni se venden. Si quieres que borremos una partida, escríbenos a " + CORREO + " con su código.",
          "Firebase trata estos datos según la política de Google: https://firebase.google.com/support/privacy",
        ],
      },
      {
        titulo: "4b. Tabla mundial",
        parrafos: [
          "Desde la versión 2.2, al empezar a jugar entras solo a la tabla mundial con el nombre que escribiste en la bienvenida (solo el nombre de pila, sin apellidos). En ella se guardan y se muestran a otras personas: ese nombre, tus puntos (en total y por juego), tu gema, tu nivel y la bandera del país configurado en tu celular. Nada más: ni tu correo, ni tu teléfono, ni tu ciudad, ni a qué horas juegas. Nadie puede escribirte desde la tabla.",
          "Para reconocerte se usa el mismo identificador anónimo de Firebase del punto 4 (un número al azar). Los datos se guardan en Firebase, de Google, viajan cifrados y no se usan para publicidad ni se venden.",
          "Puedes salir de la tabla cuando quieras desde la misma pantalla: tu nombre y tus puntos se borran de inmediato. También puedes pedirnos que los borremos escribiendo a " + CORREO + ".",
        ],
      },
      {
        titulo: "4c. Tabla del mes",
        parrafos: [
          "Desde la versión 1.9 la tabla mundial empieza de cero cada mes. De cada mes se guardan los mismos datos del punto 4b (nombre de pila, puntos de ese mes, gema y nivel por juego) para poder ver cómo quedó. Si sales de la tabla, se borran también los meses anteriores.",
        ],
      },
      {
        titulo: "4d. Chat de la ventana (solo si lo activas)",
        parrafos: [
          "En el jardín hay un chat privado opcional para conversar con alguien que conoces en persona. No es una red social: no hay buscador ni lista de personas. Cada celular recibe un código de 8 números, y el chat solo se abre cuando las dos personas escriben el código de la otra.",
          "Los mensajes son solo de texto (sin fotos ni audios) y van cifrados de extremo a extremo: se cifran en tu celular con una llave que nunca sale de él, y solo el celular de la otra persona puede leerlos. En Firebase (de Google) se guarda únicamente el texto cifrado, tu código, una llave pública, a quién agregaste y si estás en los chats, jugando en Maru o fuera, y la hora de la última vez (solo la ven tus contactos, como un punto verde, naranja o rojo). Nosotros no podemos leer los mensajes.",
          "Puedes bloquear o quitar a una persona, borrar una conversación (se borra para las dos) y borrar tu chat y tu código cuando quieras, desde la misma ventana. Si denuncias a alguien, se nos envían los últimos mensajes que esa persona te escribió (los descifra tu celular, con tu permiso) solo para revisar el caso; luego se borran.",
          "Reglas: úsalo solo con personas que conoces en persona y nunca envíes dinero ni datos de tu banco. Si alguien te incomoda, bloquéalo y denúncialo, o escríbenos a " + CORREO + ".",
        ],
      },
      {
        titulo: "4e. Cuenta de Google y copia de tu progreso (opcional)",
        parrafos: [
          "En Ajustes puedes conectar tu cuenta de Google para guardar una copia de tu progreso (rubíes, planta, jardín, niveles, días sin faltar y tu lugar en la tabla) y recuperarla si cambias de celular. Es opcional.",
          "Al conectarla, Google nos comparte tu nombre, tu correo y un identificador de tu cuenta. Tu nombre y correo solo se muestran en tu propio celular; no aparecen en la tabla ni en el chat. La copia de tu progreso se guarda en Firebase y solo tú puedes leerla.",
          "Puedes borrar tu cuenta y todos tus datos de internet (copia, tabla y chat) en Ajustes → Guardar mi progreso → Borrar mi cuenta y mis datos de internet. También puedes pedirlo escribiendo a " + CORREO + ".",
        ],
      },
      {
        titulo: "4f. Jugar en pareja o en grupo (solo si lo usas)",
        parrafos: [
          "Si creas una sala o entras a una con un código, en Firebase se guardan durante un día: el juego, tu nombre de pila, la bandera del país de tu celular y tu resultado (puntos o tiempo). Los ven las personas de esa sala y la pantalla de la sala en kryphorlabs.com, que solo funciona con el código. Después de un día la sala se borra sola.",
        ],
      },
      {
        titulo: "4g. Palabras que Maru aprende",
        parrafos: [
          "En Stop, si escribes una palabra que Maru no conoce, se envía a revisar junto con su categoría y el número anónimo de tu celular (para evitar abusos). La revisa nuestro propio servidor: la busca en Wikcionario y Wikipedia y decide con una inteligencia artificial que corre en nuestros equipos, sin enviarla a otras empresas. Si es correcta, queda en el diccionario de Maru para todos, sin ningún dato tuyo.",
          "Las notificaciones del chat son opcionales: si las activas, se guarda en Firebase el código de notificaciones de tu celular, solo para avisarte que tienes un mensaje (nunca el texto). Si las apagas, ese código se borra. Lo que escribes sin internet queda guardado cifrado en tu celular hasta que se envía.",
        ],
      },
      {
        titulo: "5. Publicidad (Google AdMob)",
        parrafos: [
          "Maru es gratis y muestra un anuncio pequeño en la parte de abajo, proporcionado por Google AdMob. También puedes ver un video para ganar rubíes, siempre y solo si tú lo eliges. Si compras \"Maru sin anuncios\", la franja de anuncios desaparece.",
          "Pedimos a Google anuncios no personalizados (no basados en tus intereses). Aun así, para mostrar y medir los anuncios y prevenir fraudes, AdMob puede recopilar datos como el identificador de publicidad del dispositivo, el modelo del celular, el idioma, el país aproximado y cómo interactúas con los anuncios. Ese tratamiento lo hace Google según su propia política: https://policies.google.com/privacy",
          "Puedes restablecer o eliminar tu identificador de publicidad en los ajustes de tu celular (Google → Anuncios).",
        ],
      },
      {
        titulo: "6. Permisos",
        lista: [
          "Internet: para mostrar los anuncios y, solo si los usas, para el ajedrez en línea, la tabla mundial, el chat de la ventana y la copia de tu progreso.",
          "Vibración: para dar una respuesta suave al tocar.",
          "Mantener la pantalla encendida mientras la app está abierta (no requiere permisos especiales).",
          "Notificaciones: solo si las permites. Se usan para el recordatorio diario (si lo activas) y para un aviso amable si pasan 3 días sin jugar. Se programan en tu celular; no se envía nada por internet.",
          "Compras de Google Play: solo si eliges comprar \"Maru sin anuncios\", un paquete de rubíes o hacer un aporte voluntario. Todo es opcional. El pago lo procesa Google Play; Maru no recibe ni guarda datos de tu tarjeta. La app solo guarda en tu celular que la compra ya se entregó, para no entregarla dos veces.",
        ],
      },
      {
        titulo: "7. Cómo borrar tus datos",
        parrafos: [
          "Como tu progreso está solo en tu celular, puedes borrarlo cuando quieras desinstalando la app o borrando sus datos desde los ajustes del celular (Aplicaciones → Maru → Almacenamiento → Borrar datos).",
          "Lo que está en internet (tabla, chat y copia con Google) lo puedes borrar dentro de la app (puntos 4b, 4d y 4e) o pidiéndolo a " + CORREO + ": lo borramos en un plazo máximo de 15 días hábiles.",
        ],
      },
      {
        titulo: "8. Menores de edad",
        parrafos: [
          "Maru está pensada para personas adultas, especialmente adultos mayores. No está dirigida a menores de 13 años y no recopilamos a sabiendas datos de menores.",
        ],
      },
      {
        titulo: "9. Cambios y contacto",
        parrafos: [
          "Si esta política cambia, publicaremos la nueva versión en esta misma página.",
          "Para cualquier pregunta sobre privacidad, escríbenos a " + CORREO + ". Respondemos en un plazo máximo de 15 días hábiles.",
        ],
      },
    ],
  },
  {
    idioma: "English",
    ancla: "en",
    titulo: "Privacy Policy",
    actualizado: "Last updated: December 2026",
    secciones: [
      {
        titulo: "1. Who we are",
        parrafos: [
          "Maru is an app by Kryphor Labs (Grupo Kryphor), based in Armenia, Quindío, Colombia. Kryphor Labs is the data controller under Colombian Law 1581 of 2012.",
        ],
      },
      {
        titulo: "2. What the app stores",
        parrafos: [
          "Maru does not require an account and does not ask for your name, email, phone number or any other personal information. Connecting a Google account is optional (section 4e).",
          "The app stores only on your phone:",
        ],
        lista: [
          "Your progress: rubies, the level of each game, the plant you care for and your garden.",
          "The game you left unfinished, so you can continue where you were.",
          "Your settings: text size, music, sounds, voice and reminder time.",
          "Your name, only if you type it in Settings, so the app can greet you. It never leaves your phone, unless you play chess online: then the people in your game can see it (see section 4).",
        ],
      },
      {
        titulo: "3. Where it is stored",
        parrafos: [
          "All of this stays on your phone and is not sent to our servers. We do not see or receive it. The only exceptions are online chess, the world ranking (which you can leave), the window chat and the Google account backup (sections 4 to 4e).",
          "If Google backup is turned on on your phone, Android may keep a copy of your progress in your own Google account, so you can recover it if you change phones. Android handles that copy; we never see it.",
          "The voice that reads the instructions is your phone's own voice, and the music is included in the app: neither uses the internet or sends data.",
        ],
      },
      {
        titulo: "4. Online chess (only if you use it)",
        parrafos: [
          "If you choose to play chess online with a code, the app connects to Firebase, a Google service, so your moves reach the other people in the game. You do not need to create an account or sign in.",
          "For this, Firebase gives the phone an anonymous identifier (a random number, without your name, email or phone number). The game stores: the 6-digit code, the name shown in the room (the one you typed in Settings, or “Player” if you did not type one), whether you are connected, and the moves.",
          "Only the people in that same game can see this data. It travels encrypted and is used only to play: it is not used for advertising and it is never sold. If you want us to delete a game, write to " + CORREO + " with its code.",
          "Firebase processes this data under Google's policy: https://firebase.google.com/support/privacy",
        ],
      },
      {
        titulo: "4b. World ranking",
        parrafos: [
          "Since version 2.2, when you start playing you join the world ranking automatically with the name you typed in the welcome screen (first name only, no last names). It stores and shows other people: that name, your points (total and per game), your gem, your level and the flag of the country set on your phone. Nothing else: not your email, phone, city or the times you play. Nobody can message you from the ranking.",
          "To recognize you, the same anonymous Firebase identifier from section 4 is used (a random number). The data is stored in Google's Firebase, travels encrypted, and is never used for advertising or sold.",
          "You can leave the ranking at any time from the same screen: your name and points are deleted right away. You can also ask us to delete them by writing to " + CORREO + ".",
        ],
      },
      {
        titulo: "4c. Monthly leaderboard",
        parrafos: [
          "Since version 1.9 the world ranking starts from zero every month. For each month we keep the same data as in section 4b (first name, points for that month, gem and level per game) so you can see the results. If you leave the ranking, past months are deleted too.",
        ],
      },
      {
        titulo: "4d. Window chat (only if you turn it on)",
        parrafos: [
          "In the garden there is an optional private chat to talk with someone you know in person. It is not a social network: there is no search and no list of people. Each phone gets an 8-digit code, and the chat opens only when both people enter each other's code.",
          "Messages are text only (no photos or audio) and are end-to-end encrypted: they are encrypted on your phone with a key that never leaves it, and only the other person's phone can read them. Firebase (by Google) only stores the encrypted text, your code, a public key, whom you added and whether you are in the chats, playing in Maru or away, and the time of the last time (only your contacts see it, as a green, orange or red dot). We cannot read the messages.",
          "You can block or remove a person, delete a conversation (it is deleted for both) and delete your chat and code at any time from the same window. If you report someone, the last messages that person sent you are sent to us (decrypted by your phone, with your permission) only to review the case; then they are deleted.",
          "Rules: use it only with people you know in person and never send money or bank details. If someone makes you uncomfortable, block and report them, or write to " + CORREO + ".",
        ],
      },
      {
        titulo: "4e. Google account and progress backup (optional)",
        parrafos: [
          "In Settings you can connect your Google account to save a copy of your progress (rubies, plant, garden, levels, days in a row and your ranking spot) and restore it if you change phones. It is optional.",
          "When you connect it, Google shares your name, email and an account identifier with us. Your name and email are only shown on your own phone; they do not appear in the ranking or the chat. Your progress copy is stored in Firebase and only you can read it.",
          "You can delete your account and all your online data (backup, ranking and chat) in Settings → Save my progress → Delete my account and online data. You can also request it by writing to " + CORREO + ".",
        ],
      },
      {
        titulo: "4f. Playing in pairs or groups (only if you use it)",
        parrafos: [
          "If you create a room or join one with a code, Firebase keeps for one day: the game, your first name, the flag of your phone's country and your result (points or time). People in that room can see them, and so can the room screen on kryphorlabs.com, which only works with the code. After one day the room is deleted automatically.",
        ],
      },
      {
        titulo: "4g. Words Maru learns",
        parrafos: [
          "In Stop, if you write a word Maru doesn't know, it is sent for review with its category and your phone's anonymous number (to prevent abuse). Our own server reviews it: it looks it up on Wiktionary and Wikipedia and decides with an artificial intelligence running on our own machines, without sending it to other companies. If it's correct, it joins Maru's dictionary for everyone, with no data about you.",
          "Chat notifications are optional: if you turn them on, Firebase stores your phone's notification code, only to tell you that you have a message (never the text). If you turn them off, that code is deleted. What you write without internet stays encrypted on your phone until it is sent.",
        ],
      },
      {
        titulo: "5. Advertising (Google AdMob)",
        parrafos: [
          "Maru is free and shows a small ad at the bottom, provided by Google AdMob. You can also watch a video to earn rubies, only if you choose to. If you buy \"Maru without ads\", the ad strip goes away.",
          "We request non-personalized ads (not based on your interests). Even so, to show and measure ads and to prevent fraud, AdMob may collect data such as the device advertising ID, phone model, language, approximate country and how you interact with ads. Google processes this data under its own policy: https://policies.google.com/privacy",
          "You can reset or delete your advertising ID in your phone settings (Google → Ads).",
        ],
      },
      {
        titulo: "6. Permissions",
        lista: [
          "Internet: to show ads and, only if you use them, for online chess, the world ranking, the window chat and your progress backup.",
          "Vibration: for gentle feedback when you tap.",
          "Keeping the screen on while the app is open (no special permission needed).",
          "Notifications: only if you allow them. They are used for the daily reminder (if you turn it on) and for a friendly note after 3 days without playing. They are scheduled on your phone; nothing is sent over the internet.",
          "Google Play purchases: only if you choose to buy \"Maru without ads\", a pack of rubies or make a voluntary contribution. Everything is optional. Payment is handled by Google Play; Maru never receives or stores your card details. The app only stores on your phone that the purchase was delivered, so it is never delivered twice.",
        ],
      },
      {
        titulo: "7. How to delete your data",
        parrafos: [
          "Since your progress is only on your phone, you can delete it at any time by uninstalling the app or clearing its data in your phone settings (Apps → Maru → Storage → Clear data).",
          "What is online (ranking, chat and Google backup) can be deleted inside the app (sections 4b, 4d and 4e) or by asking at " + CORREO + ": we delete it within 15 business days.",
        ],
      },
      {
        titulo: "8. Children",
        parrafos: [
          "Maru is designed for adults, especially older adults. It is not directed to children under 13 and we do not knowingly collect data from children.",
        ],
      },
      {
        titulo: "9. Changes and contact",
        parrafos: [
          "If this policy changes, we will publish the new version on this page.",
          "For any privacy question, write to " + CORREO + ". We reply within 15 business days.",
        ],
      },
    ],
  },
  {
    idioma: "Português",
    ancla: "pt",
    titulo: "Política de Privacidade",
    actualizado: "Última atualização: dezembro de 2026",
    secciones: [
      {
        titulo: "1. Quem somos",
        parrafos: [
          "Maru é um aplicativo da Kryphor Labs (Grupo Kryphor), com sede em Armenia, Quindío, Colômbia. A Kryphor Labs é a responsável pelo tratamento dos dados, conforme a Lei colombiana 1581 de 2012.",
        ],
      },
      {
        titulo: "2. Quais dados o app guarda",
        parrafos: [
          "Maru não exige criar uma conta e não pede seu nome, e-mail, telefone ou qualquer outro dado pessoal. Conectar uma conta Google é opcional (item 4e).",
          "O app guarda apenas no seu celular:",
        ],
        lista: [
          "Seu progresso: rubis, nível de cada jogo, a planta que você cuida e seu jardim.",
          "A partida que ficou pela metade, para você continuar de onde parou.",
          "Seus ajustes: tamanho da letra, música, sons, voz e a hora do lembrete.",
          "Seu nome, só se você escrever nos Ajustes, para o app cumprimentar você. Ele não sai do seu celular, a não ser que você jogue xadrez on-line: aí as pessoas da sua partida podem vê-lo (ver item 4).",
        ],
      },
      {
        titulo: "3. Onde ficam guardados",
        parrafos: [
          "Tudo isso fica no seu celular e não é enviado aos nossos servidores. Nós não vemos nem recebemos essas informações. As únicas exceções são o xadrez on-line, o ranking mundial (do qual você pode sair), o chat da janela e a cópia com a conta Google (itens 4 a 4e).",
          "Se o backup do Google estiver ativado no seu celular, o Android pode guardar uma cópia do seu progresso na sua própria conta Google, para você recuperar se trocar de celular. Essa cópia é do Android; nós não a vemos.",
          "A voz que lê as instruções é a do próprio celular, e a música vem dentro do app: nenhuma das duas usa internet nem envia dados.",
        ],
      },
      {
        titulo: "4. Xadrez on-line (só se você usar)",
        parrafos: [
          "Se você escolher jogar xadrez on-line com um código, o app se conecta ao Firebase, um serviço do Google, para que as jogadas cheguem às outras pessoas da partida. Não é preciso criar uma conta nem fazer login.",
          "Para isso o Firebase dá ao celular um identificador anônimo (um número aleatório, sem seu nome, e-mail ou telefone). Na partida ficam guardados: o código de 6 números, o nome que aparece na sala (o que você escreveu nos Ajustes, ou “Jogador” se não escreveu nenhum), se você está conectado e as jogadas.",
          "Esses dados só podem ser vistos por quem está nessa mesma partida, viajam criptografados e são usados apenas para jogar: não são usados para publicidade nem vendidos. Se quiser que apaguemos uma partida, escreva para " + CORREO + " com o código dela.",
          "O Firebase trata esses dados conforme a política do Google: https://firebase.google.com/support/privacy",
        ],
      },
      {
        titulo: "4b. Ranking mundial",
        parrafos: [
          "Desde a versão 2.2, ao começar a jogar você entra automaticamente no ranking mundial com o nome que escreveu nas boas-vindas (só o primeiro nome, sem sobrenomes). Ele guarda e mostra a outras pessoas: esse nome, seus pontos (no total e por jogo), sua gema, seu nível e a bandeira do país configurado no seu celular. Nada mais: nem seu e-mail, nem seu telefone, nem sua cidade, nem a que horas você joga. Ninguém pode escrever para você pelo ranking.",
          "Para reconhecer você, usa-se o mesmo identificador anônimo do Firebase do item 4 (um número aleatório). Os dados ficam no Firebase, do Google, viajam criptografados e não são usados para publicidade nem vendidos.",
          "Você pode sair do ranking quando quiser, na mesma tela: seu nome e seus pontos são apagados na hora. Também pode nos pedir que os apaguemos escrevendo para " + CORREO + ".",
        ],
      },
      {
        titulo: "4c. Ranking do mês",
        parrafos: [
          "Desde a versão 1.9 o ranking mundial começa do zero todo mês. De cada mês guardamos os mesmos dados do item 4b (nome, pontos daquele mês, gema e nível por jogo) para que você veja como ficou. Se você sair do ranking, os meses anteriores também são apagados.",
        ],
      },
      {
        titulo: "4d. Chat da janela (só se você ativar)",
        parrafos: [
          "No jardim há um chat privado opcional para conversar com alguém que você conhece pessoalmente. Não é uma rede social: não há busca nem lista de pessoas. Cada celular recebe um código de 8 números, e o chat só abre quando as duas pessoas digitam o código uma da outra.",
          "As mensagens são só de texto (sem fotos nem áudios) e têm criptografia de ponta a ponta: são cifradas no seu celular com uma chave que nunca sai dele, e só o celular da outra pessoa pode lê-las. No Firebase (do Google) fica guardado apenas o texto cifrado, seu código, uma chave pública, quem você adicionou e se você está nos chats, jogando na Maru ou fora, e a hora da última vez (só seus contatos veem, como um ponto verde, laranja ou vermelho). Nós não podemos ler as mensagens.",
          "Você pode bloquear ou remover uma pessoa, apagar uma conversa (apaga para as duas) e apagar seu chat e seu código quando quiser, na mesma janela. Se você denunciar alguém, as últimas mensagens que essa pessoa enviou são enviadas a nós (decifradas pelo seu celular, com sua permissão) só para analisar o caso; depois são apagadas.",
          "Regras: use só com pessoas que você conhece pessoalmente e nunca envie dinheiro nem dados do banco. Se alguém incomodar, bloqueie e denuncie, ou escreva para " + CORREO + ".",
        ],
      },
      {
        titulo: "4e. Conta Google e cópia do seu progresso (opcional)",
        parrafos: [
          "Em Ajustes você pode conectar sua conta Google para guardar uma cópia do seu progresso (rubis, planta, jardim, níveis, dias seguidos e seu lugar no ranking) e recuperá-la se trocar de celular. É opcional.",
          "Ao conectar, o Google compartilha conosco seu nome, seu e-mail e um identificador da conta. Seu nome e e-mail só aparecem no seu próprio celular; não aparecem no ranking nem no chat. A cópia do progresso fica no Firebase e só você pode lê-la.",
          "Você pode apagar sua conta e todos os seus dados da internet (cópia, ranking e chat) em Ajustes → Salvar meu progresso → Apagar minha conta e meus dados da internet. Também pode pedir escrevendo para " + CORREO + ".",
        ],
      },
      {
        titulo: "4f. Jogar em dupla ou em grupo (só se você usar)",
        parrafos: [
          "Se você criar uma sala ou entrar em uma com um código, o Firebase guarda por um dia: o jogo, seu primeiro nome, a bandeira do país do seu celular e seu resultado (pontos ou tempo). As pessoas da sala podem ver, assim como a tela da sala em kryphorlabs.com, que só funciona com o código. Depois de um dia a sala é apagada sozinha.",
        ],
      },
      {
        titulo: "4g. Palavras que a Maru aprende",
        parrafos: [
          "No Stop, se você escrever uma palavra que a Maru não conhece, ela é enviada para revisão com a categoria e o número anônimo do seu celular (para evitar abusos). Nosso próprio servidor revisa: procura no Wikcionário e na Wikipédia e decide com uma inteligência artificial que roda em nossos equipamentos, sem enviar a outras empresas. Se estiver certa, entra no dicionário da Maru para todos, sem nenhum dado seu.",
          "As notificações do chat são opcionais: se você ativar, o Firebase guarda o código de notificações do seu celular, só para avisar que você tem uma mensagem (nunca o texto). Se desativar, esse código é apagado. O que você escreve sem internet fica guardado cifrado no seu celular até ser enviado.",
        ],
      },
      {
        titulo: "5. Publicidade (Google AdMob)",
        parrafos: [
          "Maru é grátis e mostra um anúncio pequeno na parte de baixo, fornecido pelo Google AdMob. Você também pode assistir a um vídeo para ganhar rubis, sempre e só se escolher. Se você comprar o \"Maru sem anúncios\", a faixa de anúncios desaparece.",
          "Pedimos ao Google anúncios não personalizados (não baseados nos seus interesses). Mesmo assim, para mostrar e medir os anúncios e prevenir fraudes, o AdMob pode coletar dados como o identificador de publicidade do dispositivo, o modelo do celular, o idioma, o país aproximado e como você interage com os anúncios. O Google trata esses dados conforme sua própria política: https://policies.google.com/privacy",
          "Você pode redefinir ou excluir seu identificador de publicidade nos ajustes do celular (Google → Anúncios).",
        ],
      },
      {
        titulo: "6. Permissões",
        lista: [
          "Internet: para mostrar os anúncios e, só se você usar, para o xadrez on-line, o ranking mundial, o chat da janela e a cópia do seu progresso.",
          "Vibração: para dar uma resposta suave ao tocar.",
          "Manter a tela ligada enquanto o app está aberto (não exige permissões especiais).",
          "Notificações: só se você permitir. São usadas para o lembrete diário (se você ativar) e para um aviso gentil após 3 dias sem jogar. São programadas no seu celular; nada é enviado pela internet.",
          "Compras no Google Play: só se você escolher comprar o \"Maru sem anúncios\", um pacote de rubis ou fazer uma contribuição voluntária. Tudo é opcional. O pagamento é processado pelo Google Play; o Maru não recebe nem guarda dados do seu cartão. O app só guarda no seu celular que a compra já foi entregue, para não entregá-la duas vezes.",
        ],
      },
      {
        titulo: "7. Como apagar seus dados",
        parrafos: [
          "Como seu progresso fica só no celular, você pode apagá-lo quando quiser desinstalando o app ou limpando os dados dele nos ajustes do celular (Apps → Maru → Armazenamento → Limpar dados).",
          "O que está na internet (ranking, chat e cópia com o Google) pode ser apagado dentro do app (itens 4b, 4d e 4e) ou pedindo para " + CORREO + ": apagamos em até 15 dias úteis.",
        ],
      },
      {
        titulo: "8. Menores de idade",
        parrafos: [
          "Maru foi pensado para adultos, especialmente pessoas idosas. Não é direcionado a menores de 13 anos e não coletamos intencionalmente dados de menores.",
        ],
      },
      {
        titulo: "9. Mudanças e contato",
        parrafos: [
          "Se esta política mudar, publicaremos a nova versão nesta mesma página.",
          "Para qualquer dúvida sobre privacidade, escreva para " + CORREO + ". Respondemos em até 15 dias úteis.",
        ],
      },
    ],
  },
];

export default function PrivacidadMaruPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-8">
          <p className="font-poppins font-semibold text-xs tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            Kryphor Labs
          </p>
          <h1 className="font-poppins font-bold text-4xl mb-3" style={{ color: "var(--fg)" }}>
            Maru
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
