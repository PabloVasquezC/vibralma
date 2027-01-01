import Image from "next/image"
import { Cotizar } from "@/components/cotizar"
import { Gong } from "@/components/gong"
import { Talleres } from "@/components/talleres"
import {
  aceites, contacto, empresas, esMuestra, experiencias, queTraer, sesiones, wa, type Sesion,
} from "@/lib/vibralma"

// La agenda se recalcula sola: cuando una sesión termina, pasa a las anteriores.
export const revalidate = 1800

const zona = "America/Santiago"
const parte = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("es-CL", { timeZone: zona, ...o }).format(new Date(iso))
const hora = (iso: string) => parte(iso, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
const fechaLarga = (iso: string) => parte(iso, { weekday: "long", day: "numeric", month: "long" }).replace(",", "")

function enlaceCalendario(s: Sesion) {
  const f = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "")
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `${s.titulo}, Vibralma`,
    dates: `${f(s.inicio)}/${f(s.fin)}`,
    location: s.lugar,
    details: `${s.aporte}. Trae: ${queTraer.join(", ").toLowerCase()}.`,
  })
  return `https://calendar.google.com/calendar/render?${q}`
}

const Marca = ({ children }: { children: React.ReactNode }) =>
  esMuestra ? <span className="marca">{children}</span> : null

function TarjetaSesion({ s }: { s: Sesion }) {
  return (
    <article className="sesion">
      <div className="sesion-fecha">
        <span>{parte(s.inicio, { weekday: "long" })}</span>
        <strong>{parte(s.inicio, { day: "numeric" })}</strong>
        <span>{parte(s.inicio, { month: "long" })}</span>
      </div>
      <div className="sesion-datos">
        <h3>{s.titulo}</h3>
        {s.ejemplo && <Marca>Fecha de ejemplo</Marca>}
        <p className="sesion-clave">
          {hora(s.inicio)} a {hora(s.fin)} horas
          <br />
          {s.mapa ? (
            <a href={s.mapa} target="_blank" rel="noopener noreferrer">{s.lugar}</a>
          ) : s.lugar}
          <br />
          {s.aporte}
        </p>
        <p>{s.detalle}</p>
        <div className="acciones">
          {s.ingreso === "cupos" && (
            <a
              className="btn btn-tinta"
              href={wa(`Hola Hugo, quiero inscribirme en la sesión del ${fechaLarga(s.inicio)} en ${s.lugar}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Inscribirme por WhatsApp
            </a>
          )}
          <a
            className={s.ingreso === "cupos" ? "enlace" : "btn btn-tinta"}
            href={enlaceCalendario(s)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Guardar en mi calendario
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Inicio() {
  const ahora = Date.now()
  const proximas = sesiones
    .filter((s) => Date.parse(s.fin) > ahora)
    .sort((a, b) => Date.parse(a.inicio) - Date.parse(b.inicio))
  const anteriores = sesiones
    .filter((s) => Date.parse(s.fin) <= ahora && !s.ejemplo)
    .sort((a, b) => Date.parse(b.inicio) - Date.parse(a.inicio))
    .slice(0, 3)

  return (
    <>
      {esMuestra && (
        <p className="aviso">Propuesta para Vibralma. Lo marcado en amarillo falta confirmarlo.</p>
      )}

      <header className="barra">
        <a href="#inicio" className="logo">
          <Image src="/muestra/logo.png" alt="Vibralma, sonidos ancestrales" width={775} height={499} priority />
        </a>
        <nav aria-label="Secciones">
          <a href="#sesiones">Sesiones</a>
          <a href="#empresas">Empresas</a>
          <a href="#talleres">Talleres</a>
          <a href="#aceites">Aceites</a>
        </nav>
        <a className="btn btn-tinta" href={wa("Hola Hugo, tengo una consulta sobre Vibralma.")} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </header>

      <main>
        <section className="portada" id="inicio">
          <div className="portada-texto">
            <h1>Sonidos que sanan tu esencia</h1>
            <p>
              Terapia de sonidos en Curicó con gongs, cuencos y tambores ancestrales.
              Te recuestas, cierras los ojos y el resto lo hace el sonido.
            </p>
            <div className="acciones">
              <a className="btn btn-oro" href="#sesiones">Ver próximas sesiones</a>
              <a className="btn btn-claro" href="#empresas">Llevarla a mi empresa</a>
            </div>
          </div>
          <Gong />
        </section>

        <section className="seccion sesiones" id="sesiones">
          <div className="sesiones-lista">
            <h2>Próximas sesiones</h2>
            {proximas.length ? (
              proximas.map((s) => <TarjetaSesion key={s.inicio} s={s} />)
            ) : (
              <div className="sin-fecha">
                <p>La próxima fecha se anuncia pronto. Escríbenos y te avisamos apenas esté lista.</p>
                <a className="btn btn-tinta" href={wa("Hola Hugo, avísame cuando haya una nueva sesión de sonidos.")} target="_blank" rel="noopener noreferrer">
                  Avísenme por WhatsApp
                </a>
              </div>
            )}
            <div className="anteriores">
              <h3>Últimos encuentros</h3>
              <ul>
                {anteriores.map((s) => (
                  <li key={s.inicio}>
                    <span>{parte(s.inicio, { day: "numeric", month: "long" })}</span> {s.lugar}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="primera-vez">
            <Image src="/muestra/plaza.webp" alt="Decenas de personas recostadas en el pasto durante una sesión en Plaza La Estrella" width={773} height={535} sizes="(max-width: 900px) 100vw, 480px" />
            <h3>Si es tu primera vez</h3>
            <p>Llega 15 minutos antes para acomodarte. Dura una hora y no necesitas experiencia.</p>
            <p>Trae esto contigo:</p>
            <ul>{queTraer.map((q) => <li key={q}>{q}</li>)}</ul>
          </aside>
        </section>

        <section className="empresas" id="empresas">
          <div className="seccion empresas-grilla">
            <div>
              <h2>Una pausa de verdad para tu equipo</h2>
              <p className="bajada">
                Vamos a tu empresa o los recibimos en nuestro espacio. Puede ser una sesión de una hora
                o un día completo con coaching laboral, trabajo en equipo y terapia de sonidos.
              </p>
              <p className="sence">
                Opción de financiarlo con franquicia tributaria SENCE. <Marca>Por confirmar</Marca>
              </p>
              <h3>Equipos que ya hicieron la pausa</h3>
              <dl>
                {empresas.casos.map((c) => (
                  <div key={c.nombre}>
                    <dt>{c.nombre}</dt>
                    <dd>{c.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="empresas-lado">
              <Image src="/muestra/empresa.webp" alt="Equipo de trabajo con los brazos en alto durante una dinámica grupal" width={777} height={644} sizes="(max-width: 900px) 100vw, 480px" />
              <Cotizar />
            </div>
            <div className="citas">
              {empresas.citas.map((c) => <blockquote key={c}>“{c}”</blockquote>)}
              <p>Equipo de Artemio, después de su sesión</p>
            </div>
          </div>
        </section>

        <section className="seccion" id="experiencias">
          <h2>También a tu medida</h2>
          <div className="experiencias">
            {experiencias.map((e) => (
              <article key={e.nombre}>
                <Image src={e.foto} alt={e.alt} width={777} height={783} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 290px" />
                <h3>{e.nombre}</h3>
                <p>{e.texto}</p>
                {e.dato && <p className="precio">{e.dato} {e.porConfirmar && <Marca>Por confirmar</Marca>}</p>}
                <a className="enlace" href={wa(e.mensaje)} target="_blank" rel="noopener noreferrer">Consultar</a>
              </article>
            ))}
          </div>
        </section>

        <section className="talleres" id="talleres">
          <div className="seccion">
            <h2>Talleres y quienes los guían</h2>
            <p className="bajada">
              Hugo Polz dirige Vibralma junto a un equipo de terapeutas y talleristas de la zona.
              Se combinan según lo que necesite tu grupo.
            </p>
            <Talleres />
          </div>
        </section>

        <section className="seccion" id="aceites">
          <h2>Aceites para seguir en casa</h2>
          <p className="bajada">
            Mezclas de aceites esenciales Kuruko, en frascos de 10 cc.
            Llevando 3 o más tienes 10% de descuento. <Marca>Por confirmar</Marca>
          </p>
          <ul className="aceites">
            {aceites.map((a) => (
              <li key={a.nombre}>
                <Image src={`/muestra/${a.foto}.webp`} alt={`Frasco de ${a.nombre}`} width={290} height={740} />
                <h3>{a.nombre}</h3>
                <p className="guia">{a.tipo}</p>
                <p>{a.notas}</p>
                <a className="enlace" href={wa(`Hola Hugo, quiero el aceite ${a.nombre}. ¿Qué valor tiene?`)} target="_blank" rel="noopener noreferrer">
                  Pedir<span className="oculto"> {a.nombre}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contacto">
        <div className="seccion">
          <div>
            <h2>Conversemos</h2>
            <p>Cuéntanos si es para ti, para tu grupo o para tu empresa.</p>
            <a className="btn btn-oro" href={wa("Hola Hugo, quiero saber más de la terapia de sonidos.")} target="_blank" rel="noopener noreferrer">
              Escribir al {contacto.telefono}
            </a>
          </div>
          <address>
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
            <span>{contacto.direccion}</span>
            <a href={contacto.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={contacto.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          </address>
          <p className="salud">
            La terapia de sonidos acompaña el bienestar y no reemplaza la atención de un profesional de la salud.
          </p>
        </div>
      </footer>
    </>
  )
}
