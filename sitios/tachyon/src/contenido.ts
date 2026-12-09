import { tamano, type Idioma } from "retro";

import version from "./version.json";

/** Los textos de la web de Tachyon. Lo que hace sale de las notas de las versiones (hasta la v0.7.4-alfa) y del README del repositorio. */
/** La última release (también las alfas): la pone herramientas/versiones.py antes de construir. */
export const VERSION = version.version;
export const REPO = "https://github.com/FreeMEM/tachyon";
export const RELEASE = version.notas;
export const DESCARGA = version.descarga;
/** Las descargas de Linux y Windows de la misma versión (herramientas/versiones.py). */
export const OTRAS = (
  [
    { fichero: "Tachyon-linux-x64.tar.gz", es: "Linux (PC)", en: "Linux (PC)" },
    { fichero: "Tachyon-linux-arm64.tar.gz", es: "Linux ARM64 (Raspberry Pi)", en: "Linux ARM64 (Raspberry Pi)" },
    { fichero: "Tachyon-windows-x64.zip", es: "Windows", en: "Windows" },
  ] as const
).map((o) => ({ ...o, ...version.otros[o.fichero] }));
export const BASE = "https://tachyon.freemem.space";
/** El vídeo de YouTube, uno por idioma (el mismo montaje, con sus subtítulos y rótulos en cada uno). */
export const VIDEO = { es: "rC5oXsmzjX0", en: "HLoaIwRBwMo" } satisfies Record<Idioma, string>;

/** Los vídeos cortos (verticales), en public/videos. */
export const CORTOS: { video: string; portada: string; idiomas: Idioma[] }[] = [
  { video: "/videos/tachyon-0138-v3-en.mp4", portada: "/videos/tachyon-0138-v3-en.jpg", idiomas: ["es", "en"] },
];

export const CONTENIDO = {
  es: {
    titulo: "Tachyon: navegador web moderno para Amiga (AmigaOS 3.x), Linux y Windows",
    descripcion:
      "Navegador web para el Amiga clásico, y también para Linux y Windows. Abre YouTube, GitHub y las webs de la comunidad Amiga. Libre y escrito en Dash. En alfa.",
    portada: {
      titulo: "La web de hoy, en tu Amiga.",
      texto:
        "Tachyon es un navegador para el Amiga clásico. Abre YouTube, GitHub y los foros de siempre. Y ahora también funciona en Linux y en Windows.",
      descargar: "Descargar para Amiga",
      otras: "También para",
      peso: `Versión ${VERSION}, ${tamano(version.bytes, "es")}`,
      alfa: "Todavía es una alfa. Algunas páginas se ven mal o tardan.",
      maquinas: "Tachyon en tres sistemas",
      pantallas: {
        amiga: { nombre: "Amiga", pie: "YouTube en un Amiga con CoffinOS" },
        linux: { nombre: "Linux", pie: "El mismo vídeo en Linux, en HD" },
        windows: { nombre: "Windows", pie: "Y en Windows" },
      },
    },
    usos: {
      titulo: "Qué puedes hacer con él",
      lista: [
        {
          titulo: "Ver YouTube",
          texto: "Entra en un canal, elige un vídeo y dale al play. En el Amiga se ve a 360p. En el PC, en HD.",
          imagen: "/imagenes/youtube-amiga-ventana.webp",
          ancho: 962,
          alto: 754,
          alt: "Un vídeo de YouTube en Tachyon, en un Amiga con CoffinOS",
        },
        {
          titulo: "Volver a tus foros",
          texto:
            "amigaworld.net, amiga-news.de o pouet.net se ven como deben, con sus imágenes y sus acentos. Probé una a una las webs que más se comparten en los grupos de Amiga.",
          imagen: "/imagenes/amigaworld.webp",
          ancho: 1280,
          alto: 1024,
          alt: "amigaworld.net en Tachyon, en un Amiga con CoffinOS",
          imagen2: "/imagenes/amiganews.webp",
          alt2: "amiga-news.de en Tachyon, en un Amiga con CoffinOS",
        },
        {
          titulo: "Bajar cosas de Aminet",
          texto:
            "Escribe lo que buscas en la barra de direcciones y elige Aminet. Bájate lo que quieras y sigue navegando mientras llega.",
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
        "Pestañas, marcadores e historial.",
        "Recuerda dónde has iniciado sesión.",
        "Se actualiza solo con un clic.",
        "Está en diez idiomas.",
      ],
    },
    cortos: {
      titulo: "Míralo en marcha",
      texto: "Unos segundos en un Amiga y en un PC.",
    },
    tres: {
      titulo: "Un navegador, tres sistemas",
      texto: [
        "Tachyon está escrito en Dash, un lenguaje que hice para programar el Amiga sin pelearme con C.",
        "Desde Dash 3.0, el mismo código sale también para Linux y Windows. Lo que arreglo en uno llega a los tres.",
      ],
      enlace: "Conoce Dash",
    },
    descarga: {
      titulo: "Descárgalo",
      amiga: {
        titulo: "Para tu Amiga",
        lista: [
          "AmigaOS 3.2. También vale 3.5, 3.9 y 4.",
          "Un 68020 con FPU o algo mejor. Con tarjeta gráfica se disfruta mucho más.",
          "Memoria Fast. Las webs de hoy piden decenas de megas.",
          "MUI, una pila TCP/IP y AmiSSL 5.1.",
        ],
        instalar: "Descomprímelo y haz doble clic en Instalar. Si ya lo tienes, se actualiza solo.",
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
      texto: "Lo que llegó del 7 al 10 de diciembre de 2026, de la 0.13.5 a la 0.13.8.",
      boton: "Novedades",
      lista: [
        {
          estado: "Nuevo",
          titulo: "También en Linux y Windows",
          texto: "El mismo navegador, con las mismas páginas, en un PC o en una Raspberry Pi. Se descomprime y se abre, sin instalar nada.",
        },
        {
          estado: "Arreglado",
          titulo: "YouTube, por fin",
          texto: "Los vídeos se reproducen con sonido. En el Amiga, Tachyon pide la versión ligera de YouTube, que gasta mucha menos memoria. En el PC se ven en HD.",
        },
        {
          estado: "Nuevo",
          titulo: "Inspeccionar",
          texto: "Con el botón derecho ves por dentro cualquier página, como en Chrome. Está en el Amiga y en el PC.",
        },
        {
          estado: "Arreglado",
          titulo: "Las webs de la comunidad",
          texto: "GitHub enseña sus repositorios, el English Amiga Board deja entrar y amiga-news.de ya sale en orden.",
        },
        {
          estado: "Más ligero",
          titulo: "Cabe en un A1200 con 8 MB",
          texto: "Antes, abrir y cerrar páginas acababa sin memoria. Ahora Tachyon guarda sitio al empezar. Si una página no cabe, la abre sin JavaScript y te lo dice.",
        },
      ],
    },
    curiosos: {
      titulo: "Para curiosos",
      texto: "Cómo va por dentro y cómo se compara con los navegadores grandes.",
      motor: [
        ["Las webs de hoy", "Entiende el HTML, el CSS y el JavaScript que usan las webs actuales. El JavaScript lo mueve QuickJS, adaptado al 68k."],
        ["Conexiones seguras", "Abre las webs por HTTPS con AmiSSL y comprueba sus certificados."],
        ["Sus propias letras", "Cada web se ve con sus tipografías, convertidas a fuentes del Amiga."],
        ["Sin congelarse", "Las imágenes se preparan aparte, así la ventana sigue respondiendo mientras llegan."],
      ] as [string, string][],
      wpt: {
        titulo: "Frente a Chrome, Firefox y Safari",
        texto:
          "Las webs tienen unas pruebas oficiales que pasan todos los navegadores. De las que medimos, Tachyon pasa el 82,6 %. Lo medimos en Linux, con el mismo código que en el Amiga.",
        filas: [
          ["Tachyon", 82.6],
          ["Chrome", 96.1],
          ["Firefox", 96.8],
          ["Safari", 93.8],
        ] as [string, number][],
        acid: "En Acid3, la prueba clásica, saca 100 de 100. El dibujo todavía no es idéntico al de referencia.",
      },
      video: {
        titulo: "Cinco minutos en un Amiga",
        texto: "Tachyon en CoffinOS: instalarlo, actualizarlo, buscar, pestañas y descargas. Solo se han acelerado las esperas.",
        boton: "Reproducir",
        titulo_video: "Tachyon 0.7.1: la web de hoy en tu Amiga clásico",
      },
      falta: {
        titulo: "Lo que todavía no hace",
        lista: [
          "Las páginas grandes, como Wikipedia, tardan bastante en un Amiga lento.",
          "En YouTube aún no se puede elegir la calidad, el idioma ni los subtítulos.",
          "Solo lo he probado en emuladores, no en un Amiga de verdad.",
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
    titulo: "Tachyon: a modern web browser for the Amiga (AmigaOS 3.x), Linux and Windows",
    descripcion:
      "A web browser for the classic Amiga, and for Linux and Windows too. It opens YouTube, GitHub and the Amiga community sites. Free and written in Dash. In alpha.",
    portada: {
      titulo: "Today's web, on your Amiga.",
      texto:
        "Tachyon is a web browser for the classic Amiga. It opens YouTube, GitHub and your old forums. And now it runs on Linux and Windows too.",
      descargar: "Download for Amiga",
      otras: "Also for",
      peso: `Version ${VERSION}, ${tamano(version.bytes, "en")}`,
      alfa: "It's still an alpha. Some pages look wrong or are slow.",
      maquinas: "Tachyon on three systems",
      pantallas: {
        amiga: { nombre: "Amiga", pie: "YouTube on an Amiga with CoffinOS" },
        linux: { nombre: "Linux", pie: "The same video on Linux, in HD" },
        windows: { nombre: "Windows", pie: "And on Windows" },
      },
    },
    usos: {
      titulo: "What you can do with it",
      lista: [
        {
          titulo: "Watch YouTube",
          texto: "Open a channel, pick a video and press play. On the Amiga it plays at 360p. On a PC, in HD.",
          imagen: "/imagenes/youtube-amiga-ventana.webp",
          ancho: 962,
          alto: 754,
          alt: "A YouTube video in Tachyon, on an Amiga with CoffinOS",
        },
        {
          titulo: "Get back to your forums",
          texto:
            "amigaworld.net, amiga-news.de or pouet.net look the way they should, with their pictures and their accents. I went through the sites people share most in the Amiga groups, one by one.",
          imagen: "/imagenes/amigaworld.webp",
          ancho: 1280,
          alto: 1024,
          alt: "amigaworld.net in Tachyon, on an Amiga with CoffinOS",
          imagen2: "/imagenes/amiganews.webp",
          alt2: "amiga-news.de in Tachyon, on an Amiga with CoffinOS",
        },
        {
          titulo: "Grab things from Aminet",
          texto: "Type what you're after in the address bar and choose Aminet. Download what you like and keep browsing while it arrives.",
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
        "Tabs, bookmarks and history.",
        "It remembers where you're logged in.",
        "It updates itself with one click.",
        "It speaks ten languages.",
      ],
    },
    cortos: {
      titulo: "See it running",
      texto: "A few seconds on an Amiga and on a PC.",
    },
    tres: {
      titulo: "One browser, three systems",
      texto: [
        "Tachyon is written in Dash, a language I made to program the Amiga without fighting C.",
        "Since Dash 3.0, the same code also builds for Linux and Windows. Whatever I fix in one reaches all three.",
      ],
      enlace: "Meet Dash",
    },
    descarga: {
      titulo: "Download it",
      amiga: {
        titulo: "For your Amiga",
        lista: [
          "AmigaOS 3.2. 3.5, 3.9 and 4 work too.",
          "A 68020 with an FPU or better. It's much nicer with a graphics card.",
          "Fast RAM. Today's sites need tens of megabytes.",
          "MUI, a TCP/IP stack and AmiSSL 5.1.",
        ],
        instalar: "Unpack it and double-click Install. If you already have it, it updates itself.",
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
      texto: "What arrived from 7 to 10 December 2026, from 0.13.5 to 0.13.8.",
      boton: "What's new",
      lista: [
        {
          estado: "New",
          titulo: "On Linux and Windows too",
          texto: "The same browser, showing the same pages, on a PC or a Raspberry Pi. Unpack it and open it, nothing to install.",
        },
        {
          estado: "Fixed",
          titulo: "YouTube, at last",
          texto: "Videos play with sound. On the Amiga, Tachyon asks for YouTube's light version, which uses far less memory. On a PC they play in HD.",
        },
        {
          estado: "New",
          titulo: "Inspect",
          texto: "Right-click any page to see inside it, like in Chrome. On the Amiga and on the PC.",
        },
        {
          estado: "Fixed",
          titulo: "Community sites",
          texto: "GitHub shows its repositories, the English Amiga Board lets you in and amiga-news.de shows in order.",
        },
        {
          estado: "Lighter",
          titulo: "Fits in an A1200 with 8 MB",
          texto: "Opening and closing pages used to run out of memory. Now Tachyon sets memory aside at the start. If a page doesn't fit, it opens it without JavaScript and tells you.",
        },
      ],
    },
    curiosos: {
      titulo: "For the curious",
      texto: "How it works inside, and how it compares with the big browsers.",
      motor: [
        ["Today's sites", "It understands the HTML, CSS and JavaScript that current sites use. JavaScript runs on QuickJS, adapted to the 68k."],
        ["Secure connections", "It opens sites over HTTPS with AmiSSL and checks their certificates."],
        ["Their own fonts", "Each site shows in its own typefaces, turned into Amiga fonts."],
        ["No freezing", "Images are prepared on the side, so the window keeps responding while they arrive."],
      ] as [string, string][],
      wpt: {
        titulo: "Against Chrome, Firefox and Safari",
        texto:
          "The web has official tests that every browser runs. Of the ones we measure, Tachyon passes 82.6 %. We measure on Linux, with the same code as on the Amiga.",
        filas: [
          ["Tachyon", 82.6],
          ["Chrome", 96.1],
          ["Firefox", 96.8],
          ["Safari", 93.8],
        ] as [string, number][],
        acid: "On Acid3, the classic test, it scores 100 out of 100. The drawing isn't identical to the reference yet.",
      },
      video: {
        titulo: "Five minutes on an Amiga",
        texto: "Tachyon on CoffinOS: installing, updating, searching, tabs and downloads. Only the waits are sped up.",
        boton: "Play",
        titulo_video: "Tachyon 0.7.1: the modern web on your classic Amiga",
      },
      falta: {
        titulo: "What it can't do yet",
        lista: [
          "Big pages, like Wikipedia, take a while on a slow Amiga.",
          "On YouTube you can't pick the quality, the language or subtitles yet.",
          "I've only tried it on emulators, not on a real Amiga.",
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
