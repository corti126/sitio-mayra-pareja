/**
 * Calendario de Adviento — 30 regalos para diciembre de 2026.
 *
 * Este archivo está pensado para que lo edites a mano. Cada regalo tiene:
 *
 *   dia         número del 1 al 30 (obligatorio, no repetir)
 *   titulo      título del regalo (se ve en el casillero y en el modal)
 *   descripcion una línea corta para el modal
 *   tipo        'texto' | 'imagen' | 'audio' | 'video' | 'enlace' | 'vale' | 'quiz'
 *   contenido   el texto principal del regalo (separamos párrafos con \n)
 *
 * Opcionales:
 *   imagen      ruta local: '/images/advent/dia-03.jpg'   → public/images/advent/
 *   audio       ruta local: '/audio/advent/dia-05.mp3'    → public/audio/advent/
 *   video       ruta local: '/videos/advent/dia-14.mp4'   → public/videos/advent/
 *   enlace      URL externa (Spotify, YouTube, Maps, etc.)
 *   botonEnlace texto del botón del enlace (por defecto "Abrir enlace")
 *   tamano      'pequeno' | 'mediano' | 'grande' | 'especial'
 *   destacado   true para resaltar el casillero (días 24 y 30)
 *   vale        { titulo, detalle } para los días con vale canjeable
 *   preguntas   solo tipo 'quiz': [{ id, enunciado, pista?, aceptadas: [...] }]
 *               'aceptadas' es la lista de respuestas que se dan por correctas
 *               (se comparan sin distinguir mayúsculas ni acentos).
 *
 * ATENCIÓN: el contenido se muestra solo si el campo tiene valor. Dejar en null
 * el que no vayas a usar (no genera errores ni imágenes rotas).
 *
 * Un regalo puede tener UNA foto (campo `imagen`) o VARIAS (campo `imagenes`,
 * un array de rutas): '/images/advent/futuro-1.jpeg'.
 *
 * Día 9 — falta subir el archivo:
 *   fotos      → 10 y 23 todavía sin foto
 *   video      → 14
 *   enlaces    → 13 (mapa) y 15 (playlist)
 *   vales      → 16, 21, 27 (ya funcionan, solo queda el texto)
 *   Listos:    3 (foto), 4 (canción de Spotify), 5 (audio), 9 (4 fotos)
 */

export const adventCalendar = [
  {
    dia: 1,
    titulo: 'Una carta de bienvenida',
    descripcion: 'Lo primero que querés leer este diciembre.',
    tipo: 'texto',
    contenido:
      'Bienvenida a diciembre mi amor.\n\nTe armé este calendario de adviento porque querias uno y para que cada día encuentres algo mío: Foto, canción, boludez o un regalo de verdad.\n\nNo hace falta que los abras a la hora exacta, sino cuando puedas, cuando te acuerdes, cuando tengas ganas.\n\nGracias por este año. Gracias por elegirme. Arrancamos con el día uno que solo va a ser esta presentación porque no tuve tantas ideas',
    tamano: 'pequeno',
  },
  {
    dia: 2,
    titulo: '6 cosas que amo de vos',
    descripcion: 'Una lista que me pedis bastante.',
    tipo: 'texto',
    contenido:
      '1. Cómo cuidás a la gente que querés.\n2. Tu forma de enojarte y no aguantar la risa.\n3. Tu paciencia conmigo.\n4. Cómo me escuchás cuando cuento algo que me importa.\n5. Tu honestidad, aunque a veces me duela.\n6. Que me elijas todos los días.',
    tamano: 'grande',
  },
  {
    dia: 3,
    titulo: 'Nuestra primera foto',
    descripcion: 'La que arrancó todo.',
    tipo: 'imagen',
    contenido:
      'Es la foto mas vieja que encontre nuestra',
    imagen: "/images/advent/dia-03.jpeg",
    tamano: 'mediano',
  },
  {
    dia: 4,
    titulo: 'Una canción para vos',
    descripcion: 'La escuché y pensé en vos.',
    tipo: 'enlace',
    contenido:
      'Esta canción me hizo pensar en vos apenas la escuché. Ponela con auriculares y acordate de mí.',
    enlace: "https://open.spotify.com/track/037APv7ABjTTNJzoaPqubK?autoplay_ok=1",
    botonEnlace: 'Escuchar la canción',
    tamano: 'pequeno',
  },
  {
    dia: 5,
    titulo: 'Un audio mío',
    descripcion: 'Para escuchar con auriculares.',
    tipo: 'audio',
    contenido:
      'Grabé esto para los días en los que necesitás escucharme. Ponete auriculares y escuchalo a solas.',
    audio: '/audio/advent/dia-05.mp3',
    tamano: 'mediano',
  },
  {
    dia: 6,
    titulo: '¿Cuánto me conocés?',
    descripcion: 'Cinco preguntas, un solo intento.',
    tipo: 'quiz',
    contenido:
      'Cinco preguntas para vos, sin mirar nada. Escribís la respuesta y acá mismo te digo si es correcta o no, y cuál era la correcta.\n\nOjo: el quiz se hace UNA sola vez, no se puede repetir para sumar más puntos. Si te trabás, pensalo bien antes de responder.\n\nAl final te doy el puntaje, de 1 a 5. Mandame screenshot del resultado.',
    preguntas: [
      {
        id: 1,
        enunciado: '¿Dónde compré el peluche del día que nos pusimos de novios?',
        pista: 'El lugar, o el nombre de ese lugar.',
        aceptadas: ['Pablito', 'Quiosco', 'Kiosco', 'Kiosco Pablito', 'Quiosco Pablito'],
      },
      {
        id: 2,
        enunciado: '¿Qué es lo que sí o sí hay diariamente en un día nuestro?',
        pista: 'Dos palabras: "una ...".',
        aceptadas: ['Pelea', 'Discusión'],
      },
      {
        id: 3,
        enunciado: '¿Cuál es la comida que VOS me cocinás que más me gusta?',
        pista: 'La que siempre me pedís.',
        aceptadas: ['Tostadas', 'Tostadas con azúcar'],
      },
      {
        id: 4,
        enunciado: '¿El nombre de mis galletitas favoritas?',
        pista: 'Son las de caja.',
        aceptadas: ['Tortitas', 'Las Tortitas'],
      },
      {
        id: 5,
        enunciado: '¿Qué día nos dimos nuestro primer beso?',
        pista: 'Forma: 25/10/2020 (día/mes/año).',
        aceptadas: [
          '13/03/2021',
          '13-03-2021',
          '13/3/2021',
          '13/03/21',
          '2021-03-13',
          '13 de marzo de 2021',
        ],
      },
    ],
    tamano: 'especial',
  },
  {
    dia: 7,
    titulo: 'Un vale por tocarte el pelo',
    descripcion: 'El más pedido.',
    tipo: 'vale',
    contenido:
      'Este vale canjea veinte minutos de peinado, sin mirar la hora y sin que me distraiga con el celular.',
    vale: {
      titulo: 'Veinte minutos de peinado',
      detalle: 'Válido cuando lo necesites. No vence.',
    },
    tamano: 'mediano',
  },
  {
    dia: 8,
    titulo: 'Cocinar una cena juntos',
    descripcion: 'Canjeable cuando quieras.',
    tipo: 'vale',
    contenido:
      'Este vale se canjea por una cena que cocinamos juntos, sin apuro y sin mirar el celular. Vos elegís el menú, yo pongo la música y arreglo la mesa.\n\nLo canjeás cuando quieras: no vence.',
    vale: {
      titulo: 'Una cena cocinada juntos',
      detalle: 'Válido cuando lo necesites. No vence.',
    },
    tamano: 'grande',
  },
  {
    dia: 9,
    titulo: 'Nuestro futuro',
    descripcion: 'Así me imagino nuestro futuro.',
    tipo: 'imagen',
    contenido:
      'Así me imagino nuestro futuro: una casa con luz de tarde, un perro o algo verde que no se nos muera, discusiones por quién lava los platos, y la certeza de que al final del día estamos los dos.\n\nNo sé qué nos depare 2027, pero sí sé con quién quiero vivirlo.',
    // Podés agregar o quitar fotos: cada una es una ruta en public/images/advent/
    imagenes: [
      '/images/advent/futuro-1.jpeg',
      '/images/advent/futuro-2.jpeg',
      '/images/advent/futuro-3.jpeg',
      '/images/advent/futuro-4.jpeg',
    ],
    tamano: 'grande',
  },
  {
    dia: 10,
    titulo: 'Una foto que amo',
    descripcion: 'De mis favoritas, en serio.',
    tipo: 'imagen',
    contenido:
      'No sé por qué esta me gusta tanto. Tal vez por la cara que pusiste, tal vez por el momento. La miro y me hace bien.',
    imagen: null, // ej: '/images/advent/dia-10.jpg'
    tamano: 'mediano',
  },
  {
    dia: 11,
    titulo: '¿Qué preferís?',
    descripcion: 'Elegí rápido, sin pensar.',
    tipo: 'texto',
    contenido:
      'Cinco duelos:\n\n1. Mar o montaña.\n2. Película o serie.\n3. Dormir hasta tarde o madrugar.\n4. Cocinar o que cocinen.\n5. Un día sin celular o una semana sin dulces.\n\nContame las tuyas y yo te digo las mías.',
    tamano: 'pequeno',
  },
  {
    dia: 12,
    titulo: 'Una confesión',
    descripcion: 'Algo que nunca te dije bien.',
    tipo: 'texto',
    contenido:
      'La confesión es esta: me da miedo que te aburra conmigo.\n\nA veces pienso que soy monótono, que repito las mismas cosas, que no sorprendo. Y después te veo reírte de mis chistes viejos y me tranquilo.\n\nTe quiero, y me da un poco de vergüenza decirlo así de simple.',
    tamano: 'pequeno',
  },
  {
    dia: 13,
    titulo: 'Nuestro mapa',
    descripcion: 'Un lugar que quiero con vos.',
    tipo: 'enlace',
    contenido:
      'Vi este lugar y pensé en nosotros. Guardalo: cuando podamos, vamos.',
    enlace: null, // ej: 'https://www.google.com/maps/place/...'
    botonEnlace: 'Ver el lugar',
    tamano: 'mediano',
  },
  {
    dia: 14,
    titulo: 'Un video sorpresa',
    descripcion: 'Grabado a escondidas.',
    tipo: 'video',
    contenido:
      'No fue fácil grabarlo sin que te des cuenta. Miralo cuando tengas un ratito libre.',
    video: null, // ej: '/videos/advent/dia-14.mp4'
    tamano: 'grande',
  },
  {
    dia: 15,
    titulo: 'Una playlist',
    descripcion: 'Nuestra banda sonora.',
    tipo: 'enlace',
    contenido:
      'Todas las canciones que me hacen pensar en nosotros. Dejala sonando de fondo.',
    enlace: null, // ej: 'https://open.spotify.com/playlist/XXXXXXXX'
    botonEnlace: 'Escuchar la playlist',
    tamano: 'pequeno',
  },
  {
    dia: 16,
    titulo: 'Un vale por una cita',
    descripcion: 'Canjeable cuando quieras.',
    tipo: 'vale',
    contenido:
      'Este vale es real. Lo canjeás cuando quieras y yo me encargo de todo: el lugar, la hora y el plan. Vos solo aparecés.',
    vale: {
      titulo: 'Una cita armada por mí',
      detalle: 'Válido en cualquier momento. No vence.',
    },
    tamano: 'especial',
  },
  {
    dia: 17,
    titulo: 'Lo que más admiro de vos',
    descripcion: 'Una cosa en particular.',
    tipo: 'texto',
    contenido:
      'De todo lo que hay en vos, lo que más admiro es cómo seguís adelante.\n\nCuando algo te cae mal, te enojás, llorás si hace falta, y al otro día estás parada otra vez. Nunca te haces la víctima y nunca dejás de intentar.\n\nEso me enseña más de lo que crees.',
    tamano: 'mediano',
  },
  {
    dia: 18,
    titulo: 'Adiviná el recuerdo',
    descripcion: 'Tres pistas, un recuerdo.',
    tipo: 'texto',
    contenido:
      'Adiviná qué recuerdo estoy describiendo:\n\nPista 1: pasó un día con lluvia.\nPista 2: comimos algo que no deberíamos.\nPista 3: nos reímos hasta que dolió la panza.\n\nSi lo adivinás, te doy otro regalo. Aviso: no es de diciembre.',
    tamano: 'pequeno',
  },
  {
    dia: 19,
    titulo: 'Abrí cuando estés triste',
    descripcion: 'Guardado para ese día.',
    tipo: 'texto',
    contenido:
      'Si estás triste, no trates de arreglarlo en diez minutos.\n\nSentite mal un rato si hace falta. Después vení, si querés, y nos quedamos en silencio o hablamos de cualquier otra cosa.\n\nNo tengo la solución, pero tengo abrazos de sobra.',
    tamano: 'grande',
  },
  {
    dia: 20,
    titulo: 'Un meme nuestro',
    descripcion: 'Para reírnos un rato.',
    tipo: 'imagen',
    contenido:
      'Nos reímos tanto con esto que lo guardé. Acá lo tenés.',
    imagen: null, // subí el archivo a public/images/advent/ y poné la ruta, ej: '/images/advent/dia-20.jpg'
    tamano: 'pequeno',
  },
  {
    dia: 21,
    titulo: 'Nuestro top 5',
    descripcion: 'Cosas que solo nosotros entendemos.',
    tipo: 'texto',
    contenido:
      'Top 5 de nosotros:\n\n1. Nuestro sillón y las series a la noche.\n2. Los viajes cortos sin plan.\n3. Las discusiones tontas que duran diez minutos.\n4. Tus audios de treinta minutos.\n5. Los domingos sin apuro.\n\nSi tenés otro, sumalo abajo.',
    tamano: 'pequeno',
  },
  {
    dia: 22,
    titulo: 'Trivia de nosotros',
    descripcion: 'Diez preguntas rápidas.',
    tipo: 'texto',
    contenido:
      '1. ¿En qué mes nos vimos por primera vez?\n2. ¿Cuál es mi plato favorito tuyo?\n3. ¿Qué película vimos más veces?\n4. ¿Cómo me llamás cuando estoy dormido?\n5. ¿Cuál fue nuestro primer plan?\n6. ¿Qué canción es "nuestra"?\n7. ¿Cuántas veces nos enojamos este año?\n8. ¿Dónde fue nuestro mejor viaje?\n9. ¿Qué me gusta desayunar?\n10. ¿Cuándo fue la última vez que te dije te amo?',
    tamano: 'pequeno',
  },
  {
    dia: 23,
    titulo: 'Una foto del futuro',
    descripcion: 'Todavía no existe.',
    tipo: 'imagen',
    contenido:
      'Esta foto todavía no se sacó. Falta que la saquemos nosotros, cuando pase algo que valga la pena recordar.',
    imagen: null, // ej: '/images/advent/dia-23.jpg'
    tamano: 'mediano',
  },
  {
    dia: 24,
    titulo: 'Feliz Navidad',
    descripcion: 'El regalo más grande del calendario.',
    tipo: 'texto',
    contenido:
      'Feliz Navidad, mi amor.\n\nNo necesito regalos: tenerte al lado ya es bastante. Que esta noche sea tranquila, rica y llena de abrazos.\n\nGracias por este año, por bancarme, por elegirme y por hacer que todo sea más liviano.\n\nEl regalo físico te lo doy en persona, pero esto quería que lo tengas por escrito: sos la mejor parte de mis días.',
    destacado: true,
    tamano: 'especial',
  },
  {
    dia: 25,
    titulo: 'Un deseo para vos',
    descripcion: 'Uno solo, pero en serio.',
    tipo: 'texto',
    contenido:
      'Mi deseo para vos este año es que te mires al espejo y te gustes un poco más.\n\nQue dejes de discutir con vos por cosas que a nadie le importan. Que te des el permiso de estar bien sin tener que merecerlo.\n\nY que, si se te olvida, yo esté ahí para recordártelo.',
    tamano: 'pequeno',
  },
  {
    dia: 26,
    titulo: 'Abrí cuando quieras reírte',
    descripcion: 'Garantizado.',
    tipo: 'texto',
    contenido:
      'Recordatorio de cosas que nos pasaron y no podemos contarle a nadie:\n\n• La vez que perdimos la llave y terminamos durmiendo en otro lado.\n• Tu cara cuando viste a ese bicho.\n• Nuestro "plan romántico" que terminó en pijama y viandas.\n• Cada vez que intentás cantar en el auto.\n\nSi no te reíste, volvé mañana: hay más.',
    tamano: 'mediano',
  },
  {
    dia: 27,
    titulo: 'Un vale por una aventura',
    descripcion: 'Para salir de la rutina.',
    tipo: 'vale',
    contenido:
      'Este vale es para salir de lo de siempre: un día distinto, sin rutina, a donde vos digas. Yo manejo, vos elegís la música.',
    vale: {
      titulo: 'Una aventura a tu elección',
      detalle: 'Válido un día completo, a coordinar juntos.',
    },
    tamano: 'grande',
  },
  {
    dia: 28,
    titulo: 'Mi recuerdo favorito del año',
    descripcion: 'El que más me pesa en el corazón.',
    tipo: 'texto',
    contenido:
      'Mi recuerdo favorito no fue el más caro ni el más lejos.\n\nFue un día cualquiera en el que estabas cansada, yo también, y aun así nos reímos de algo tonto hasta que se nos pasó el mal humor.\n\nAhí supe que esto aguanta.',
    tamano: 'pequeno',
  },
  {
    dia: 29,
    titulo: 'Una promesa para 2027',
    descripcion: 'Escrita para que la reclames.',
    tipo: 'texto',
    contenido:
      'Te prometo para el año que viene:\n\n• Escucharte aunque me esté costando.\n• Pedir perdón primero cuando tenga que hacerlo.\n• Sacarte una foto aunque me digas que no.\n• Cuidarte incluso en los días difíciles.\n• Elegirte, otra vez, sin dudarlo.\n\nSe anota y se cobra.',
    tamano: 'mediano',
  },
  {
    dia: 30,
    titulo: 'El regalo final',
    descripcion: 'El cierre de diciembre.',
    tipo: 'texto',
    contenido:
      'Llegaste al último día. Treinta regalos no alcanzan para todo lo que siento, pero sí para recordarte que pienso en vos todos los días.\n\nGracias por este diciembre. Por este año. Por las peleas, las risas, los silencios y los abrazos.\n\nTe amo. Y mañana empiezo de nuevo.',
    destacado: true,
    tamano: 'especial',
  },
];

export const DIAS_CON_VALE = adventCalendar
  .filter((regalo) => regalo.tipo === 'vale')
  .map((regalo) => regalo.dia);

export default adventCalendar;
