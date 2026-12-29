import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad — Mi Devocionario | Kryphor Labs",
  description:
    "Política de privacidad de Mi Devocionario, app de oración católica desarrollada por Kryphor Labs.",
};

export default function PrivacidadMiDevocionarioPage() {
  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "var(--bg)" }}>
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14">

        <div className="mb-10">
          <p className="font-poppins font-semibold text-xs tracking-widest uppercase mb-3"
            style={{ color: "var(--accent)" }}>
            Kryphor Labs
          </p>
          <h1 className="font-poppins font-bold text-4xl mb-3"
            style={{ color: "var(--fg)" }}>
            Política de Privacidad
          </h1>
          <p className="font-poppins font-semibold text-xl mb-3"
            style={{ color: "var(--fg)" }}>
            Mi Devocionario
          </p>
          <p className="font-inter text-sm" style={{ color: "var(--fg-muted)" }}>
            Última actualización: diciembre de 2026
          </p>
        </div>

        <div
          className="glass rounded-3xl p-8 sm:p-10 space-y-8 font-inter leading-relaxed"
          style={{ color: "var(--fg-muted)" }}
        >
          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              1. Información que recopilamos
            </h2>
            <p className="mb-3">
              Mi Devocionario <strong style={{ color: "var(--fg)" }}>no pide cuenta ni correo</strong>. Solo si usas «Rezar en grupo» o «En su memoria» se guardan algunos datos en internet, como se explica en el punto 2.
            </p>
            <p className="mb-3">La app almacena localmente en tu dispositivo:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Tu progreso en novenas y el santo rosario</li>
              <li>Tus intenciones de oración (guardadas solo en tu teléfono)</li>
              <li>Tus preferencias de configuración (idioma, tema, tamaño de texto, notificaciones)</li>
              <li>Tu nombre de usuario, si decides ingresarlo (opcional)</li>
            </ul>
            <p className="mt-3">
              Esta información no sale de tu dispositivo.
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              2. Lo que compartes con otras personas
            </h2>
            <p className="mb-3">
              Estas dos opciones usan Firebase (Google) con un identificador anónimo del dispositivo. Nada de esto se usa
              para publicidad.
            </p>
            <p className="mb-3">
              <strong style={{ color: "var(--fg)" }}>Rezar en grupo.</strong> Se guardan el código del grupo, el nombre que escribas, qué se está rezando y en qué
              oración va. Solo lo ve quien tiene el código. Al salir del grupo se borra tu nombre de la lista.
            </p>
            <p className="mb-3">
              <strong style={{ color: "var(--fg)" }}>En su memoria.</strong> Quien crea un recuerdo guarda el nombre de la persona que falleció. Quienes tienen el
              código o el enlace pueden leer el recuerdo y dejar unas palabras, desde la app o desde kryphorlabs.com/memoria,
              con el nombre con que quieran firmar. El recuerdo se conserva hasta que quien lo creó lo borre.
            </p>
            <p>
              Cada persona puede quitar lo que escribió desde el mismo dispositivo. Quien creó el recuerdo puede quitar
              cualquier mensaje, dejar de recibir más o borrarlo todo desde la app. Cualquiera puede reportar un mensaje. Si
              necesitas ayuda para borrar un recuerdo, escríbenos con el código a kryphorlabs@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              2.1. Oraciones en voz alta
            </h2>
            <p className="mb-3">
              Las oraciones se escuchan con audios ya grabados que la app descarga de nuestro servidor o de Cloudflare; para eso
              no se envía ningún dato tuyo.
            </p>
            <p>
              Si escribes tu intención o los nombres de tus seres queridos, para decirlos con la misma voz la app envía solo
              ese texto y el idioma a nuestro servidor, que lo convierte en audio con el servicio de voz de{" "}
              <strong style={{ color: "var(--fg)" }}>Microsoft Azure</strong>. No guardamos registros de esas solicitudes ni
              quién las hizo; el audio queda guardado en tu teléfono para no pedirlo otra vez. Solo cuando una misma frase la
              piden al menos tres personas distintas (por ejemplo, «por las benditas almas del purgatorio») guardamos su audio
              para decirla más rápido a todos, sin saber quién la pidió. Si no hay conexión, lo dice la voz de tu teléfono.
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              3. Publicidad (Google AdMob)
            </h2>
            <p className="mb-3">
              Mi Devocionario muestra anuncios proporcionados por <strong style={{ color: "var(--fg)" }}>Google AdMob</strong> para mantenerse gratuita.
            </p>
            <p className="mb-3">AdMob puede recopilar y usar datos no personales como:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Tipo y modelo de dispositivo</li>
              <li>País e idioma del sistema</li>
              <li>Identificador publicitario del dispositivo (GAID/IDFA)</li>
            </ul>
            <p className="mt-3">
              Puedes desactivar los anuncios personalizados en{" "}
              <strong style={{ color: "var(--fg)" }}>Ajustes del dispositivo → Google → Anuncios</strong>.
              Consulta la política de Google en{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--accent)" }}
              >
                policies.google.com/privacy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              4. Notificaciones
            </h2>
            <p>
              Si activas el recordatorio diario de oración, la app programa una{" "}
              <strong style={{ color: "var(--fg)" }}>notificación local</strong> en tu
              dispositivo a la hora que elijas. No se envía ningún dato a servidores externos para
              este fin.
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              5. Permisos de la aplicación
            </h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong style={{ color: "var(--fg)" }}>INTERNET</strong> — necesario para
                mostrar publicidad de AdMob, rezar en grupo, compartir recuerdos y descargar los audios de las oraciones
              </li>
              <li>
                <strong style={{ color: "var(--fg)" }}>POST_NOTIFICATIONS</strong> — para
                enviar el recordatorio diario de oración
              </li>
              <li>
                <strong style={{ color: "var(--fg)" }}>RECEIVE_BOOT_COMPLETED</strong> —
                para reprogramar el recordatorio tras reiniciar el dispositivo
              </li>
              <li>
                <strong style={{ color: "var(--fg)" }}>SCHEDULE_EXACT_ALARM</strong> —
                para que la notificación llegue exactamente a la hora elegida por el usuario
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              6. Menores de edad
            </h2>
            <p>
              Mi Devocionario es apta para todo público. No recopilamos intencionalmente datos
              personales de menores de 13 años. Si eres padre o tutor y tienes alguna inquietud,
              contáctanos.
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              7. Derechos sobre tus datos
            </h2>
            <p className="mb-3">
              Los datos que se guardan en tu dispositivo puedes eliminarlos en
              cualquier momento desde:{" "}
              <strong style={{ color: "var(--fg)" }}>
                Configuración → Datos → Restablecer progreso
              </strong>{" "}
              dentro de la app, o desinstalando la aplicación.
            </p>
            <p>
              Para cualquier consulta adicional sobre privacidad, escríbenos a{" "}
              <a
                href="mailto:kryphorlabs@gmail.com"
                style={{ color: "var(--accent)" }}
              >
                kryphorlabs@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              8. Cambios a esta política
            </h2>
            <p>
              Cualquier actualización será publicada en esta página. El uso continuado de la app
              implica la aceptación de la política vigente.
            </p>
          </section>

          <section>
            <h2 className="font-poppins font-bold text-xl mb-3"
              style={{ color: "var(--fg)" }}>
              9. Contacto
            </h2>
            <p>
              Desarrollado por{" "}
              <strong style={{ color: "var(--fg)" }}>Kryphor Labs</strong>
              . Para preguntas sobre privacidad:{" "}
              <a
                href="mailto:kryphorlabs@gmail.com"
                style={{ color: "var(--accent)" }}
              >
                kryphorlabs@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
