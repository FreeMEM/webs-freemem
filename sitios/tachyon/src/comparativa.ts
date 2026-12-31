import type { Idioma } from "retro";

/**
 * Tachyon frente a los otros dos navegadores nuevos del Amiga clásico. Contrastado el 31/12/2026 con lo que publica
 * cada autor: el readme de Amelinium 2.2.0 (juen.in; en Aminet, la 2.1.7) y la web y la lista de cambios de
 * AmiFire 0.9.691 (eterror.pl/amifire; el readme de Aminet es de una anterior). Lo que su readme ya no dice se ha quitado. Lo que un autor afirma sin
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
      "Comparados el 31 de diciembre de 2026 con lo que publica cada autor: Tachyon 0.18.0 beta, Amelinium 2.2.0 (la de su web; en Aminet está la 2.1.7) y AmiFire 0.9.691 beta (la de su web). Los tres avanzan cada semana. Si ves algo mal, avísame.",
    filas: [
      ["Versión", "0.18.0 beta", "2.2.0", "0.9.691 beta"],
      [
        "Máquinas",
        "68020 con FPU o mejor y AmigaOS 3.x. AmigaOS 4 y MorphOS, nativo. También Linux (PC y Raspberry Pi) y Windows.",
        "Desde un 68000, con una versión mínima para AmigaOS 1.3. Versiones para AmigaOS 4, MorphOS, WarpOS, PowerUP y AROS (también en Raspberry Pi), y una experimental para Windows. Aprovecha una ZZ9000 o el VideoCore de un PiStorm.",
        "68020 o mejor (hay una versión para 68000), AmigaOS 3.x y 8 MB de Fast. AmigaOS 4.1 y MorphOS, nativo. AROS, en PC de 64 bits y Raspberry Pi. WarpOS, experimental.",
      ],
      ["Interfaz", "En el Amiga, MUI 3.8 o 5.", "Propia, con sus menús y sus pestañas.", "Propia, al estilo de Firefox, y acepta sus temas."],
      [
        "HTML y CSS",
        "HTML5 con Hubbub, el analizador de NetSurf. Flexbox, Grid y subgrid, :has(), @layer, @container, transformaciones en 2D y 3D y animaciones. Pasa el 82 % de las pruebas oficiales que medimos.",
        "Motor propio, el mismo que usa su cliente de correo. Flexbox, Grid, :has(), @layer, @container y transformaciones.",
        "Motor propio. Flexbox, Grid y subgrid, :has(), @container, transformaciones en 2D y 3D y animaciones.",
      ],
      [
        "Acid2 y Acid3",
        "Acid2: pasa sus 11 comprobaciones, aunque el dibujo aún no es idéntico. Acid3: 100 de 100.",
        "Acid2: la cara sale \"casi del todo bien\", según su autor. De Acid3 no dice nada.",
        "Acid2: \"la pasa\". Acid3: 100 de 100. Las dos, según su autor.",
      ],
      [
        "JavaScript",
        "QuickJS, encendido en todas las webs. Sin WebAssembly.",
        "Propio, en las versiones _JS y en las de AROS y PowerPC. Viene apagado: se permite web a web. WebAssembly, con un complemento.",
        "AmigaJS, basado en QuickJS, como complemento. Viene apagado. Trae WebAssembly.",
      ],
      [
        "HTTPS",
        "AmiSSL 5 o 6 (en AmigaOS 4, la 6; en MorphOS, la OpenSSL del sistema), y comprueba el certificado del servidor.",
        "AmiSSL 5 o 6, o TLS propio. Con AmiSSL se le puede pedir que compruebe el certificado; si no, no lo comprueba, y su autor lo avisa.",
        "AmiSSL 5 o 6. En MorphOS, OpenSSL incluido. Comprueba el certificado, según su web.",
      ],
      [
        "Imágenes",
        "JPEG, PNG, GIF, BMP, WebP y SVG, decodificadas en el propio Amiga.",
        "JPEG, PNG, GIF, BMP, ICO y SVG. WebP, AVIF y JPEG XL con un complemento, o convertidas por un servicio de internet.",
        "JPEG, PNG, GIF, APNG, WebP, SVG e ICO, también animadas. Las demás, con los datatypes del sistema.",
      ],
      ["Fuentes de las webs", "TTF, OTF, WOFF y WOFF2.", "TTF y WOFF. WOFF2 y OTF con un complemento.", "TTF, OTF, WOFF y WOFF2, con tarjeta gráfica."],
      [
        "Vídeo y sonido",
        "Vídeo con sus controles, saltos y pantalla completa: a 360p en el Amiga y a 720p en un PC. YouTube, vídeos y cortos: en el Amiga, con una página ligera propia y hasta 360p.",
        "MP4 desde un 68040. YouTube, también los directos, en su propio reproductor, en las versiones con JavaScript. Hasta 1080p si la CPU llega.",
        "MP4 en los Amiga más rápidos. YouTube, en una página ligera sin JavaScript o en la original con él. Radio por internet con un complemento.",
      ],
      [
        "Pestañas e historial",
        "Pestañas, que vuelven al abrirlo, hasta cuatro ventanas, ventana privada, historial por días con búsqueda y marcadores con carpetas, que puede traerse de Chrome o Firefox.",
        "Pestañas, ventanas, historial y marcadores con carpetas, que puede traerse de otros navegadores.",
        "Pestañas, también privadas y con vista previa, historial y marcadores.",
      ],
      [
        "Además",
        "Se actualiza con un clic, lector de RSS, ARexx, modo lectura, baja y descomprime .lha, abre los PDF con lo del sistema, Inspeccionar, descargas en paralelo, 10 idiomas e informe de depuración.",
        "Correo (Emalinium), ARexx y 12 idiomas. Con complementos: PDF, RSS, modo lectura, traductor, contraseñas, FTP, torrents y bloqueador de anuncios.",
        "Se actualiza con un clic, RSS, temas de Firefox y 7 idiomas. Con complementos: correo, IRC, FTP, PDF, traductor, contraseñas, inspector y bloqueador de anuncios. Todo, según su web.",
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
      "Compared on 31 December 2026, going by what each author publishes: Tachyon 0.18.0 beta, Amelinium 2.2.0 (from its website; Aminet has 2.1.7) and AmiFire 0.9.691 beta (from its website). All three move forward every week. If you spot a mistake, let me know.",
    filas: [
      ["Version", "0.18.0 beta", "2.2.0", "0.9.691 beta"],
      [
        "Machines",
        "68020 with FPU or better and AmigaOS 3.x. AmigaOS 4 and MorphOS, native. Also Linux (PC and Raspberry Pi) and Windows.",
        "From a 68000, with a minimal build for AmigaOS 1.3. Builds for AmigaOS 4, MorphOS, WarpOS, PowerUP and AROS (Raspberry Pi too), plus an experimental one for Windows. It puts a ZZ9000 or a PiStorm's VideoCore to work.",
        "68020 or better (there's a 68000 build), AmigaOS 3.x and 8 MB of Fast RAM. AmigaOS 4.1 and MorphOS, native. AROS, on 64-bit PCs and Raspberry Pi. WarpOS, experimental.",
      ],
      ["Interface", "On the Amiga, MUI 3.8 or 5.", "Its own, with menus and tabs.", "Its own, Firefox style, and it takes Firefox themes."],
      [
        "HTML and CSS",
        "HTML5 with Hubbub, NetSurf's parser. Flexbox, Grid and subgrid, :has(), @layer, @container, 2D and 3D transforms and animations. It passes 82 % of the official tests we measure.",
        "Its own engine, shared with its email client. Flexbox, Grid, :has(), @layer, @container and transforms.",
        "Its own engine. Flexbox, Grid and subgrid, :has(), @container, 2D and 3D transforms and animations.",
      ],
      [
        "Acid2 and Acid3",
        "Acid2: all 11 checks pass, though the drawing isn't identical yet. Acid3: 100 out of 100.",
        "Acid2: the face is \"drawn almost entirely right\", says its author. Nothing about Acid3.",
        "Acid2: \"passes\". Acid3: 100 out of 100. Both, says its author.",
      ],
      [
        "JavaScript",
        "QuickJS, on for every site. No WebAssembly.",
        "Its own, in the _JS builds and the AROS and PowerPC ones. Off by default: allowed site by site. WebAssembly with an add-on.",
        "AmigaJS, based on QuickJS, as an add-on. Off by default. It includes WebAssembly.",
      ],
      [
        "HTTPS",
        "AmiSSL 5 or 6 (6 on AmigaOS 4; the system's OpenSSL on MorphOS), and it checks the server's certificate.",
        "AmiSSL 5 or 6, or built-in TLS. With AmiSSL it can be told to check the certificate; otherwise it doesn't, and its author says so.",
        "AmiSSL 5 or 6. On MorphOS, built-in OpenSSL. It checks the certificate, says its website.",
      ],
      [
        "Images",
        "JPEG, PNG, GIF, BMP, WebP and SVG, decoded on the Amiga itself.",
        "JPEG, PNG, GIF, BMP, ICO and SVG. WebP, AVIF and JPEG XL with an add-on, or converted by an online service.",
        "JPEG, PNG, GIF, APNG, WebP, SVG and ICO, animated ones too. The rest, through the system datatypes.",
      ],
      ["Web fonts", "TTF, OTF, WOFF and WOFF2.", "TTF and WOFF. WOFF2 and OTF with an add-on.", "TTF, OTF, WOFF and WOFF2, with a graphics card."],
      [
        "Video and sound",
        "Video with controls, seeking and full screen: 360p on the Amiga, 720p on a PC. YouTube, videos and Shorts: on the Amiga, with its own light page and up to 360p.",
        "MP4 from a 68040. YouTube, live streams too, in its own player, in the builds with JavaScript. Up to 1080p if the CPU keeps up.",
        "MP4 on faster Amigas. YouTube, in a light page without JavaScript or in the original one with it. Internet radio with an add-on.",
      ],
      [
        "Tabs and history",
        "Tabs that come back when you open it, up to four windows, a private window, searchable history by day and bookmarks with folders, which it can bring from Chrome or Firefox.",
        "Tabs, windows, history and bookmarks with folders, which it can bring from other browsers.",
        "Tabs, private ones too and with previews, history and bookmarks.",
      ],
      [
        "Also",
        "One-click updates, RSS reader, ARexx, reader mode, downloads and unpacks .lha files, opens PDFs with the system's tools, Inspect, parallel downloads, 10 languages and a debug report.",
        "Email (Emalinium), ARexx and 12 languages. With add-ons: PDF, RSS, reader mode, translator, passwords, FTP, torrents and ad blocker.",
        "One-click updates, RSS, Firefox themes and 7 languages. With add-ons: email, IRC, FTP, PDF, translator, passwords, inspector and ad blocker. All of it, says its website.",
      ],
      ["Code", "Free software (MIT), on GitHub. Written in Dash.", "Free on Aminet. Source not published.", "Free on Aminet. Source not published."],
    ] satisfies readonly Fila[],
  },
} satisfies Record<Idioma, unknown>;
