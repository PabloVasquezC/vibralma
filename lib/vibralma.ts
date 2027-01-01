/**
 * Todo el contenido de la página se edita aquí.
 *
 * `porConfirmar: true` muestra una marca en la página: son datos que salen de
 * publicaciones antiguas de Instagram y Vibralma todavía no los valida.
 * Cuando confirmen todo, cambiar `esMuestra` a false: se quita el aviso y la
 * página vuelve a aparecer en buscadores.
 */
export const esMuestra = true

export const contacto = {
  whatsapp: "56973343929",
  telefono: "+56 9 7334 3929",
  correo: "vibralma.sa@gmail.com",
  direccion: "Alicia Morel 2437, Curicó",
  instagram: "https://www.instagram.com/vibralma_sonidos_ancestrales/",
  facebook: "https://www.facebook.com/vibralma.sonidos.ancestrales",
}

export const wa = (texto: string) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`

export type Sesion = {
  titulo: string
  /** Fecha y hora con zona horaria de Chile. En verano es -03:00 y en invierno -04:00. */
  inicio: string
  fin: string
  lugar: string
  mapa?: string
  aporte: string
  /** "libre": se llega sin inscripción. "cupos": se pide el cupo por WhatsApp. */
  ingreso: "libre" | "cupos"
  detalle: string
  ejemplo?: boolean
}

export const sesiones: Sesion[] = [
  {
    titulo: "Primera terapia de sonidos del 2027",
    inicio: "2027-01-03T19:00:00-03:00",
    fin: "2027-01-03T20:00:00-03:00",
    lugar: "Plaza La Estrella, Curicó",
    mapa: "https://maps.app.goo.gl/GtZ2MqQHEM7b8Guu9",
    aporte: "Aporte voluntario",
    ingreso: "libre",
    detalle: "Al aire libre, para abrir el año en calma. No necesitas inscribirte.",
  },
  {
    titulo: "Terapia de sonidos en Villa Rauquén",
    inicio: "2027-01-29T20:00:00-03:00",
    fin: "2027-01-29T21:00:00-03:00",
    lugar: "Nueva Sede Social de Villa Rauquén, Curicó",
    mapa: "https://maps.app.goo.gl/8v3dxpcUriQ1CjCJ8",
    aporte: "Aporte voluntario, sugerido $5.000",
    ingreso: "cupos",
    detalle: "Espacio cerrado con cupos limitados. Tu inscripción asegura tu lugar.",
    ejemplo: true,
  },
  {
    titulo: "Última terapia de sonidos del 2026",
    inicio: "2026-12-27T19:00:00-03:00",
    fin: "2026-12-27T20:00:00-03:00",
    lugar: "Plaza La Estrella, Curicó",
    aporte: "Aporte voluntario",
    ingreso: "libre",
    detalle: "",
  },
  {
    titulo: "Terapia de sonidos en Villa Rauquén",
    inicio: "2026-11-21T20:00:00-03:00",
    fin: "2026-11-21T21:00:00-03:00",
    lugar: "Sede Social de Villa Rauquén, Curicó",
    aporte: "Aporte voluntario",
    ingreso: "cupos",
    detalle: "",
  },
  {
    titulo: "Terapia de sonidos en Villa Rauquén",
    inicio: "2026-11-01T20:00:00-03:00",
    fin: "2026-11-01T21:00:00-03:00",
    lugar: "Sede Social de Villa Rauquén, Curicó",
    aporte: "Aporte voluntario",
    ingreso: "cupos",
    detalle: "",
  },
]

export const queTraer = ["Mat o colchoneta", "Manta", "Cojín", "Ropa cómoda"]

export const experiencias = [
  {
    nombre: "Sesión individual",
    texto: "45 minutos de sonido solo para ti, con cuencos y gong.",
    dato: "$40.000",
    porConfirmar: true,
    foto: "/muestra/cuenco.webp",
    alt: "Mujer recostada con los ojos cubiertos junto a un cuenco tibetano",
    mensaje: "Hola Hugo, quiero agendar una sesión individual de terapia de sonidos.",
  },
  {
    nombre: "Con tu grupo",
    texto: "Cumpleaños, despedidas de soltera o un encuentro de amigas, con aromaterapia.",
    foto: "/muestra/grupo.webp",
    alt: "Hugo junto a cuatro amigas después de una sesión",
    mensaje: "Hola Hugo, quiero organizar una sesión de sonidos para un grupo.",
  },
  {
    nombre: "Flotando en el agua",
    texto: "Recostado sobre el agua mientras suenan los cuencos. Máximo 10 personas.",
    foto: "/muestra/agua.webp",
    alt: "Hugo toca cuencos de cuarzo al borde de una piscina con personas flotando",
    mensaje: "Hola Hugo, quiero saber cuándo es la próxima sesión flotando en el agua.",
  },
  {
    nombre: "En tu casa o celebración",
    texto: "Una sesión en tu espacio, o una ceremonia de unión para tu pareja y los tuyos.",
    foto: "/muestra/casa.webp",
    alt: "Sesión de sonidos dentro de una casa, con personas recostadas frente al gong",
    mensaje: "Hola Hugo, quiero una sesión de sonidos en mi casa o para una ceremonia.",
  },
]

export const empresas = {
  casos: [
    {
      nombre: "Artemio Servicio Logístico de Exportación",
      texto: "Hace años que detienen la jornada cada cierto tiempo para una terapia de sonidos con aromaterapia.",
    },
    {
      nombre: "Exportadora Blossom",
      texto: "26 colaboradores en un día completo de coaching laboral, trabajo en equipo y terapia de sonidos.",
    },
    {
      nombre: "Escuela Grecia, Curicó",
      texto: "Una sesión para el equipo de la escuela, con relajación profunda al terminar la jornada.",
    },
  ],
  citas: [
    "Totalmente necesaria para el equipo",
    "Experiencia única, primera vez y totalmente recomendable",
  ],
}

export type Taller = { nombre: string; guia?: string; foto?: string; texto: string }

export const talleres: { grupo: string; items: Taller[] }[] = [
  {
    grupo: "Sonido",
    items: [
      { nombre: "Terapia de sonidos", guia: "Hugo", foto: "hugo", texto: "Cuencos, gongs y tambores para bajar el ritmo y descansar de verdad." },
      { nombre: "Musicoterapia", guia: "Cristian", foto: "cristian-m", texto: "Ritmo, melodía y escucha para expresarse. No hace falta saber música." },
      { nombre: "Viaje con hang drum", guia: "Claudio", foto: "claudio", texto: "Las melodías de un solo instrumento para entrar en meditación." },
      { nombre: "Cuentacuentos", texto: "Historias para hacer una pausa y volver a imaginar." },
    ],
  },
  {
    grupo: "Cuerpo y movimiento",
    items: [
      { nombre: "Yoga terapéutico", guia: "Marion", foto: "marion", texto: "Postura y respiración para aliviar espalda, cuello y articulaciones." },
      { nombre: "Chi kung", guia: "Felipe", foto: "felipe", texto: "Movimiento suave y respiración, una práctica china milenaria." },
      { nombre: "Movimiento consciente", guia: "Francisco", foto: "francisco", texto: "Estiramientos guiados para soltar la tensión de estar sentado." },
      { nombre: "Masoterapia", guia: "Natalia", foto: "natalia", texto: "Masajes de cuello, hombros y espalda en el lugar de trabajo." },
      { nombre: "Biodanza", guia: "Betzabe", foto: "betzabe", texto: "Música y encuentro para moverse, soltar y reírse en grupo." },
      { nombre: "Danza circular", guia: "Nancy", foto: "nancy", texto: "Danzas en ronda, sin experiencia previa, para sentirse parte." },
      { nombre: "Danza africana", texto: "Percusión y movimiento para recargar energía." },
      { nombre: "Zumba", guia: "Fabian", foto: "fabian", texto: "Baile y música latina para una pausa activa." },
      { nombre: "Defensa personal", guia: "Cristian", foto: "cristian-d", texto: "Técnicas básicas, respiración y seguridad en uno mismo." },
    ],
  },
  {
    grupo: "Mente y emoción",
    items: [
      { nombre: "Coaching psicológico laboral", guia: "Alexis", foto: "alexis", texto: "Comunicación, liderazgo y prevención del burnout." },
      { nombre: "Bienestar y comunicación", guia: "Estefy", foto: "estefy", texto: "Manejo del estrés, escucha activa y resolución de conflictos." },
      { nombre: "Arteterapia", guia: "Carolina", foto: "carolina", texto: "Pintar, dibujar o modelar lo que cuesta decir con palabras." },
      { nombre: "Conexión interior", guia: "Javiera", foto: "javiera", texto: "Meditación y movimiento intuitivo para volver al centro." },
      { nombre: "Aromaterapia", texto: "Cómo usar aceites esenciales en el autocuidado de todos los días." },
    ],
  },
  {
    grupo: "Trabajo en equipo",
    items: [
      { nombre: "Dinámicas y juegos", guia: "Pia", foto: "pia", texto: "Juegos de grupo para confiar, comunicarse y relajar el ambiente." },
      { nombre: "Ludoteca móvil", guia: "Eduardo", foto: "eduardo", texto: "Juegos de madera y desafíos que llegan hasta tu oficina." },
      { nombre: "Gastronomía integral", texto: "Desayunos, coffee breaks y almuerzos saludables para la jornada." },
    ],
  },
]

export const aceites = [
  { nombre: "Energía Zen", tipo: "Antiestrés", foto: "energia-zen", notas: "Naranja, limón y romero" },
  { nombre: "Prana Vayu", tipo: "Aire vital", foto: "prana-vayu", notas: "Eucalipto, ravintsara, pino, menta y lavanda" },
  { nombre: "Shanti", tipo: "Equilibrio vital", foto: "shanti", notas: "Lavanda, citronela, naranja, cedro y canela" },
  { nombre: "Shuddhi", tipo: "Purificación", foto: "shuddhi", notas: "Citronela, palmarosa, pomelo y árbol del té" },
  { nombre: "Vishram", tipo: "Dulces sueños", foto: "vishram", notas: "Lavanda, manzanilla, cedro y madera de ho" },
]
