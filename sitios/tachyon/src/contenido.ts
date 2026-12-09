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

export const CONTENIDO = {
  es: {
    titulo: "Tachyon: navegador web moderno para Amiga (AmigaOS 3.x)",
    descripcion:
      "Navegador web para el Amiga clásico (AmigaOS 3.x, MUI), y también para Linux y Windows: HTML5, CSS moderno, JavaScript ES2023 y HTTPS. Libre y escrito en Dash. En alfa.",
    lema: "La web de hoy, en tu Amiga.",
    texto:
      "Tachyon es un navegador web para el Amiga clásico. Entiende HTML5, el CSS actual y JavaScript, abre webs por HTTPS y funciona en una ventana MUI normal, con sus menús y su icono. Y el mismo navegador funciona también en tu PC con Linux o Windows, y en una Raspberry Pi.",
    descargar: "Bajar la alfa",
    otras: "También para",
    peso: `${version.fichero} · versión ${VERSION} · ${tamano(version.bytes, "es")}`,
    codigo: "El código en GitHub",
    verVideo: "Verlo en vídeo",
    alfa: "Es una alfa. Todavía hay páginas que no se ven bien o que tardan mucho.",
    portadaAlt: "Tachyon mostrando freemem.space con tarjeta gráfica: el candado del HTTPS, la estrella de marcadores, el historial y el aviso verde de versión nueva",
    coffinAlt: "Tachyon en el Workbench de Coffin, con Trasfondo en la esquina",
    novedades: {
      titulo: "Novedades",
      texto: "Lo que ha llegado de la 0.13.5 a la 0.13.8, entre el 7 y el 10 de diciembre de 2026. Si ya tienes Tachyon, se actualiza solo desde el icono verde.",
      boton: "Novedades",
      capturaHD: "Tachyon en Linux: YouTube en 720p a 60 imágenes por segundo, con su barra para pausar, saltar y ver a pantalla completa",
      capturaAmiga: "Tachyon en un Amiga con CoffinOS: la versión ligera de YouTube",
      lista: [
        {
          estado: "Nuevo",
          titulo: "También en Linux y Windows",
          texto: "El mismo navegador, con las mismas páginas, ahora también en un PC con Linux, en una Raspberry Pi y en Windows. Se baja, se descomprime y se abre, sin instalar nada. Es posible gracias a Dash 3.0, que compila el mismo código para el Amiga y para el escritorio.",
        },
        {
          estado: "Arreglado",
          titulo: "YouTube, por fin",
          texto: "Los canales y los vídeos de YouTube ya se ven y los vídeos se reproducen, con sonido. En un PC con Linux o Windows, en HD, hasta 720p y 60 imágenes por segundo. En el Amiga, a 360p, y Tachyon pide la versión ligera de YouTube, que necesita cinco veces menos memoria; la de siempre se elige en el menú Herramientas.",
        },
        {
          estado: "Más compatible",
          titulo: "Más cerca de Chrome",
          texto: "En las pruebas oficiales de la web (Web Platform Tests) que medimos, Tachyon pasa el 82,6 %, frente al 79,6 % de antes. Chrome pasa el 96,1 %, Firefox el 96,8 % y Safari el 93,8 %. Son las de CSS (flujo normal y tablas), DOM, direcciones, codificaciones, almacenamiento y XMLHttpRequest. Medido en Linux, con el mismo código que en el Amiga.",
        },
        {
          estado: "Para curiosos",
          titulo: "Inspeccionar, como en Chrome",
          texto: "Con el botón derecho, Inspeccionar (o Amiga-U; Ctrl-U en Windows), la ventana se parte en dos: la página arriba y, debajo, el árbol de elementos con su estilo, la consola de JavaScript, la red, los datos guardados y los tiempos. Con la flecha de Select eliges cualquier cosa de la página con el ratón. Está en las tres versiones.",
        },
        {
          estado: "Arreglado",
          titulo: "Las webs del mundo Amiga",
          texto: "Probamos las 20 webs que más se comparten en los grupos de Amiga de Telegram. GitHub ya enseña sus repositorios, el English Amiga Board deja entrar, itch.io pone sus miniaturas, y morph.zone, pouet.net, retromagazine.net, obligement y amiga-news.de ya se ven en orden y con sus acentos.",
        },
        {
          estado: "Más ligero",
          titulo: "Cabe en un A1200 con 8 MB",
          texto: "En un Amiga con poca memoria, abrir y cerrar páginas con JavaScript acababa sin memoria. Ahora Tachyon reserva lo que necesita al empezar y suelta lo que sobra. Si aun así no cabe, abre la página sin JavaScript y te lo dice.",
        },
      ],
    },
    video: {
      titulo: "Míralo en marcha",
      texto: "Cinco minutos y medio en CoffinOS con tarjeta gráfica, en Amiberry. Se ve cómo se instala, cómo se actualiza con un clic, la búsqueda desde la barra de direcciones, webs con JavaScript y canvas, pestañas, menús, descargas y el cambio de idioma. Solo se han acelerado las esperas.",
      boton: "Reproducir",
      titulo_video: "Tachyon 0.7.1: la web de hoy en tu Amiga clásico",
    },
    motor: {
      titulo: "Habla el idioma de la web actual",
      texto: "Tachyon maqueta cada página como lo haría el navegador de tu PC, con sus hojas de estilo, sus tipografías y su JavaScript.",
      lista: [
        ["HTML5", "Lee el HTML de hoy con el mismo analizador que usa NetSurf (Hubbub) y monta su árbol DOM en UTF-8."],
        ["CSS", "Flexbox, Grid, calc(), clamp(), :has(), @layer, los colores modernos, transformaciones y animaciones, que es lo que usan las webs actuales para maquetarse."],
        ["Tipografías", "Usa las fuentes de cada web (TTF, OTF, WOFF y WOFF2) y las convierte en fuentes del Amiga, también las de trazo fino."],
        ["JavaScript", "QuickJS con ES2023, adaptado al Amiga. Controla bien su memoria, corta los scripts que tardan demasiado sin dejar la página a medias y hace los cálculos con fdlibm, porque los de la ROM daban resultados erróneos. Tiene DOM, eventos, fetch, XMLHttpRequest, IntersectionObserver, MutationObserver, TreeWalker, Range, plantillas y canvas 2D. Puede con scripts de más de 10 MB, como el de YouTube, y escribe los números con las mismas cifras que Chrome (usa Ryu). Incluso Next.js y GSAP arrancan en un 68k."],
        ["Red", "HTTP/1.1 con gzip y HTTPS con AmiSSL 5, que reaprovecha la sesión TLS entre conexiones. Los rastreadores conocidos no se descargan."],
        ["Imágenes", "JPEG, PNG, GIF, BMP, WebP y SVG. Se decodifican en otro proceso, así la ventana no se queda congelada mientras llegan."],
      ],
      acid: "Acid3: 100/100 de puntuación. Acid2: pasan sus 11 comprobaciones. En los dos, el dibujo aún no es idéntico al de referencia.",
    },
    navegador: {
      titulo: "Todo lo que esperas de un navegador",
      texto: "Escribe en la barra de direcciones y busca con DuckDuckGo, o con Google, Bing, Brave, Wikipedia o Aminet si lo prefieres. Un candado indica si la conexión va cifrada y una estrella guarda la página en marcadores. Tiene pestañas (Amiga-T abre una, Amiga-W la cierra y Mayúsculas o Amiga más clic abre un enlace en otra), historial por días, hasta cuatro ventanas, formularios y cookies que se guardan entre sesiones. Las descargas pueden ir varias a la vez y siguen aunque cambies de página. En su página ves cuánto llevan, a qué velocidad van y cuánto falta, y puedes pararlas o reintentarlas. Mientras se maqueta una página, la red sigue descargando y la ventana no se queda congelada. Tachyon está en inglés y, según tus preferencias de Locale, en castellano, alemán, francés, italiano, portugués, neerlandés, sueco, danés o noruego. También le dice a las webs tu idioma, como hace Chrome, para que salgan en tu idioma.",
      actualiza: "Tachyon se actualiza solo. Cuando sale una versión nueva se enciende un icono verde. Al pulsarlo, la descarga, comprueba que ha llegado entera y la instala, sin tener que buscarla en Aminet ni descomprimir nada.",
      amigaworld: "amigaworld.net, la web de la comunidad, en Tachyon",
    },
    alfaSeccion: {
      titulo: "Lo que todavía no hace",
      texto: "Es una alfa, y esto es lo que todavía falla:",
      lista: [
        "Las páginas grandes, como Wikipedia o los periódicos, tardan decenas de segundos en maquetarse en un Amiga lento.",
        "Google muestra primero su aviso de cookies.",
        "En YouTube, los vídeos van a 360p en el Amiga y a 720p en un PC, con los botones de Tachyon: reproducir, pausa, la línea de tiempo, saltos con las flechas y pantalla completa. Todavía no se puede elegir la calidad, el idioma del audio ni los subtítulos.",
        "Las traducciones, salvo la castellana, no las ha revisado nadie que hable el idioma. Si ves algo raro en el tuyo, avísame.",
        "No se ha probado en un Amiga real, solo en emuladores (FS-UAE y Amiberry). La versión de Windows solo se ha probado en una máquina virtual, y la de Raspberry Pi en un emulador.",
      ],
      informe: "Si algo va mal, en el menú Proyecto está \"Enviar informe de depuración...\". Te enseña lo que Tachyon ha anotado (las versiones, la memoria, las páginas abiertas y los mensajes de su JavaScript, pero no las cookies ni lo escrito en formularios) y, si quieres, lo envía. Después te da un código para ponerlo en la incidencia.",
      avisos: "Si una web no se ve bien, cuéntamelo en GitHub",
    },
    requisitos: {
      titulo: "Lo que necesita tu Amiga",
      lista: [
        "AmigaOS 3.2 (o 3.5/3.9) para las imágenes. Con 3.0 o 3.1 la página se ve, pero sin imágenes. También funciona en AmigaOS 4, con su emulación de 68k.",
        "Un 68020 con FPU, o un 68040 o 68060. Con tarjeta gráfica (Picasso96 o CyberGraphX) se ve mucho mejor.",
        "Memoria Fast: las webs actuales necesitan decenas de megas.",
        "MUI 3.8 o 5, una pila TCP/IP (Roadshow, AmiTCP, Genesis, Miami) y AmiSSL 5.1 o posterior.",
        "En el escritorio: Linux de 64 bits con X11 o Wayland (en un PC o en una Raspberry Pi), o Windows 10 u 11 de 64 bits. No necesita nada más.",
      ],
      instalar: `Descomprime ${version.fichero} y haz doble clic en Instalar, o copia el cajón Tachyon donde quieras. Si ya lo tenías, respeta tus marcadores, preferencias y cookies. En Linux y Windows, descomprime la carpeta Tachyon y abre tachyon o Tachyon.exe.`,
      notas: "Qué trae esta versión",
    },
    dash: {
      titulo: "Hecho en Dash",
      texto: "Tachyon está escrito en Dash, un lenguaje para el Amiga que compila a 68k nativo y, desde Dash 3.0, también para Linux y Windows. Tiene más de 41.000 líneas y es el programa más grande hecho con Dash. Todo lo que el navegador necesitaba y el lenguaje no tenía (red, TLS, fuentes, imágenes, vídeo) se añadió a Dash, así que ahora cualquier programa puede usarlo.",
      enlace: "Descubre Dash",
    },
    pie: [
      { texto: "Tachyon en GitHub", url: REPO },
      { texto: "Qué trae esta versión", url: RELEASE },
      { texto: "Vídeo en YouTube", url: `https://youtu.be/${VIDEO.es}` },
    ],
  },
  en: {
    titulo: "Tachyon: a modern web browser for the Amiga (AmigaOS 3.x)",
    descripcion:
      "Web browser for the classic Amiga (AmigaOS 3.x, MUI), and for Linux and Windows too: HTML5, modern CSS, JavaScript ES2023 and HTTPS. Free, written in Dash. In alpha.",
    lema: "Today's web, on your Amiga.",
    texto:
      "Tachyon is a web browser for the classic Amiga. It understands HTML5, current CSS and JavaScript, opens sites over HTTPS and runs in a normal MUI window, with its menus and its icon. And the same browser also runs on your Linux or Windows PC, and on a Raspberry Pi.",
    descargar: "Download the alpha",
    otras: "Also for",
    peso: `${version.fichero} · version ${VERSION} · ${tamano(version.bytes, "en")}`,
    codigo: "Source on GitHub",
    verVideo: "Watch it in action",
    alfa: "It's an alpha. Some pages still don't look right or take a long time.",
    portadaAlt: "Tachyon showing freemem.space with a graphics card: the HTTPS padlock, the bookmark star, history and the green new-version notice",
    coffinAlt: "Tachyon on the Coffin Workbench, with Trasfondo in the corner",
    novedades: {
      titulo: "What's new",
      texto: "What arrived from 0.13.5 to 0.13.8, between 7 and 10 December 2026. If you already have Tachyon, it updates itself from the green icon.",
      boton: "What's new",
      capturaHD: "Tachyon on Linux: YouTube at 720p and 60 frames per second, with its bar to pause, jump and go full screen",
      capturaAmiga: "Tachyon on an Amiga with CoffinOS: YouTube's light version",
      lista: [
        {
          estado: "New",
          titulo: "On Linux and Windows too",
          texto: "The same browser, showing the same pages, now also on a Linux PC, on a Raspberry Pi and on Windows. Download it, unpack it and open it, nothing to install. Dash 3.0 makes it possible: it compiles the same code for the Amiga and for the desktop.",
        },
        {
          estado: "Fixed",
          titulo: "YouTube, at last",
          texto: "YouTube channels and videos now show, and videos play, with sound. On a PC with Linux or Windows, in HD, up to 720p and 60 frames per second. On the Amiga, at 360p, and Tachyon asks for YouTube's light version, which needs five times less memory; the usual one can be chosen in the Tools menu.",
        },
        {
          estado: "More compatible",
          titulo: "Closer to Chrome",
          texto: "In the official web tests (Web Platform Tests) we measure, Tachyon passes 82.6 %, up from 79.6 %. Chrome passes 96.1 %, Firefox 96.8 % and Safari 93.8 %. They cover CSS (normal flow and tables), DOM, URLs, encodings, storage and XMLHttpRequest. Measured on Linux, with the same code as on the Amiga.",
        },
        {
          estado: "For the curious",
          titulo: "Inspect, like in Chrome",
          texto: "Right-click, Inspect (or Amiga-U; Ctrl-U on Windows) splits the window: the page on top and, below, the element tree with its styles, the JavaScript console, network, stored data and timings. With the Select arrow you pick anything on the page with the mouse. It's in all three versions.",
        },
        {
          estado: "Fixed",
          titulo: "Amiga community sites",
          texto: "We tried the 20 sites most shared in the Amiga groups on Telegram. GitHub now shows its repositories, the English Amiga Board lets you in, itch.io shows its thumbnails, and morph.zone, pouet.net, retromagazine.net, obligement and amiga-news.de now show in order and with their accents.",
        },
        {
          estado: "Lighter",
          titulo: "Fits in an A1200 with 8 MB",
          texto: "On an Amiga with little memory, opening and closing pages with JavaScript ended up out of memory. Now Tachyon reserves what it needs at the start and lets go of what's left over. If it still doesn't fit, it opens the page without JavaScript and tells you.",
        },
      ],
    },
    video: {
      titulo: "See it in action",
      texto: "Five and a half minutes on CoffinOS with a graphics card, in Amiberry. It shows how to install it, how it updates with one click, searching from the address bar, sites with JavaScript and canvas, tabs, menus, downloads and switching languages. Only the waits are sped up.",
      boton: "Play",
      titulo_video: "Tachyon 0.7.1: the modern web on your classic Amiga",
    },
    motor: {
      titulo: "It speaks today's web",
      texto: "Tachyon lays out each page the way the browser on your PC would, with its style sheets, its typefaces and its JavaScript.",
      lista: [
        ["HTML5", "It reads today's HTML with the same parser NetSurf uses (Hubbub) and builds its DOM tree in UTF-8."],
        ["CSS", "Flexbox, Grid, calc(), clamp(), :has(), @layer, modern colours, transforms and animations, which is what today's sites use for their layout."],
        ["Typefaces", "It uses each site's own fonts (TTF, OTF, WOFF and WOFF2) and turns them into Amiga fonts, thin weights included."],
        ["JavaScript", "QuickJS with ES2023, adapted to the Amiga. It keeps proper track of its memory, stops scripts that take too long without leaving the page half-done, and does its maths with fdlibm, because the ROM's gave wrong results. It has DOM, events, fetch, XMLHttpRequest, IntersectionObserver, MutationObserver, TreeWalker, Range, templates and 2D canvas. It can handle scripts over 10 MB, like YouTube's, and writes numbers with the same digits as Chrome (it uses Ryu). Even Next.js and GSAP start up on a 68k."],
        ["Network", "HTTP/1.1 with gzip and HTTPS with AmiSSL 5, which reuses the TLS session between connections. Known trackers are not downloaded."],
        ["Images", "JPEG, PNG, GIF, BMP, WebP and SVG. They're decoded in another process, so the window doesn't freeze while they arrive."],
      ],
      acid: "Acid3: a score of 100/100. Acid2: all 11 checks pass. In both, the drawing is not yet identical to the reference.",
    },
    navegador: {
      titulo: "Everything you expect from a browser",
      texto: "Type in the address bar to search with DuckDuckGo, or with Google, Bing, Brave, Wikipedia or Aminet if you prefer. A padlock shows whether the connection is encrypted and a star adds the page to your bookmarks. It has tabs (Amiga-T opens one, Amiga-W closes it, and Shift or Amiga plus click opens a link in another), history by day, up to four windows, forms, and cookies kept between sessions. Several downloads can run at once and keep going when you change page. Their page shows how far along they are, how fast they're going and how much is left, and you can pause or retry them. While a page is being laid out, the network keeps downloading and the window doesn't freeze. Tachyon is in English and, following your Locale preferences, in Spanish, German, French, Italian, Portuguese, Dutch, Swedish, Danish or Norwegian. It also tells websites your language, like Chrome does, so they show up in your language.",
      actualiza: "Tachyon updates itself. When a new version is out, a green icon lights up. Click it and Tachyon downloads the new version, checks it arrived whole and installs it, with no hunting on Aminet and nothing to unpack.",
      amigaworld: "amigaworld.net, the community's home, in Tachyon",
    },
    alfaSeccion: {
      titulo: "What it doesn't do yet",
      texto: "It's an alpha, and this is what still doesn't work:",
      lista: [
        "Big pages, like Wikipedia or newspapers, take tens of seconds to lay out on a slow Amiga.",
        "Google shows its cookie notice first.",
        "On YouTube, videos play at 360p on the Amiga and 720p on a PC, with Tachyon's own buttons: play, pause, the timeline, jumps with the arrow keys and full screen. You can't choose the quality, the audio language or subtitles yet.",
        "The translations, except the Spanish one, haven't been checked by anyone who speaks the language. If something reads oddly in yours, let me know.",
        "It hasn't been tested on a real Amiga, only on emulators (FS-UAE and Amiberry). The Windows version has only been tested in a virtual machine, and the Raspberry Pi one in an emulator.",
      ],
      informe: "If something goes wrong, the Project menu has \"Send debug report...\". It shows you what Tachyon has noted down (versions, memory, the pages you opened and their JavaScript messages, but not cookies or anything typed in forms) and, if you want, sends it. Then it gives you a code to put in the issue.",
      avisos: "If a site doesn't look right, tell me on GitHub",
    },
    requisitos: {
      titulo: "What your Amiga needs",
      lista: [
        "AmigaOS 3.2 (or 3.5/3.9) for images. With 3.0 or 3.1 pages show, but without images. It also runs on AmigaOS 4, under its 68k emulation.",
        "A 68020 with an FPU, or a 68040 or 68060. It looks much better with a graphics card (Picasso96 or CyberGraphX).",
        "Fast memory: today's sites need tens of megabytes.",
        "MUI 3.8 or 5, a TCP/IP stack (Roadshow, AmiTCP, Genesis, Miami) and AmiSSL 5.1 or later.",
        "On the desktop: 64-bit Linux with X11 or Wayland (on a PC or a Raspberry Pi), or 64-bit Windows 10 or 11. Nothing else needed.",
      ],
      instalar: `Unpack ${version.fichero} and double-click Instalar (the installer), or copy the Tachyon drawer anywhere you like. If you already had it, your bookmarks, settings and cookies are kept. On Linux and Windows, unpack the Tachyon folder and open tachyon or Tachyon.exe.`,
      notas: "What's in this version",
    },
    dash: {
      titulo: "Made in Dash",
      texto: "Tachyon is written in Dash, an Amiga language that compiles to native 68k and, since Dash 3.0, for Linux and Windows too. It has over 41,000 lines and is the biggest program made with Dash. Everything the browser needed that the language lacked (networking, TLS, fonts, images, video) was added to Dash, so now any program can use it.",
      enlace: "Discover Dash",
    },
    pie: [
      { texto: "Tachyon on GitHub", url: REPO },
      { texto: "What's in this version", url: RELEASE },
      { texto: "Video on YouTube", url: `https://youtu.be/${VIDEO.en}` },
    ],
  },
} satisfies Record<Idioma, unknown>;
