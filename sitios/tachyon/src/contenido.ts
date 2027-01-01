import { tamano, type Idioma } from "retro";

import version from "./version.json";

/** Los textos de la web de Tachyon. Lo que hace sale de las notas de las versiones y del README del repositorio. */
/** La última release (también las alfas): la pone herramientas/versiones.py antes de construir. */
export const VERSION = version.version;
export const REPO = "https://github.com/FreeMEM/tachyon";
export const RELEASE = version.notas;
export const DESCARGA = version.descarga;
/** Las descargas de los demás sistemas, de la misma versión (herramientas/versiones.py). */
export const OTRAS = (
  [
    { fichero: "tachyon-os4.lha", es: "AmigaOS 4", en: "AmigaOS 4" },
    { fichero: "tachyon-mos.lha", es: "MorphOS", en: "MorphOS" },
    { fichero: "Tachyon-linux-x64.tar.gz", es: "Linux (PC)", en: "Linux (PC)" },
    { fichero: "Tachyon-linux-arm64.tar.gz", es: "Linux ARM64 (Raspberry Pi)", en: "Linux ARM64 (Raspberry Pi)" },
    { fichero: "Tachyon-windows-x64.zip", es: "Windows", en: "Windows" },
  ] as const
).map((o) => ({ ...o, ...version.otros[o.fichero] }));
export const BASE = "https://tachyon.freemem.space";
/** El vídeo de YouTube, uno por idioma (el mismo montaje, con sus subtítulos y rótulos en cada uno). */
export const VIDEO = { es: "rC5oXsmzjX0", en: "HLoaIwRBwMo" } satisfies Record<Idioma, string>;
/** El vídeo de MorphOS: el mismo para los dos idiomas (rótulos en inglés, sin voz). */
export const VIDEO_MOS = "-hzN4f6RnCo";

/** Los vídeos cortos (verticales), en public/videos. */
export const CORTOS: { video: string; portada: string; idiomas: Idioma[] }[] = [
  { video: "/videos/tachyon-os4-en.mp4", portada: "/videos/tachyon-os4-en.jpg", idiomas: ["es", "en"] },
  { video: "/videos/tachyon-0138-v6-en.mp4", portada: "/videos/tachyon-0138-v6-en.jpg", idiomas: ["es", "en"] },
];

export const CONTENIDO = {
  es: {
    titulo: "Tachyon: navegador web moderno para Amiga (AmigaOS 3 y 4, MorphOS), Linux y Windows",
    descripcion:
      "Navegador web para el Amiga clásico (68k) y, nativo de PowerPC, para AmigaOS 4 y MorphOS. También para Linux (x86-64 y ARM64) y Windows. Abre los foros de Amiga, Aminet y GitHub. Libre y escrito en Dash. En beta.",
    portada: {
      titulo: "La web de hoy, en tu Amiga.",
      texto:
        "Tachyon (Taquión) es un navegador hecho para el Amiga. Abre los foros de siempre, Aminet y GitHub, con HTTPS y JavaScript. En AmigaOS 4 y en MorphOS es un programa nativo de PowerPC; en el Amiga clásico, de 68k. También funciona en Linux (x86-64 y ARM64) y en Windows.",
      descargar: "Descargar para AmigaOS 3",
      descargarOs4: "Descargar para AmigaOS 4",
      descargarMos: "Descargar para MorphOS",
      otras: "También para",
      peso: `Versión ${VERSION}, ${tamano(version.bytes, "es")}`,
      beta: "Está en beta. Todavía hay páginas que tardan o salen mal.",
      maquinas: "Tachyon en cinco sistemas",
      pantallas: {
        amiga: { nombre: "AmigaOS 3", pie: "amigaworld.net en un Amiga con CoffinOS" },
        os4: { nombre: "AmigaOS 4", pie: "El foro English Amiga Board en AmigaOS 4" },
        mos: { nombre: "MorphOS", pie: "La web de la NASA en MorphOS" },
        linux: { nombre: "Linux", pie: "morph.zone en Linux" },
        windows: { nombre: "Windows", pie: "Aminet en Windows" },
      },
    },
    usos: {
      titulo: "Qué puedes hacer con él",
      lista: [
        {
          titulo: "Volver a tus foros",
          texto:
            "amigaworld.net, amiga-news.de o pouet.net se ven como deben, con sus imágenes y sus acentos. Probé una a una las webs que más se comparten en los grupos de Amiga.",
          imagen: "/imagenes/amiganews.webp",
          ancho: 1280,
          alto: 1024,
          alt: "amiga-news.de en Tachyon, en un Amiga con CoffinOS",
          imagen2: "/imagenes/pouet-amiga.webp",
          alt2: "pouet.net en Tachyon, en un Amiga con CoffinOS",
        },
        {
          titulo: "Bajar cosas de Aminet",
          texto:
            "Escribe \"a imagefx\" en la barra de direcciones y ya estás buscando en Aminet. Con el botón derecho sobre un .lha, Tachyon lo baja y lo descomprime en el cajón que le digas. Tú sigues navegando mientras llega.",
          imagen: "/imagenes/aminet.webp",
          ancho: 983,
          alto: 691,
          alt: "Una búsqueda en Aminet desde Tachyon",
        },
        {
          titulo: "Ver cómo está hecha una web",
          texto:
            "Botón derecho, Inspeccionar. Debajo de la página aparece su código, su estilo y todo lo que pide a la red. Como en Chrome.",
          imagen: "/imagenes/inspeccionar.webp",
          ancho: 1280,
          alto: 658,
          alt: "El panel Inspeccionar de Tachyon abierto debajo de una página",
        },
      ],
      ademas: "Y lo de siempre",
      lista2: [
        "Pestañas, historial y marcadores con carpetas.",
        "Ventana privada, sin historial ni cookies al cerrarla.",
        "Busca dentro de la página con Amiga-F.",
        "Recupera las pestañas de la última vez.",
        "Recuerda dónde has iniciado sesión.",
        "Copia texto y guarda imágenes.",
        "En el Amiga se actualiza con un clic.",
        "Está en diez idiomas.",
      ],
    },
    cortos: {
      titulo: "Míralo en marcha",
      mos: "Tachyon en MorphOS: algunas webs y un vídeo de YouTube",
      texto: "Primero, minuto y medio en MorphOS, en un emulador y con las páginas ya abiertas. Debajo, medio minuto en AmigaOS 4 y unos segundos en un Amiga clásico y en un PC.",
    },
    tres: {
      titulo: "Un navegador, cinco sistemas",
      texto: [
        "Tachyon está escrito en Dash, un lenguaje que hice para programar el Amiga sin pelearme con C.",
        "El mismo código sale para el Amiga clásico, para AmigaOS 4, para MorphOS, para Linux y para Windows. Lo que arreglo en uno llega a los cinco.",
        "En AmigaOS 4 y MorphOS sale un programa nativo de PowerPC: no pasa por la emulación de 68k.",
      ],
      enlace: "Conoce Dash",
    },
    descarga: {
      titulo: "Descárgalo",
      amiga: {
        titulo: "Para AmigaOS 3",
        lista: [
          "AmigaOS 3.2. También valen 3.5 y 3.9.",
          "Un 68020 con FPU o algo mejor. Con tarjeta gráfica se disfruta mucho más.",
          "Memoria Fast. Las webs de hoy piden decenas de megas.",
          "MUI, una pila TCP/IP y AmiSSL 5.1 o posterior. La 6 también vale, desde la 0.15.0.",
        ],
        instalar: "Descomprímelo y haz doble clic en Instalar. Si ya lo tienes, pulsa el icono verde que sale arriba a la derecha.",
      },
      os4: {
        titulo: "Para AmigaOS 4",
        lista: [
          "AmigaOS 4.1. Ya trae MUI y la pila TCP/IP.",
          "AmiSSL 6.2 o posterior, para las webs con HTTPS. La que viene con el sistema es antigua y no sirve.",
          "Es un programa de PowerPC, hecho para tu sistema.",
          "Ya funciona en una máquina real: lo ha probado Javier de las Rivas en una Sam460ex con AmigaOS 4.1. Si tienes otra, cuéntame cómo te va.",
        ],
        instalar: "Descomprímelo y haz doble clic en Instalar.",
        amissl: "AmiSSL para AmigaOS 4, en Aminet",
      },
      mos: {
        titulo: "Para MorphOS",
        lista: [
          "MorphOS 3.20 o posterior. Trae ya todo lo que hace falta.",
          "Es un programa de PowerPC, hecho para tu sistema.",
          "Ya funciona en una máquina real: lo prueba Tolkien en un G5. Si tienes otra con MorphOS, cuéntame cómo te va.",
        ],
        instalar: "Descomprímelo y haz doble clic en Instalar.",
      },
      linux: {
        titulo: "Para Linux",
        texto: "Un PC de 64 bits o una Raspberry Pi. Descomprímelo y abre tachyon.",
      },
      windows: {
        titulo: "Para Windows",
        texto: "Windows 10 u 11 de 64 bits. Descomprímelo y abre Tachyon.exe.",
      },
      notas: "Qué trae esta versión",
      codigo: "El código, en GitHub",
    },
    novedades: {
      titulo: "Lo último",
      texto: "Lo mejor que ha llegado en diciembre de 2026, de la 0.13.9 a la 0.18.0.",
      boton: "Novedades",
      lista: [
        {
          estado: "Arreglado",
          titulo: "YouTube, sin parones",
          texto: "Las miniaturas de una búsqueda ya no se quedan a medias, y el sonido se lee por delante de la imagen para que no se corte. Lo contaron Israel Ortuño Gogeta y Miguel, de C= Amiga Factory.",
        },
        {
          estado: "Arreglado",
          titulo: "Un cuelgue menos",
          texto: "Algunos dibujos SVG mal hechos podían dejar el programa colgado. Ya no. Si tienes una versión anterior, actualiza.",
        },
        {
          estado: "Mejor",
          titulo: "Más webs de ahora",
          texto: "La de Svelte ya no da error, la de React enseña su logotipo, y las de Mastodon y Steam, su portada. Los botones redondos que salían cuadrados ya son redondos.",
        },
        {
          estado: "Mejor",
          titulo: "La rueda del ratón, más ligera",
          texto: "Cada paso baja el doble. Y si la giras deprisa, Tachyon pinta una vez al final, no una por cada paso. Lo contó Javier de las Rivas.",
        },
        {
          estado: "Mejor",
          titulo: "Wikipedia y GitHub",
          texto: "Las miniaturas de Wikipedia salen con su foto, y la lista de incidencias de GitHub ya no da error. Lo contó Ferrán García.",
        },
        {
          estado: "Mejor",
          titulo: "Fotos y dibujos",
          texto: "Las fotos del móvil salen derechas, una miniatura que se abre en grande ya no se queda pixelada y los SVG se ven mucho mejor.",
        },
        {
          estado: "Más rápido",
          titulo: "Las páginas largas se ven antes",
          texto: "En el Amiga, Tachyon enseña el principio de la página y sigue con el resto mientras lees. En un CoffinOS emulado, Wikipedia se empieza a ver en 1,3 segundos, y antes en 1,7.",
        },
        {
          estado: "Nuevo",
          titulo: "La rueda del ratón, en AmigaOS 4",
          texto: "Ya mueve las páginas. Lo contó Javier de las Rivas.",
        },
        {
          estado: "Mejor",
          titulo: "Lo que gira, gira",
          texto: "En el Amiga, lo que una página gira al pulsarlo ya se ve girado, como la flecha de un menú que se abre.",
        },
        {
          estado: "Arreglado",
          titulo: "Fotos que faltaban",
          texto: "Hall of Light y otras webs no servían sus fotos a Tachyon. Ahora sí.",
        },
        {
          estado: "Más rápido",
          titulo: "YouTube, ligero en el Amiga",
          texto: "Tachyon hace su propia página de YouTube, con el buscador, el vídeo y las listas. En un Amiga emulado, la de un vídeo sale en unos 4 segundos, cuando antes hacían falta minutos. La idea y la receta son de DeltaSoft-Amiga.",
        },
        {
          estado: "Mejor",
          titulo: "Menos memoria",
          texto: "Las páginas grandes ocupan alrededor de un 30 % menos. Si una no cabe, se queda a medias y Tachyon lo dice. Antes podía parar el Amiga entero.",
        },
        {
          estado: "Arreglado",
          titulo: "YouTube, tras el aviso de cookies",
          texto: "La portada se quedaba en blanco al contestar. Lo contó Miguel, de C= Amiga Factory.",
        },
        {
          estado: "Nuevo",
          titulo: "Los ajustes se guardan siempre",
          texto: "Si Tachyon está en un disco donde no se puede escribir, guarda sus cosas en ENVARC:Tachyon.",
        },
        {
          estado: "Arreglado",
          titulo: "AmiSSL 6 ya no cuelga el Amiga",
          texto: "Con la 0.14.4 y AmiSSL 6, el Amiga clásico se quedaba parado al abrir Tachyon. Si es tu caso, no se puede actualizar desde el programa: baja tachyon.lha de aquí y ejecuta Instalar. Lo contó Ferrán García.",
        },
        {
          estado: "Arreglado",
          titulo: "YouTube vuelve a funcionar",
          texto: "Se ven los vídeos y los cortos, en todos los sistemas. En el Amiga, hasta 360p. Lo contó DeltaSoft-Amiga.",
        },
        {
          estado: "Nuevo",
          titulo: "Tachyon en MorphOS",
          texto: "La primera versión, con su instalador. Hace falta MorphOS 3.20 o posterior.",
        },
        {
          estado: "Nuevo",
          titulo: "Lector de noticias",
          texto: "Sigue las webs que tengan RSS y lee lo nuevo de todas en una sola página.",
        },
        {
          estado: "Nuevo",
          titulo: "Tachyon en AmigaOS 4",
          texto: "La primera versión para PowerPC. Trae su instalador, sus iconos en color y se actualiza con un clic, como en el Amiga clásico.",
        },
        {
          estado: "Nuevo",
          titulo: "Ventana privada",
          texto: "Al cerrarla no quedan ni historial ni cookies. Y en Herramientas, Borrar datos quita lo que Tachyon ha ido guardando.",
        },
        {
          estado: "Nuevo",
          titulo: "Marcadores en su sitio",
          texto: "En carpetas y con el icono de cada web al lado. Puedes traerte los de Chrome o Firefox, y llevarte los tuyos.",
        },
        {
          estado: "Nuevo",
          titulo: "Copiar lo que lees",
          texto: "Marca el texto con el ratón y cópialo. Con el botón derecho guardas también las imágenes.",
        },
        {
          estado: "Nuevo",
          titulo: "Volver donde estabas",
          texto: "Al abrir Tachyon puedes recuperar las pestañas de la última vez. Y al volver atrás, la página sale como la dejaste, sin bajarla otra vez.",
        },
        {
          estado: "Más rápido",
          titulo: "Menos espera en el Amiga",
          texto: "La portada de noticias de la BBC tarda un 43 % menos que con la 0.14.3, y un artículo largo de la Wikipedia, un 44 % menos. Medido en un Amiga emulado.",
        },
        {
          estado: "Arreglado",
          titulo: "Buscar en Google",
          texto: "Google bloqueaba las búsquedas sin decir por qué. Ahora sale su casilla y se puede pulsar, y Tachyon te ofrece otros buscadores. Lo contó Miguel, de C= Amiga Factory.",
        },
        {
          estado: "Más seguro",
          titulo: "Cookies con las reglas de hoy",
          texto: "He repasado cómo guarda Tachyon las cookies y los datos de cada web, y los separa mejor que antes. Si tienes una versión anterior, actualiza.",
        },
        {
          estado: "Arreglado",
          titulo: "GitHub, sin sustos",
          texto: "La portada de github.com cerraba Tachyon en el Amiga. Ya no. Y en Linux, la página de un proyecto tarda un 58 % menos. Que iba lento lo contó JaviTecH.",
        },
      ],
    },
    curiosos: {
      titulo: "Para curiosos",
      texto: "Cómo va por dentro y cómo se compara con los navegadores grandes.",
      motor: [
        ["Las webs de hoy", "Entiende el HTML, el CSS y el JavaScript que usan las webs actuales. El JavaScript lo mueve QuickJS, adaptado al Amiga."],
        ["Conexiones seguras", "Abre las webs por HTTPS y comprueba sus certificados. En el Amiga, con AmiSSL."],
        ["Sus propias letras", "Cada web se ve con sus tipografías, convertidas a fuentes del Amiga."],
        ["Sin congelarse", "Las imágenes se preparan aparte, así la ventana sigue respondiendo mientras llegan."],
      ] as [string, string][],
      wpt: {
        titulo: "Frente a Chrome, Firefox y Safari",
        texto:
          "Las webs tienen unas pruebas oficiales que pasan todos los navegadores. De las que medimos, Tachyon pasa el 82 %. Lo medimos en Linux, con el mismo código que en el Amiga.",
        filas: [
          ["Tachyon", 82],
          ["Chrome", 96],
          ["Firefox", 95.8],
          ["Safari", 92.8],
        ] as [string, number][],
        acid: "En Acid3, la prueba clásica, saca 100 de 100. El dibujo todavía no es idéntico al de referencia.",
      },
      video: {
        titulo: "Cinco minutos en un Amiga",
        texto: "Tachyon en CoffinOS: instalarlo, actualizarlo, buscar, pestañas y descargas. Solo se han acelerado las esperas. Es la 0.7.1, de octubre: desde entonces ha aprendido mucho.",
        boton: "Reproducir",
        titulo_video: "Tachyon 0.7.1: la web de hoy en tu Amiga clásico",
      },
      falta: {
        titulo: "Lo que todavía no hace",
        lista: [
          "Las páginas grandes, como Wikipedia, tardan bastante en un Amiga lento.",
          "En el Amiga, la página ligera de YouTube no trae comentarios, y su portada no enseña vídeos: hay que buscarlos.",
          "Yo solo lo pruebo en emuladores. En máquinas reales me han contado que funciona en un G5 con MorphOS y en una Sam460ex con AmigaOS 4.",
          "Las traducciones, salvo la castellana, no las ha repasado nadie que hable el idioma.",
        ],
        informe:
          "Si algo va mal, en el menú Proyecto está Enviar informe de depuración. Te enseña lo que va a mandar antes de hacerlo.",
        avisos: "Si una web no se ve bien, cuéntamelo en GitHub",
      },
    },
    pie: [
      { texto: "Tachyon en GitHub", url: REPO },
      { texto: "Qué trae esta versión", url: RELEASE },
      { texto: "Vídeo en YouTube", url: `https://youtu.be/${VIDEO.es}` },
    ],
  },
  en: {
    titulo: "Tachyon: a modern web browser for the Amiga (AmigaOS 3 and 4, MorphOS), Linux and Windows",
    descripcion:
      "A web browser for the classic Amiga (68k) and, as a native PowerPC program, for AmigaOS 4 and MorphOS. Also for Linux (x86-64 and ARM64) and Windows. It opens the Amiga forums, Aminet and GitHub. Free and written in Dash. In beta.",
    portada: {
      titulo: "Today's web, on your Amiga.",
      texto:
        "Tachyon is a web browser made for the Amiga. It opens your old forums, Aminet and GitHub, with HTTPS and JavaScript. On AmigaOS 4 and MorphOS it is a native PowerPC program; on the classic Amiga, a 68k one. It also runs on Linux (x86-64 and ARM64) and Windows.",
      descargar: "Download for AmigaOS 3",
      descargarOs4: "Download for AmigaOS 4",
      descargarMos: "Download for MorphOS",
      otras: "Also for",
      peso: `Version ${VERSION}, ${tamano(version.bytes, "en")}`,
      beta: "It's in beta. Some pages are still slow or look wrong.",
      maquinas: "Tachyon on five systems",
      pantallas: {
        amiga: { nombre: "AmigaOS 3", pie: "amigaworld.net on an Amiga with CoffinOS" },
        os4: { nombre: "AmigaOS 4", pie: "The English Amiga Board forum on AmigaOS 4" },
        mos: { nombre: "MorphOS", pie: "The NASA website on MorphOS" },
        linux: { nombre: "Linux", pie: "morph.zone on Linux" },
        windows: { nombre: "Windows", pie: "Aminet on Windows" },
      },
    },
    usos: {
      titulo: "What you can do with it",
      lista: [
        {
          titulo: "Get back to your forums",
          texto:
            "amigaworld.net, amiga-news.de or pouet.net look the way they should, with their pictures and their accents. I went through the sites people share most in the Amiga groups, one by one.",
          imagen: "/imagenes/amiganews.webp",
          ancho: 1280,
          alto: 1024,
          alt: "amiga-news.de in Tachyon, on an Amiga with CoffinOS",
          imagen2: "/imagenes/pouet-amiga.webp",
          alt2: "pouet.net in Tachyon, on an Amiga with CoffinOS",
        },
        {
          titulo: "Grab things from Aminet",
          texto: "Type \"a imagefx\" in the address bar and you're searching Aminet. Right-click an .lha and Tachyon downloads it and unpacks it into the drawer you choose. You keep browsing while it arrives.",
          imagen: "/imagenes/aminet.webp",
          ancho: 983,
          alto: 691,
          alt: "An Aminet search from Tachyon",
        },
        {
          titulo: "See how a site is made",
          texto: "Right-click, Inspect. Under the page you get its code, its styles and everything it asks the network for. Like in Chrome.",
          imagen: "/imagenes/inspeccionar.webp",
          ancho: 1280,
          alto: 658,
          alt: "Tachyon's Inspect panel open under a page",
        },
      ],
      ademas: "And the usual",
      lista2: [
        "Tabs, history and bookmarks with folders.",
        "A private window: close it and no history or cookies are left.",
        "Search within the page with Amiga-F.",
        "It brings back the tabs from last time.",
        "It remembers where you're logged in.",
        "Copy text and save pictures.",
        "On the Amiga it updates with one click.",
        "It speaks ten languages.",
      ],
    },
    cortos: {
      titulo: "See it running",
      mos: "Tachyon on MorphOS: some websites and a YouTube video",
      texto: "First, a minute and a half on MorphOS, in an emulator and with the pages already open. Below, half a minute on AmigaOS 4 and a few seconds on a classic Amiga and on a PC.",
    },
    tres: {
      titulo: "One browser, five systems",
      texto: [
        "Tachyon is written in Dash, a language I made to program the Amiga without fighting C.",
        "The same code builds for the classic Amiga, AmigaOS 4, MorphOS, Linux and Windows. Whatever I fix in one reaches all five.",
        "On AmigaOS 4 and MorphOS you get a native PowerPC program: no 68k emulation involved.",
      ],
      enlace: "Meet Dash",
    },
    descarga: {
      titulo: "Download it",
      amiga: {
        titulo: "For AmigaOS 3",
        lista: [
          "AmigaOS 3.2. 3.5 and 3.9 work too.",
          "A 68020 with an FPU or better. It's much nicer with a graphics card.",
          "Fast RAM. Today's sites need tens of megabytes.",
          "MUI, a TCP/IP stack and AmiSSL 5.1 or later. Version 6 works too, from 0.15.0 on.",
        ],
        instalar: "Unpack it and double-click Instalar. If you already have it, click the green icon at the top right.",
      },
      os4: {
        titulo: "For AmigaOS 4",
        lista: [
          "AmigaOS 4.1. MUI and the TCP/IP stack already come with it.",
          "AmiSSL 6.2 or later, for sites with HTTPS. The one that comes with the system is old and won't do.",
          "It's a PowerPC program, made for your system.",
          "It already works on a real machine: Javier de las Rivas has tried it on a Sam460ex with AmigaOS 4.1. If you have a different one, tell me how it goes.",
        ],
        instalar: "Unpack it and double-click Instalar.",
        amissl: "AmiSSL for AmigaOS 4, on Aminet",
      },
      mos: {
        titulo: "For MorphOS",
        lista: [
          "MorphOS 3.20 or later. It already comes with everything you need.",
          "It's a PowerPC program, made for your system.",
          "It already works on a real machine: Tolkien tests it on a G5. If you have a different MorphOS machine, tell me how it goes.",
        ],
        instalar: "Unpack it and double-click Instalar.",
      },
      linux: {
        titulo: "For Linux",
        texto: "A 64-bit PC or a Raspberry Pi. Unpack it and open tachyon.",
      },
      windows: {
        titulo: "For Windows",
        texto: "64-bit Windows 10 or 11. Unpack it and open Tachyon.exe.",
      },
      notas: "What's in this version",
      codigo: "Source on GitHub",
    },
    novedades: {
      titulo: "Latest",
      texto: "The best of what arrived in December 2026, from 0.13.9 to 0.18.0.",
      boton: "What's new",
      lista: [
        {
          estado: "Fixed",
          titulo: "YouTube without the stalls",
          texto: "Search thumbnails no longer stop halfway, and the sound is read ahead of the picture so it doesn't break up. Israel Ortuño Gogeta and Miguel, from C= Amiga Factory, reported it.",
        },
        {
          estado: "Fixed",
          titulo: "One hang less",
          texto: "Some badly made SVG drawings could hang the program. Not any more. If you have an older version, update.",
        },
        {
          estado: "Better",
          titulo: "More of today's sites",
          texto: "Svelte's no longer fails, React's shows its logo, and Mastodon's and Steam's show their front picture. Round buttons that came out square are round now.",
        },
        {
          estado: "Better",
          titulo: "A lighter mouse wheel",
          texto: "Each notch scrolls twice as far. And if you spin it fast, Tachyon draws once at the end, not once per notch. Javier de las Rivas brought it up.",
        },
        {
          estado: "Better",
          titulo: "Wikipedia and GitHub",
          texto: "Wikipedia's thumbnails show their picture, and GitHub's issue list no longer fails. Ferrán García reported it.",
        },
        {
          estado: "Better",
          titulo: "Photos and drawings",
          texto: "Phone photos come out the right way up, a thumbnail that opens large no longer stays blocky, and SVG drawings look much better.",
        },
        {
          estado: "Faster",
          titulo: "Long pages show up sooner",
          texto: "On the Amiga, Tachyon shows you the top of the page and gets on with the rest while you read. On an emulated CoffinOS, Wikipedia starts to show in 1.3 seconds, down from 1.7.",
        },
        {
          estado: "New",
          titulo: "The mouse wheel, on AmigaOS 4",
          texto: "It scrolls pages now. Javier de las Rivas reported it.",
        },
        {
          estado: "Better",
          titulo: "What turns, turns",
          texto: "On the Amiga, anything a page rotates when you click it is now drawn rotated, like the arrow of a menu that opens.",
        },
        {
          estado: "Fixed",
          titulo: "Missing pictures",
          texto: "Hall of Light and some other sites would not send their pictures to Tachyon. Now they do.",
        },
        {
          estado: "Faster",
          titulo: "YouTube, light on the Amiga",
          texto: "Tachyon builds its own YouTube page, with the search box, the video and the lists. On an emulated Amiga, a video page is ready in about 4 seconds, where it used to take minutes. The idea and the recipe are DeltaSoft-Amiga's.",
        },
        {
          estado: "Better",
          titulo: "Less memory",
          texto: "Large pages take about 30% less. If one does not fit, it stops halfway and Tachyon tells you. Before, it could bring the whole Amiga to a halt.",
        },
        {
          estado: "Fixed",
          titulo: "YouTube, after the cookie notice",
          texto: "The front page went blank when you answered it. Miguel, from C= Amiga Factory, reported it.",
        },
        {
          estado: "New",
          titulo: "Settings are always kept",
          texto: "If Tachyon is on a disk it cannot write to, it keeps its files in ENVARC:Tachyon.",
        },
        {
          estado: "Fixed",
          titulo: "AmiSSL 6 no longer hangs the Amiga",
          texto: "With 0.14.4 and AmiSSL 6, the classic Amiga froze when you opened Tachyon. If that's you, you can't update from the program itself: download tachyon.lha from here and run Instalar. Reported by Ferrán García.",
        },
        {
          estado: "Fixed",
          titulo: "YouTube works again",
          texto: "Videos and Shorts play on every system. On the Amiga, up to 360p. Reported by DeltaSoft-Amiga.",
        },
        {
          estado: "New",
          titulo: "Tachyon on MorphOS",
          texto: "The first version, with its own installer. It needs MorphOS 3.20 or later.",
        },
        {
          estado: "New",
          titulo: "News reader",
          texto: "Follow the sites that have RSS and read what's new on all of them on a single page.",
        },
        {
          estado: "New",
          titulo: "Tachyon on AmigaOS 4",
          texto: "The first version for PowerPC. It has its own installer, colour icons and one-click updates, like on the classic Amiga.",
        },
        {
          estado: "New",
          titulo: "Private window",
          texto: "Close it and no history or cookies are left. And in Tools, Clear data removes what Tachyon has been keeping.",
        },
        {
          estado: "New",
          titulo: "Bookmarks in their place",
          texto: "In folders, with each site's icon next to it. You can bring yours from Chrome or Firefox, and take them with you.",
        },
        {
          estado: "New",
          titulo: "Copy what you read",
          texto: "Select text with the mouse and copy it. Right-click to save pictures too.",
        },
        {
          estado: "New",
          titulo: "Back where you were",
          texto: "When you open Tachyon you can bring back last time's tabs. And when you go back, the page is as you left it, with no second download.",
        },
        {
          estado: "Faster",
          titulo: "Less waiting on the Amiga",
          texto: "The BBC news front page takes 43 % less time than with 0.14.3, and a long Wikipedia article, 44 % less. Measured on an emulated Amiga.",
        },
        {
          estado: "Fixed",
          titulo: "Searching on Google",
          texto: "Google blocked searches without saying why. Now its checkbox shows up and you can click it, and Tachyon offers other search engines. Reported by Miguel, from C= Amiga Factory.",
        },
        {
          estado: "Safer",
          titulo: "Cookies by today's rules",
          texto: "I went over how Tachyon keeps each site's cookies and data, and it separates them better than before. If you have an earlier version, update.",
        },
        {
          estado: "Fixed",
          titulo: "GitHub, no surprises",
          texto: "The github.com front page used to close Tachyon on the Amiga. Not any more. And on Linux, a project page takes 58 % less time. JaviTecH reported it was slow.",
        },
      ],
    },
    curiosos: {
      titulo: "For the curious",
      texto: "How it works inside, and how it compares with the big browsers.",
      motor: [
        ["Today's sites", "It understands the HTML, CSS and JavaScript that current sites use. JavaScript runs on QuickJS, adapted to the Amiga."],
        ["Secure connections", "It opens sites over HTTPS and checks their certificates. On the Amiga, with AmiSSL."],
        ["Their own fonts", "Each site shows in its own typefaces, turned into Amiga fonts."],
        ["No freezing", "Images are prepared on the side, so the window keeps responding while they arrive."],
      ] as [string, string][],
      wpt: {
        titulo: "Against Chrome, Firefox and Safari",
        texto:
          "The web has official tests that every browser runs. Of the ones we measure, Tachyon passes 82 %. We measure on Linux, with the same code as on the Amiga.",
        filas: [
          ["Tachyon", 82],
          ["Chrome", 96],
          ["Firefox", 95.8],
          ["Safari", 92.8],
        ] as [string, number][],
        acid: "On Acid3, the classic test, it scores 100 out of 100. The drawing isn't identical to the reference yet.",
      },
      video: {
        titulo: "Five minutes on an Amiga",
        texto: "Tachyon on CoffinOS: installing, updating, searching, tabs and downloads. Only the waits are sped up. It's version 0.7.1, from October: it has learnt a lot since.",
        boton: "Play",
        titulo_video: "Tachyon 0.7.1: the modern web on your classic Amiga",
      },
      falta: {
        titulo: "What it can't do yet",
        lista: [
          "Big pages, like Wikipedia, take a while on a slow Amiga.",
          "On the Amiga, the light YouTube page has no comments, and its front page shows no videos: you have to search for them.",
          "I only test it on emulators. On real machines, people tell me it works on a G5 with MorphOS and on a Sam460ex with AmigaOS 4.",
          "Apart from Spanish, nobody who speaks the language has checked the translations.",
        ],
        informe: "If something goes wrong, the Project menu has Send debug report. It shows you what it will send first.",
        avisos: "If a site looks wrong, tell me on GitHub",
      },
    },
    pie: [
      { texto: "Tachyon on GitHub", url: REPO },
      { texto: "What's in this version", url: RELEASE },
      { texto: "Video on YouTube", url: `https://youtu.be/${VIDEO.en}` },
    ],
  },
} satisfies Record<Idioma, unknown>;
