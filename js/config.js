/* =====================================================================
   ✏️  EDITA SOLO ESTE ARCHIVO
   Aquí cambias nombres, fechas, textos y fotos.
   Las fotos van en la carpeta /fotos.
   "pos" mueve el encuadre de una foto (ej. "center 30%" = mostrar más arriba).
   Si una foto todavía no existe, se ve un recuadro indicando qué archivo
   falta. Si a un recuerdo le pones foto: "" se muestra sin foto.
   ===================================================================== */

const CONFIG = {
  ella: "Iviana",
  el: "Jeancarlos",

  // Fecha en que se reencontraron (AAAA-MM-DDTHH:MM:SS) → alimenta el contador
  fechaInicio: "2026-10-18T00:00:00",

  // Música de fondo: guarda el archivo como musica/coming-up-roses.mp3
  musica: "musica/coming-up-roses.mp3",
  musicaTitulo: "Coming Up Roses — Harry Styles",

  bienvenida: {
    texto: "Mi vida, hice algo solo para ti…",
    boton: "Ábrelo 🥀",
  },

  portada: {
    antes: "Para la niña que nunca pude olvidar",
    titulo: "Lo nuestro",
    subtitulo: "Una historia que empezó en el colegio y que la vida nos devolvió",
    foto: "fotos/portada.jpg",
    pos: "center 30%",
  },

  contador: {
    etiqueta: "Desde que nos reencontramos",
    nota: "…y quiero que este número nunca deje de crecer.",
  },

  comoEmpezo: {
    titulo: "Así empezó todo",
    texto: [
      "Nos conocimos en el colegio. Éramos unos chicos, pero ya desde ahí había algo en ti que me hacía sentir distinto.",
      "Salimos, reímos, nos hicimos novios… y aunque la vida nos separó por un tiempo, nunca dejaste de ser esa persona que llevaba guardada en el corazón.",
    ],
    foto: "fotos/inicio.jpg",
    pos: "center 25%",
  },

  // Texto grande que se ilumina palabra por palabra al bajar
  sinDecirlo: {
    etiqueta: "Nunca te olvidé",
    texto:
      "Pasaron casi ocho años y nunca pude olvidarte. Nos volvimos a ver para cerrar un ciclo, para despedirnos de los recuerdos… y en lugar de decirnos adiós, nos volvimos a enamorar.",
  },

  // Línea del tiempo. { capitulo } crea un separador.  foto: "" = sin foto
  recuerdos: [
    { capitulo: "Capítulo I", subtitulo: "El colegio" },
    {
      fecha: "En el colegio",
      titulo: "Nuestras primeras salidas",
      texto: "Unos chicos nerviosos que no sabían que estaban empezando algo que iba a durar toda la vida.",
      foto: "fotos/primeras-citas.jpg",
    },
    {
      fecha: "Carnaval",
      titulo: "Jugando carnaval",
      texto: "Mojados, riéndonos sin parar… uno de esos días que se quedan para siempre.",
      foto: "fotos/carnaval.jpg",
      pos: "center 25%",
    },
    {
      fecha: "Ese verano",
      titulo: "Nuestra ida a la playa",
      texto: "El mar, el sol y tú. Desde entonces la playa me recuerda a ti.",
      foto: "fotos/playa.jpg",
      pos: "center 30%",
    },
    {
      fecha: "El gran día",
      titulo: "Cuando te pedí que fueras mi novia…",
      texto: "…y no entendiste 😂. Me tocó explicarte, pero al final dijiste que sí.",
      foto: "",
    },

    { capitulo: "8 años después…", subtitulo: "El reencuentro" },
    {
      fecha: "Otra vez",
      titulo: "Cuando nos volvimos a escribir",
      texto: "Un mensaje después de tanto tiempo, y fue como si nunca nos hubiéramos ido.",
      foto: "",
    },
    {
      fecha: "Juntos de nuevo",
      titulo: "Nuestra salida al Budokan",
      texto: "Volver a verte, volver a reír contigo. Ahí supe que nada había cambiado.",
      foto: "fotos/budokan.jpg",
    },
    {
      fecha: "Cuando más lo necesité",
      titulo: "Cuando me accidenté",
      texto: "Estuviste ahí, a mi lado, sin que te lo pidiera. Nunca voy a olvidar cómo me cuidaste.",
      foto: "fotos/accidente.jpg",
      pos: "center 20%",
    },
    {
      fecha: "Hoy",
      titulo: "Y lo que viene…",
      texto: "Esta vez quiero que sea para siempre.",
      foto: "",
    },
  ],

  // Tarjetas que se deslizan de lado
  delatan: {
    titulo: "Las cosas que nos delatan",
    cosas: [
      { icono: "👀", texto: "Cómo nos buscamos con la mirada aunque haya más gente" },
      { icono: "🥹", texto: "Que nos decimos “mi vida”, y cada vez me encanta más" },
      { icono: "😊", texto: "Esa sonrisa tonta que se nos escapa cuando hablamos" },
      { icono: "📱", texto: "Los mensajes de buenos días y buenas noches que nunca faltan" },
      { icono: "🤝", texto: "Cómo nos cuidamos sin que nadie nos lo pida" },
      { icono: "⏳", texto: "Que ocho años no fueron suficientes para olvidarnos" },
      { icono: "💜", texto: "Que los dos lo sabemos, aunque nunca lo hayamos dicho" },
    ],
  },

  frase: {
    texto: "Nunca te lo he pedido oficialmente, pero no hizo falta: lo sabemos por cómo nos miramos.",
    autor: "— Para ti, mi vida",
  },

  // Canciones que me recuerdan a ti
  canciones: {
    etiqueta: "Lo que suena cuando pienso en ti",
    titulo: "Canciones que me recuerdan a ti",
    fondo: {
      titulo: "Coming Up Roses",
      artista: "Harry Styles",
      texto: "Es la canción que más escucho, y no sé por qué, pero siempre me recuerda a ti. Es la que está sonando ahora mismo.",
    },
    dango: {
      titulo: "Dango Daikazoku",
      artista: "Clannad",
      texto: "Cada vez que escucho algo de ese anime, o esta canción, me acuerdo de cuando me la cantaste 😂. Fue de lo más gracioso… y de lo más tierno.",
      archivo: "musica/dango.mp3",
    },
    nota: "Todavía no tenemos una canción nuestra… pero ya la vamos a encontrar.",
  },

  // Álbum (3 fotos)
  collage: {
    titulo: "Nuestro pequeño álbum",
    fotos: [
      { foto: "fotos/album-1.jpg", texto: "un recuerdo bonito", pos: "center 40%" },
      { foto: "fotos/album-2.jpg", texto: "nosotros", pos: "center 55%" },
      { foto: "fotos/album-3.jpg", texto: "la foto que me tomaste", pos: "center 30%" },
    ],
  },

  razones: [
    "Tu sonrisa, que sigue siendo la misma del colegio",
    "Cómo me miras cuando crees que no me doy cuenta",
    "Que estuviste conmigo cuando más lo necesité",
    "Cómo suena “mi vida” cuando lo dices tú",
    "Lo fuerte que eres, aunque a veces no lo veas",
    "Tu risa, mi sonido favorito",
    "Que contigo puedo ser yo mismo",
    "Que me haces querer ser mejor cada día",
    "Simplemente, porque eres tú",
  ],

  promesas: {
    titulo: "Lo que te prometo",
    lista: [
      "Cuidar tu corazón como lo más valioso que tengo",
      "Que conmigo siempre vas a estar a salvo",
      "Escucharte siempre, aunque sea algo pequeño",
      "Nunca hacerte sentir menos de lo que vales",
      "No dejar de elegirte, ni un solo día",
    ],
  },

  carta: {
    saludo: "Mi vida:",
    parrafos: [
      "Hice esta página para guardar un pedacito de nuestra historia, desde aquellos días del colegio hasta hoy.",
      "Durante casi ocho años nunca pude sacarte de mi cabeza. Cuando nos reencontramos, se suponía que era para cerrar ese ciclo… pero bastó volver a verte para entender que lo nuestro nunca se terminó.",
      "Sé que el corazón a veces tiene miedo, y está bien. No necesito que me creas con palabras: te lo voy a demostrar todos los días, con paciencia, con respeto y con todo el amor que tengo.",
      "Ojalá que esta vez sea la definitiva. Yo, por mi parte, ya te elegí.",
    ],
    firma: "Con todo mi amor,",
  },

  antesDePreguntar: {
    titulo: "Una cosa más…",
    texto: [
      "La primera vez que te lo pedí, en el colegio, no entendiste 😂. Así que esta vez te lo voy a preguntar bien clarito.",
      "Y sé que algo así se pregunta en persona, mirándote a los ojos y tomándote de la mano. Lo voy a hacer, te lo prometo… pero no podía esperar para preguntártelo por aquí de nuevo.",
    ],
  },

  pregunta: {
    texto: "Iviana, ¿quieres ser mi novia?",
    aclaracion: "(otra vez 😅)",
    si: "Sí 💜",
    no: "No",
    noTextos: ["¿Segura?", "Piénsalo bien 🥺", "¿De verdad?", "No te creo", "Último intento…", "😢", "…"],
    sinNo: "Ya no hay opción de decir que no 😌",
  },

  respuesta: {
    titulo: "¡Lo sabía! 💜",
    texto: "Y esta vez sí entendiste la pregunta 😂. Siempre lo supe. Ahora solo me falta preguntártelo en persona… así que prepárate 😉",
    firma: "Te amo, mi vida.",
  },
};
