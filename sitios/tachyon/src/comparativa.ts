import type { Idioma } from "retro";

/**
 * Tachyon frente a los otros dos navegadores nuevos del Amiga clásico. Contrastado el 10/12/2026 con lo que publica
 * cada autor: el readme de Amelinium 1.9.9 (juen.in; en Aminet, la 1.9.6), el de AmiFire 0.9.532 (Aminet) y la web de
 * AmiFire (eterror.pl/amifire). Lo que su readme ya no dice se ha quitado. Lo que un autor afirma sin
 * más prueba va con "según su autor". Al cambiar de versión cualquiera de los tres, se repasa entera.
 */
export type Navegador = { readonly nombre: string; readonly autor: string; readonly web: string; readonly aminet?: string };

export const NAVEGADORES: readonly Navegador[] = [
  { nombre: "Tachyon", autor: "FreeMEM", web: "https://github.com/FreeMEM/tachyon" },
  { nombre: "Amelinium", autor: "Paweł \"Juen\" Nowak", web: "http://juen.in/", aminet: "https://aminet.net/package/comm/www/Amelinium" },
  { nombre: "AmiFire", autor: "Rafał \"Terror\" Fajfrowski", web: "http://eterror.pl/amifire", aminet: "https://aminet.net/package/comm/www/AmiFire" },
];

/** Una fila: qué se compara y lo de cada navegador, en el orden de NAVEGADORES. */
export type Fila = readonly [string, string, string, string];

export const COMPARATIVA = {
  es: {
    titulo: "Tres navegadores, un Amiga",
    texto:
      "Tachyon no está solo, y eso es una alegría. Este año han salido otros dos navegadores para el Amiga clásico. Amelinium, de Paweł \"Juen\" Nowak, funciona desde un 68000 hasta un PowerPC, y trae hasta correo. AmiFire, de Rafał \"Terror\" Fajfrowski, se parece a Firefox, con sus temas y sus pestañas privadas. Probad los tres: cada uno brilla en algo.",
    gracias:
      "Gracias a los dos. Poner Tachyon al lado de Amelinium me enseñó qué iconos de Wikipedia y Xataka se quedaban sin dibujar. Mirando a Amelinium llegaron también la búsqueda en el historial, el puerto ARexx, el modo lectura y abrir comprimidos. Y \"Guardar enlace como...\" llegó porque Ferrán García quería bajarse los .readme de Aminet, como hace AmiFire.",
    aspecto: "",
    web: "Web",
    nota:
      "Comparados el 10 de diciembre de 2026 con lo que publica cada autor: Tachyon 0.13.8 alfa, Amelinium 1.9.9 (la de su web; en Aminet está la 1.9.6) y AmiFire 0.9.532 beta. Los tres avanzan cada semana. Si ves algo mal, avísame.",
    filas: [
      ["Versión", "0.13.8 alfa", "1.9.9", "0.9.532 beta"],
      [
        "Máquinas",
        "68020 con FPU o mejor y AmigaOS 3.x. También AmigaOS 4, con su emulación de 68k. Y Linux (PC y Raspberry Pi) y Windows.",
        "Desde un 68000, con una versión mínima para AmigaOS 1.3. Versiones para AmigaOS 4, MorphOS, WarpOS, PowerUP y AROS (también en Raspberry Pi).",
        "68020 o mejor (hay una versión para 68000), AmigaOS 3.1 o posterior y 8 MB de Fast. AmigaOS 4 y AROS, anunciados.",
      ],
      ["Interfaz", "En el Amiga, MUI 3.8 o 5.", "Propia, con sus menús y sus pestañas.", "Propia, al estilo de Firefox, y acepta sus temas."],
      [
        "HTML y CSS",
        "HTML5 con Hubbub, el analizador de NetSurf. Flexbox, Grid, :has(), @layer, transformaciones y animaciones. Pasa el 82,6 % de las pruebas oficiales que medimos.",
        "Motor propio, el mismo que usa su cliente de correo. En sus últimas versiones, Grid, filtros, máscaras y shape-outside.",
        "Flexbox, Grid básico, variables CSS, @media, float y tablas.",
      ],
      [
        "Acid2 y Acid3",
        "Acid2: pasa sus 11 comprobaciones, aunque el dibujo aún no es idéntico. Acid3: 100 de 100.",
        "Su readme no lo dice.",
        "Acid2: \"la pasa\", según su autor.",
      ],
      [
        "JavaScript",
        "QuickJS, encendido en todas las webs.",
        "Propio, en las versiones _JS, con JIT desde la 1.9.4. Viene apagado: se permite web a web.",
        "AmigaJS, basado en QuickJS, como complemento. Viene apagado.",
      ],
      [
        "HTTPS",
        "AmiSSL 5, y comprueba el certificado del servidor.",
        "AmiSSL 5 o 6, o TLS propio. Con AmiSSL se le puede pedir que compruebe el certificado; si no, no lo comprueba, y su autor lo avisa.",
        "AmiSSL 5.",
      ],
      [
        "Imágenes",
        "JPEG, PNG, GIF, BMP, WebP y SVG, decodificadas en el propio Amiga.",
        "JPEG, PNG, GIF, BMP, ICO y SVG. WebP y AVIF con un complemento, o convertidas por un servicio de internet.",
        "PNG, GIF animado, WebP, SVG e ICO. JPEG con el datatype del sistema.",
      ],
      ["Fuentes de las webs", "TTF, OTF, WOFF y WOFF2.", "TTF y WOFF. WOFF2 y OTF con un complemento.", "Su readme no lo dice."],
      [
        "Vídeo y sonido",
        "Vídeo con sus controles, saltos y pantalla completa: a 360p en el Amiga y a 720p en un PC. YouTube abre, pero en el Amiga va muy lento.",
        "MP4 desde un 68040. YouTube a 144p y 240p en las versiones _JS. Desde la 1.9.9, vídeos de hasta 1080p si la CPU llega.",
        "YouTube sin JavaScript, según su web. Radio por internet con un complemento.",
      ],
      [
        "Pestañas e historial",
        "Pestañas, hasta cuatro ventanas, historial por días con búsqueda y marcadores.",
        "Pestañas. Su readme no habla de historial ni de marcadores.",
        "Pestañas, también privadas, historial y marcadores.",
      ],
      [
        "Además",
        "Se actualiza con un clic, ARexx, modo lectura, abre comprimidos y PDF con lo del sistema, Inspeccionar, descargas en paralelo, 10 idiomas e informe de depuración.",
        "Correo (Emalinium) y ARexx. Con complementos: PDF, modo lectura, traductor, contraseñas y bloqueador de anuncios.",
        "Gestor de contraseñas, bloqueador de anuncios, panel de descargas, temas de Firefox, se actualiza con un clic y 3 idiomas.",
      ],
      ["Código", "Libre (MIT), en GitHub. Escrito en Dash.", "Gratis en Aminet. No publica el código.", "Gratis en Aminet. No publica el código."],
    ] satisfies readonly Fila[],
  },
  en: {
    titulo: "Three browsers, one Amiga",
    texto:
      "Tachyon is not alone, and that's great news. Two other browsers for the classic Amiga came out this year. Amelinium, by Paweł \"Juen\" Nowak, runs on anything from a 68000 to a PowerPC, and even brings email. AmiFire, by Rafał \"Terror\" Fajfrowski, looks like Firefox, with its themes and private tabs. Try all three: each one shines at something.",
    gracias:
      "Thanks to both. Putting Tachyon next to Amelinium showed me which icons on Wikipedia and Xataka were left undrawn. Looking at Amelinium also brought history search, the ARexx port, reader mode and opening archives. And \"Save link as...\" came about because Ferrán García wanted to download the Aminet .readme files, as AmiFire does.",
    aspecto: "",
    web: "Website",
    nota:
      "Compared on 10 December 2026, going by what each author publishes: Tachyon 0.13.8 alpha, Amelinium 1.9.9 (from its website; Aminet has 1.9.6) and AmiFire 0.9.532 beta. All three move forward every week. If you spot a mistake, let me know.",
    filas: [
      ["Version", "0.13.8 alpha", "1.9.9", "0.9.532 beta"],
      [
        "Machines",
        "68020 with FPU or better and AmigaOS 3.x. Also AmigaOS 4, through its 68k emulation. And Linux (PC and Raspberry Pi) and Windows.",
        "From a 68000, with a minimal build for AmigaOS 1.3. Builds for AmigaOS 4, MorphOS, WarpOS, PowerUP and AROS (Raspberry Pi too).",
        "68020 or better (there's a 68000 build), AmigaOS 3.1 or later and 8 MB of Fast RAM. AmigaOS 4 and AROS announced.",
      ],
      ["Interface", "On the Amiga, MUI 3.8 or 5.", "Its own, with menus and tabs.", "Its own, Firefox style, and it takes Firefox themes."],
      [
        "HTML and CSS",
        "HTML5 with Hubbub, NetSurf's parser. Flexbox, Grid, :has(), @layer, transforms and animations. It passes 82.6 % of the official tests we measure.",
        "Its own engine, shared with its email client. Recent versions add Grid, filters, masks and shape-outside.",
        "Flexbox, basic Grid, CSS variables, @media, float and tables.",
      ],
      [
        "Acid2 and Acid3",
        "Acid2: all 11 checks pass, though the drawing isn't identical yet. Acid3: 100 out of 100.",
        "Its readme doesn't say.",
        "Acid2: \"passes\", says its author.",
      ],
      [
        "JavaScript",
        "QuickJS, on for every site.",
        "Its own, in the _JS builds, with a JIT since 1.9.4. Off by default: allowed site by site.",
        "AmigaJS, based on QuickJS, as an add-on. Off by default.",
      ],
      [
        "HTTPS",
        "AmiSSL 5, and it checks the server's certificate.",
        "AmiSSL 5 or 6, or built-in TLS. With AmiSSL it can be told to check the certificate; otherwise it doesn't, and its author says so.",
        "AmiSSL 5.",
      ],
      [
        "Images",
        "JPEG, PNG, GIF, BMP, WebP and SVG, decoded on the Amiga itself.",
        "JPEG, PNG, GIF, BMP, ICO and SVG. WebP and AVIF with an add-on, or converted by an online service.",
        "PNG, animated GIF, WebP, SVG and ICO. JPEG through the system datatype.",
      ],
      ["Web fonts", "TTF, OTF, WOFF and WOFF2.", "TTF and WOFF. WOFF2 and OTF with an add-on.", "Its readme doesn't say."],
      [
        "Video and sound",
        "Video with controls, seeking and full screen: 360p on the Amiga, 720p on a PC. YouTube opens, but on the Amiga it's very slow.",
        "MP4 from a 68040. YouTube at 144p and 240p in the _JS builds. Since 1.9.9, videos up to 1080p if the CPU keeps up.",
        "YouTube without JavaScript, says its website. Internet radio with an add-on.",
      ],
      [
        "Tabs and history",
        "Tabs, up to four windows, searchable history by day and bookmarks.",
        "Tabs. Its readme doesn't mention history or bookmarks.",
        "Tabs, private ones too, history and bookmarks.",
      ],
      [
        "Also",
        "One-click updates, ARexx, reader mode, opens archives and PDFs with the system's tools, Inspect, parallel downloads, 10 languages and a debug report.",
        "Email (Emalinium) and ARexx. With add-ons: PDF, reader mode, translator, passwords and ad blocker.",
        "Password manager, ad blocker, downloads panel, Firefox themes, one-click updates and 3 languages.",
      ],
      ["Code", "Free software (MIT), on GitHub. Written in Dash.", "Free on Aminet. Source not published.", "Free on Aminet. Source not published."],
    ] satisfies readonly Fila[],
  },
} satisfies Record<Idioma, unknown>;
