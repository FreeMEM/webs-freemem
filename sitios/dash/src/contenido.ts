import type { Idioma } from "retro";

import paquetes from "./paquetes.json";
import extension from "./version.json";

/** Los textos de la web de Dash. Cifras de docs/BUILTINS.md, el README y el ROADMAP del repositorio. */
export const REPO = "https://github.com/FreeMEM/dash";
/** La última versión de la extensión de VS Code: la pone herramientas/versiones.py antes de construir. */
export const EXTENSION = extension.notas;
/** La última versión de Dash y sus paquetes para cada sistema (herramientas/versiones.py, paquetes.json). */
export const VERSION = paquetes.version;
export const RELEASE = paquetes.notas;
export const DESCARGA = paquetes.descarga;
export const BYTES_AMIGA = paquetes.bytes;
/** Los paquetes de Linux y Windows de la misma versión: su nombre lleva la versión, así que se buscan por el final. */
function paquete(final: string) {
  const [, p] = Object.entries(paquetes.otros).find(([nombre]) => nombre.endsWith(final)) ?? [];
  if (!p) throw new Error(`paquetes.json: falta el paquete ${final}`);
  return p;
}
export const PAQUETES = {
  linux: paquete("-linux-x64.tar.gz"),
  pi: paquete("-linux-arm64.tar.gz"),
  windows: paquete("-windows-x64.zip"),
};
export const VIDEO = "_UTJ_0s3xLc";
/** El vídeo sobre LightStorm 3D de SantiDarkG (hecho con Dash), uno por idioma; publicado con su permiso. */
export const VIDEO_LIGHTSTORM = { es: "EX7Y2g-nRDk", en: "ZPfov4_nNpo" };
export const BASE = "https://dash.freemem.space";
export const BUILTINS = 1153;

/** Las funciones de Dash por área (los grupos de docs/BUILTINS.md de la 3.0.1, juntos): nombre en castellano, en
 *  inglés y cuántas. Suman BUILTINS. */
export const AREAS = [
  ["MUI", "MUI", 126],
  ["Gráficos avanzados: sprites, BOBs, mapas", "Advanced graphics: sprites, BOBs, maps", 113],
  ["Tareas, reloj y escritorio", "Tasks, clock and desktop", 94],
  ["ReAction", "ReAction", 80],
  ["Intuition: ventanas y gadgets", "Intuition: windows and gadgets", 61],
  ["Red: TCP, UDP, TLS y en segundo plano", "Network: TCP, UDP, TLS and in the background", 54],
  ["Sistema y programa", "System and program", 50],
  ["3D con MiniGL", "3D with MiniGL", 48],
  ["Texto, UTF-8 y búferes", "Text, UTF-8 and buffers", 43],
  ["Ficheros", "Files", 43],
  ["Entrada: teclado, ratón y joystick", "Input: keyboard, mouse and joystick", 40],
  ["Imágenes y fuentes", "Pictures and fonts", 39],
  ["Gestor de ventanas", "Window manager", 39],
  ["Sistema y memoria", "System and memory", 33],
  ["DashOS", "DashOS", 32],
  ["Depurador", "Debugger", 32],
  ["Gráficos", "Graphics", 30],
  ["GadTools y menús", "GadTools and menus", 29],
  ["Audio", "Audio", 27],
  ["Matemáticas", "Maths", 22],
  ["RTG", "RTG", 21],
  ["Sistemas de archivos (handlers)", "File systems (handlers)", 19],
  ["Compresión, portapapeles, JSON y más", "Compression, clipboard, JSON and more", 78],
] as const;

/** Dash frente a Blitz, AMOS y C (docs/COMPARATIVA.md de Dash, tools/comparativa): A1200 emulado a velocidad
 *  real, milisegundos por programa (menos es mejor); memoria en KB al ejecutar. Columnas: Dash, AmiBlitz3, AMOS
 *  Pro, SAS/C, GCC. Dash por sus dos caminos, medido de nuevo el 2026-11-03 con la 2.0.2; los demás, de la primera medida. */
export const LENGUAJES = ["Dash (directo)", "Dash (por C)", "AmiBlitz3", "AMOS Pro", "SAS/C", "GCC (C)"] as const;
/** Las dos primeras columnas son Dash: el compilador directo (./dash) y el camino por C con gcc (./dash --gcc) */
export const COLUMNAS_DASH = 2;
export const COMPARATIVA = [
  ["Arranque (programa vacío), ms", "Startup (empty program), ms", [37, 46, 34, 862, 36, 42]],
  ["Memoria al ejecutar, KB", "Memory while running, KB", [18, 17, 30, 165, 20, 38]],
] as const;
/** Las seis pruebas de velocidad: id, qué hace en castellano y en inglés */
export const PRUEBAS = [
  ["bucle", "300.000 vueltas de un bucle", "300,000 loop iterations"],
  ["llamada", "100.000 llamadas a una función", "100,000 function calls"],
  ["texto", "20.000 veces texto + número", "20,000 times string + number"],
  ["lista", "100.000 accesos a una lista", "100,000 list accesses"],
  ["flotante", "20.000 operaciones de coma flotante", "20,000 floating point operations"],
  ["lineas", "2.000 líneas en pantalla", "2,000 lines on screen"],
] as const;
/** Milisegundos de cada programa (tools/comparativa/res_*.txt de Dash), en el orden de LENGUAJES */
export const VELOCIDAD = {"a1200": {"bucle": [632, 645, 7399, 9963, 754, 629], "llamada": [249, 224, 2115, 9080, 522, 224], "texto": [1381, 1522, 4001, 3049, 3591, 6062], "lista": [1790, 1555, 31375, 25837, 3159, 2399], "flotante": [491, 493, 845, 1865, 277, 497], "lineas": [4935, 5009, 5818, 5694, 4652, 4654]}, "a500": {"bucle": [2833, 3233, 30298, 36385, 3879, 2861], "llamada": [1086, 1068, 9803, 33674, 2698, 987], "texto": [5951, 6413, 13862, 10306, 15421, 29780], "lista": [8468, 7539, 106401, 78128, 13437, 16586], "flotante": [2421, 2388, 3375, 5355, 1243, 2027], "lineas": [6684, 6729, 9549, 9222, 5826, 5744]}} as const;
/** Lo que ha ganado Dash desde la primera medida (tests/bench/results.json): en un A500, microsegundos por vuelta
 *  de la primera medida de la prueba y de la última */
export const HISTORIA = [["Recorrer una lista con for", "Going through a list with for", 696, 80], ["Crear un struct y cambiar un campo", "Creating a struct and changing a field", 531, 121], ["Crear una lista de tres", "Creating a three-item list", 886, 248], ["Interpolar dos números en un texto", "Interpolating two numbers into a string", 2238, 669], ["Leer y escribir en una lista", "Reading and writing a list", 197, 68], ["Crear un struct dentro de otro", "Creating a struct inside another", 2106, 791], ["Texto + número", "String + number", 1141, 468], ["Multiplicar Float", "Multiplying Floats", 175, 118], ["Escribir texto en una ventana", "Drawing text in a window", 5389, 3889]] as const;
/** Qué pasa ante una división por cero (medido igual): es, en y si es bueno */
export const DIVISION_CERO = [
  ["Mensaje y salida limpia", "Message and clean exit", true],
  ["Mensaje y salida limpia", "Message and clean exit", true],
  ["Sigue con un resultado falso", "Goes on with a wrong result", false],
  ["Para con un error", "Stops with an error", true],
  ["Cuelga el Amiga", "Hangs the Amiga", false],
  ["Cuelga el Amiga", "Hangs the Amiga", false],
] as const;

export const CONTENIDO = {
  es: {
    titulo: "Dash: programa tu Amiga y lleva el mismo código a Linux, Windows y DashOS",
    descripcion:
      "Lenguaje para el Amiga clásico que se escribe como Python y compila a 68k nativo. Desde la 3.0, el mismo programa sale también para Linux, Windows, la Raspberry Pi y DashOS. Libre.",
    portada: {
      titulo: "Programa tu Amiga. Y llévalo a tu PC.",
      texto:
        "Dash es el lenguaje que hice para programar el Amiga sin pelearme con C. Se escribe parecido a Python y sale un ejecutable de 68k de verdad. Desde la 3.0, el mismo programa funciona también en Linux, en Windows, en la Raspberry Pi y en DashOS.",
      descargar: "Descarga Dash",
      vscode: "Extensión para VS Code",
      version: `Versión ${VERSION}, libre y gratis.`,
      taller: "El mismo programa en cuatro sistemas",
      codigo: "El programa, en Dash",
      orden: "La orden para compilarlo",
      dashos: "Y para DashOS, con dash --dashos.",
      pantallas: {
        amiga: { nombre: "Amiga", pie: "En un A1200 emulado, con AmigaOS 3.1." },
        linux: { nombre: "Linux", pie: "En Linux, en un PC, después de pulsar tres veces." },
        windows: { nombre: "Windows", pie: "En Windows. La captura es de Wine." },
        pi: { nombre: "Raspberry Pi", pie: "La versión ARM64, la de la Raspberry Pi. La captura es de un emulador." },
      },
    },
    usos: {
      titulo: "Qué puedes hacer con Dash",
      lista: [
        {
          id: "hola",
          titulo: "Tu primera ventana en el Amiga",
          texto:
            "Con estas líneas se abre una ventana en el Workbench, y espera a que la cierres. Se compila con una orden, en el PC o en el propio Amiga. En un A1200 emulado tarda menos de un segundo.",
          alt: "La ventana Hola Dash en el Workbench",
        },
        {
          id: "mui",
          titulo: "Una ventana con botones",
          texto:
            "Con MUI pones botones, listas y textos sin calcular ni una coordenada. Si prefieres colocarlos a mano, el editor visual de VS Code los dibuja contigo y escribe el código.",
          alt: "El diseñador visual de ventanas MUI en VS Code",
          alt2: "Una ventana MUI con dos botones, hecha con Dash",
        },
        {
          id: "juego",
          titulo: "Tu propio juego",
          texto:
            "Sprites, mapas de tiles, el Copper, música de ProTracker y 3D. Yo estoy haciendo Titán Kaizark: pilotas un robot de 20 metros por una ciudad. Los modelos de los robots son de SantiDarkG.",
          alt: "Titán Kaizark: un robot gigante en una calle, en un Amiga emulado",
        },
        {
          id: "pc",
          titulo: "Del Amiga a tu PC",
          texto:
            "Ventanas, gráficos, el sonido de Paula, la red y el 3D de MiniGL funcionan también en Linux, en Windows y en DashOS, sin tocar el programa. La idea fue de SantiDarkG, que quería llevar su 3D del Amiga al PC.",
          alt: "Un cubo con luz y un triángulo de colores, dibujados con MiniGL en Linux",
        },
      ],
      ademas: "Y además",
      lista2: [
        "Si algo falla, el Amiga sigue en pie. El programa dice qué pasó y en qué línea.",
        "Compila en el propio Amiga, desde un 68000.",
        "Tus programas salen en el idioma de quien los usa.",
        "Red, HTTPS e imágenes PNG y JPEG ya vienen hechas.",
      ],
    },
    hechos: {
      titulo: "Hecho con Dash",
      texto: "Estos programas están escritos en Dash. Lo que les faltaba al lenguaje lo añadí a Dash, así que ahora cualquier programa puede usarlo.",
      ver: "Su web",
      lista: [
        {
          id: "tachyon",
          nombre: "Tachyon",
          texto: "Un navegador web para el Amiga, con HTTPS y JavaScript. Tiene más de 90.000 líneas de Dash y funciona también en AmigaOS 4, en Linux y en Windows.",
          alt: "Tachyon mostrando un artículo de freemem.space en AmigaOS",
        },
        {
          id: "trasfondo",
          nombre: "Trasfondo",
          texto: "El escritorio que se dibuja en el fondo del Workbench, sin tapar nada: barra, dock y monitor del sistema.",
          alt: "El panel de Trasfondo en el escritorio de Coffin",
        },
        {
          id: "forja",
          nombre: "Forja",
          texto: "El IDE de Dash, en el propio Amiga. Compila, depura y trae editores de sprites y de mapas.",
          alt: "El editor de sprites de Forja dibujando una nave",
        },
        {
          id: "inferencia",
          nombre: "Inferencia",
          texto: "La IA que programa en el Amiga. También es el copiloto de Forja.",
          alt: "",
        },
      ],
    },
    descarga: {
      titulo: "Instala Dash",
      texto: "La orden dash funciona en el Amiga, en Linux y en Windows. Desde cualquiera de ellos compilas para el Amiga.",
      amiga: {
        titulo: "En tu Amiga",
        lista: [
          "Para compilar, un 68000 y AmigaOS 2.0 o posterior.",
          "Los programas funcionan desde AmigaOS 3.0. Para MUI y HTTPS, un 68020.",
          "Trae Forja, el IDE de Dash, e Inferencia, la IA que programa en el Amiga.",
        ],
        instalar: "Descomprímelo y haz doble clic en Instalar. Si ya tienes Dash, lo pone al día.",
        boton: "Descargar para Amiga",
      },
      linux: {
        titulo: "En Linux",
        texto: "Un PC de 64 bits o una Raspberry Pi con un sistema de 64 bits. Descomprímelo y ejecuta instalar.sh. Necesita python3, clang, lld y llvm.",
        pc: "Linux (PC)",
        pi: "Linux ARM64 (Raspberry Pi)",
      },
      windows: {
        titulo: "En Windows",
        texto: "Windows 10 u 11 de 64 bits. Descomprímelo y ejecuta instalar.cmd. Trae dentro todo lo que necesita.",
        boton: "Windows",
      },
      notas: "Qué trae esta versión",
      guia: "Guía de instalación, paso a paso",
      codigo: "El código, en GitHub",
    },
    novedades: {
      titulo: "Novedades: Dash 3.0",
      texto: "La última versión es la 3.2.2, del 27 de diciembre de 2026. Tu programa de Dash ya no se queda en el Amiga: el mismo código compila también para Linux, en un PC o en un ARM como la Raspberry Pi, para Windows y para DashOS. La idea fue de SantiDarkG, que quería llevar su 3D del Amiga al PC. Desde la 2.0, con la misma orden, dash, un programa se compila de dos formas: a un ejecutable hunk nativo del Amiga, o a C intermedio que compila GCC.",
      lista: [
        {
          estado: "Nuevo en la 3.0",
          titulo: "El mismo programa, también en el PC",
          texto: "Ventanas, gráficos, pantallas propias, GadTools, MUI, el sonido de Paula, el 3D de MiniGL y la red con HTTPS funcionan en Linux, en Windows y en DashOS sin tocar el programa. Hay un paquete para Linux x86-64, otro para Linux ARM64 y otro para Windows: se descomprimen, se instalan sin compilar nada y ya puedes compilar para el Amiga y para el PC. Además, las tareas de Dash tienen su propia memoria y se hablan por canales.",
        },
        {
          estado: "Nuevo en la 2.20",
          titulo: "Sistemas de archivos en Dash",
          texto: "Con ./dash --handler, un programa de Dash es un handler de DOS, un sistema de archivos del Amiga, con 19 funciones para paquetes, volúmenes y bloques del dispositivo y un ejemplo, un disco en RAM. Además, MiniGL dibuja listas enteras de vértices de una vez, lib/motor3d.dash es el motor 3D por software de Titan Force para otros juegos, y las aplicaciones MUI se pueden iconificar desde el programa.",
        },
        {
          estado: "Desde la 2.0",
          titulo: "Dos formas de compilar",
          texto: "Por defecto, dash genera directamente el ejecutable hunk nativo del Amiga, con su código 68000. Con --gcc genera C intermedio y lo compila el GCC de Amiga. El lenguaje, las funciones y lo que hace el programa son los mismos por los dos caminos.",
        },
        {
          estado: "Para el Amiga",
          titulo: "Y compila en el propio Amiga",
          texto: "La orden dash funciona en Linux, en Windows y en el Amiga, desde un 68000 con OS 2.0. En el Amiga se instala con dash-3.2.2-amiga.lha y su propio instalador, que trae también Forja, el IDE de Dash, con sus editores de sprites y de mapas, e Inferencia, la IA que programa en el Amiga. Un \"hola\" se compila en menos de un segundo en un A1200 emulado, y en 2 o 3 segundos en un A500. El ejecutable que sale es idéntico en el PC y en el Amiga.",
        },
        {
          estado: "Medido",
          titulo: "Los dos caminos, medidos",
          texto: "En la comparativa de abajo salen los dos. El directo es más rápido que el de C en textos y bucles, y arranca antes; en coma flotante y dibujando líneas empatan. El de C sigue por delante con listas (un 15 %) y en llamadas a funciones en un A1200 (un 11 %).",
        },
        {
          estado: "Hecho",
          titulo: `${BUILTINS} funciones, cada una explicada`,
          texto: "Todas están explicadas en castellano y en inglés: qué es cada parámetro, qué devuelven y qué pasa si fallan, con una introducción y un ejemplo probado por grupo. Entre las nuevas de la 2.x hay imágenes JPEG, PNG, WebP y SVG que decodifica el propio programa, fuentes TrueType y WOFF, red en segundo plano, un gestor de ventanas, un depurador que también usa VS Code y, en la 2.2, mapas de tiles. Con @link se pueden enlazar librerías de C; QuickJS ya funciona compilado directo a hunk.",
        },
        {
          estado: "Futuro",
          titulo: "PowerPC, sin pasar por C",
          texto: "El modo --gcc genera C y lo compila el GCC de Amiga de bebbo. Hoy da ejecutables de 68000 y sirve para los programas que llevan C dentro (@native). Los ejecutables de 68k ya funcionan en MorphOS con su emulación. La versión nativa para MorphOS y AmigaOS 4 la generará el propio compilador de Dash, como ya hace con el 68000 y con AArch64, sin pasar por C. Está decidido y aún sin empezar.",
        },
      ],
    },
    frenteC: {
      titulo: "Lo que en C se hace a mano, Dash lo trae hecho",
      texto:
        "Con C se puede programar todo el Amiga, pero cada programa empieza por lo mismo: abrir librerías, pedir memoria y devolverla, comprobar cada puntero y cerrarlo todo en orden, también cuando algo falla. En Dash eso ya está hecho, y en el código queda solo lo que hace tu programa. Aquí tienes tres tareas escritas en C con el SDK y en Dash. El C está escrito como en un programa de verdad: comprueba cada error y libera todo lo que pide.",
      lineas: "líneas",
      menos: "menos que en C",
      cuenta:
        "Se cuentan las líneas de código, sin las vacías ni las que solo llevan un comentario. Los seis programas se compilaron (el C con m68k-amigaos-gcc -O2, los includes de AmigaOS y el SDK de AmiSSL; el de Dash, con ./dash) y se probaron en FS-UAE con AmigaOS 3.2: los de la ventana y el fichero, en un A1200; los de HTTPS, en un 68040 con AmiSSL 5.",
      fuentes: "Los seis programas, en GitHub",
      pestanas: { ventana: "Una ventana con un botón", lineas: "Un fichero en líneas", https: "Una página por HTTPS" },
      notas: {
        ventana:
          "Los dos abren una ventana en el Workbench con un botón de GadTools y escriben \"Pulsado\" cada vez que se pulsa. En C hay que bloquear la pantalla, pedir su información visual, calcular dónde empieza el interior de la ventana según el borde y la fuente, atender el aviso de repintar y devolverlo todo al final, en orden. En Dash, gt_init, gt_button y gt_attach hacen todo eso, y al acabar el programa la ventana y sus gadgets se liberan solos.",
        lineas:
          "Los dos leen S:Startup-Sequence, guardan sus líneas y las escriben de la última a la primera. El C lee el fichero entero, lo corta en su sitio y guarda las líneas en una tabla que crece con realloc, así que no tiene límite de longitud, igual que el de Dash. Con un búfer fijo y fgets sería más corto, pero una línea más larga que el búfer saldría partida en dos. En Dash, el texto y la lista se liberan solos.",
        https:
          "Los dos bajan la portada de esta web, comprueban que el certificado es válido y que es de este servidor, y dicen el estado y el tamaño de la página. El C usa bsdsocket.library y AmiSSL directamente: abre las librerías, busca el nombre, conecta, prepara el TLS, lee la respuesta en un búfer que crece y separa las cabeceras. También tiene que pedir más pila, porque OpenSSL no cabe en la que suele dar el Shell; Dash la pone él solo. El de Dash usa lib/red/http.dash, que viene con Dash, y hace más: sigue redirecciones, entiende las respuestas por trozos (chunked) y las comprimidas, y no se queda esperando para siempre si el servidor no contesta. En C también se puede usar una librería de otros, pero hay que buscarla, compilarla y enlazarla.",
      },
      listaTitulo: "Lo que ya no tienes que hacer tú",
      lista: [
        ["La memoria", "En C, cada malloc necesita su free y cada OpenLibrary su CloseLibrary, en el orden justo y en cada salida por error. En Dash, los textos, las listas y los structs llevan un contador de referencias y se liberan solos cuando ya nadie los usa, sin recolector de basura y sin pausas. Sus bloques salen de un pool de memoria de exec, que al terminar el programa se devuelve entero. Para buscar fallos, ./dash --memcheck avisa de lo que se libera dos veces, de lo que se usa ya liberado y de lo que queda sin liberar al salir."],
        ["Textos y listas", "En C, un texto es un char * con un tamaño que decides tú antes, y una lista es un array de tamaño fijo o una tabla que haces crecer a mano con realloc. En Dash, un texto crece lo que haga falta, se une con + y mete cualquier valor con #{...}. Las listas crecen con push, se recortan con [a:b], se ordenan con sort y tienen tipo ([String], [Nodo]), y hay diccionarios {String: T}. Un índice fuera de la lista no escribe en memoria ajena, como pasa en C."],
        ["El sistema, ya hecho", `${BUILTINS} funciones del Amiga, cada una explicada: ventanas de Intuition, GadTools, MUI y ReAction, gráficos, Blitter, Copper y sprites, sonido y módulos ProTracker, imágenes IFF, PNG y JPEG, red TCP y UDP, TLS con AmiSSL, ARexx, catálogos de idioma y mucho más. No hay que buscar en qué include está cada estructura ni hacer castings, y Dash abre las librerías que hacen falta y las cierra al acabar.`],
        ["Errores con fichero y línea", "AmigaOS 3 no protege la memoria. En C, leer un campo por un puntero NULL da basura, escribirlo machaca los vectores del procesador, que están en la dirección 0, y una división por cero acaba en un Guru. Un programa de Dash, en cambio, para con un mensaje como Error: campo de nil (en juego.dash:42), cierra sus ventanas y pantallas, libera su memoria y deja el Amiga funcionando. Con una excepción del procesador (dirección impar, instrucción ilegal, división por cero...) dice cuál fue y dónde; con --memcheck, también la línea de Dash. Funciona en cualquier Amiga, también en un 68000 sin MMU, y cuesta poco: el ejecutable de Tachyon, con 30.000 líneas, crece un 0,1 %. Lo que no puede evitar es que tu propio C (@native) escriba por un puntero salvaje."],
        ["Una orden, un ejecutable", "./dash programa.dash -o programa da el ejecutable de Amiga, en el PC o en el propio Amiga, desde un 68000 con AmigaOS 2.0. No hay que montar un SDK, elegir librerías de enlace ni escribir un Makefile. Con ./dash --gcc, el mismo programa pasa por C y lo compila el GCC de Amiga. El mismo código compila también para DashOS (AArch64). PowerPC, para MorphOS y AmigaOS 4, es el siguiente paso; mientras, los ejecutables de 68k ya funcionan en MorphOS con su emulación."],
        ["Las herramientas", "La extensión de VS Code marca los errores mientras escribes, compila, lanza el programa en el emulador y depura con F5, y su editor visual de MUI coloca los objetos de la ventana y escribe el código. En el Amiga, Forja, el IDE de Dash, compila y depura, tiene su diseñador de ventanas MUI y trae editores de sprites y de mapas. Y Dash está probado en programas grandes: Tachyon, un navegador web de más de 90.000 líneas; Trasfondo, el escritorio que se dibuja en el fondo del Workbench; y Hangar, unas 12.000 líneas, que busca, instala y pone al día programas del Amiga."],
      ],
    },
    curiosos: {
      titulo: "Para curiosos",
      texto: "Cómo es Dash por dentro, cuánto corre frente a C, Blitz y AMOS, y toda la documentación. Cada parte se abre por separado.",
      enlace: "Enlace a esta parte",
      bloques: {
        "frente-a-c": ["Frente a C", "La misma tarea en C y en Dash, línea a línea. Dash necesita de un {min} % a un {max} % menos de líneas."],
        tuberia: ["De Dash a 68k", "Tres ejemplos con su código en Dash, el C que genera y cómo quedan en el Amiga."],
        todo: [`Las ${BUILTINS} funciones`, "Ventanas, gráficos, sonido, red y el resto del sistema, contadas por área."],
        tecnica: ["Bajo el capó", "Los tipos, los números, la memoria y cómo se prueba."],
        comparativa: ["Frente a Blitz y AMOS", "Seis pruebas de velocidad en un A1200 y un A500 emulados, con el código de cada lenguaje."],
        historia: ["Cada vez más rápido", "Lo que ha mejorado desde la primera medida, y cada versión con lo que trajo."],
        requisitos: ["Lo que necesitas, al detalle", "Para los programas, para compilar en el Amiga y para compilar en el PC."],
      },
    },
    tuberia: {
      titulo: "De tus líneas a un ejecutable de 68k",
      texto: "Aquí tienes tres ejemplos. En cada uno puedes ver el código en Dash, el C que sintetiza el camino por C (dash --gcc) y cómo queda en el Amiga. Sin --gcc, el compilador se salta el C y genera el código 68000 directamente.",
      pasos: ["Dash", "C", "m68k-amigaos-gcc", "Amiga"],
      dash: "Lo que escribes",
      c: "El C que genera Dash",
      amiga: "En el Amiga",
      bytes: "de ejecutable",
      pestanas: { hola: "Una ventana", mui_hola: "MUI", gravedad: "Coma fija" },
      notas: {
        hola: "Una ventana con su bucle de eventos, en quince líneas. El ejecutable completo, con su runtime, ocupa:",
        mui_hola: "Una ventana MUI con dos botones y sus atajos de teclado, sin calcular ninguna coordenada. Funciona con MUI 3.8 y 5.",
        gravedad: "Bolas que caen y rebotan usando números de coma fija. Escribes 0,85 y Dash lo convierte en aritmética entera. En un 68000, multiplicar en Fixed es 2,6 veces más rápido que en Float.",
      },
    },
    todo: {
      titulo: `${BUILTINS} funciones para exprimir el Amiga`,
      texto: "Ventanas, gráficos, sonido, red y el resto del sistema, sin escribir C y sin tener que buscar en qué librería está cada cosa:",
      lista: [
        ["Interfaz", "Intuition, GadTools, ReAction y MUI 3.8 o 5, con zona de dibujo y doble búfer. Puedes usar la que prefieras."],
        ["Gráficos", "Copper, Blitter y BOBs, sprites de hardware (también acoplados) y por software, mapas de tiles con capas y objetos, doble búfer, tarjetas gráficas (CyberGraphX y Picasso96) e imágenes IFF, PNG, JPEG o GIF."],
        ["Red", "TCP, UDP y HTTPS con AmiSSL 5.1, que reaprovecha la sesión TLS entre conexiones."],
        ["El lenguaje", "Tipos inferidos, structs con métodos, lambdas, listas y diccionarios con tipo, Float y Fixed 16.16 y módulos. La memoria se libera sola con contadores de referencias, así que no hay un recolector de basura que pare el programa en mitad de una animación."],
        ["En tu idioma", "Los programas pueden salir en el idioma de quien los usa. Los textos se marcan con tr y las traducciones van en catálogos de locale.library, como en los programas del sistema."],
        ["Si hace falta", "Si necesitas ir a más bajo nivel, puedes meter C dentro del código (@native, @c) o enlazar cualquier librería (@link)."],
        ["Sin Gurus", "Un campo de un struct que es nil, una división por cero o una instrucción ilegal ya no tiran el Amiga. El programa dice qué ha pasado y dónde, cierra sus ventanas, libera su memoria y el sistema sigue funcionando. Vale para cualquier Amiga, también para un 68000 sin MMU."],
      ],
    },
    tecnica: {
      titulo: "Bajo el capó",
      texto: "Dash no es un intérprete. Desde la 2.0, su compilador genera él mismo el código de 68k; con --gcc, traduce a C y lo compila GCC, como en la 1.x. Así funciona por dentro:",
      lista: [
        ["La cadena", "El compilador, escrito en C, lee tu .dash, lo comprueba (tipos, nombres, structs), genera el código 68000 y lo enlaza con su runtime en un ejecutable normal de AmigaOS, en el PC o en el propio Amiga. Con --gcc, lo pasa por un analizador hecho con Lark, lo escribe en C y lo compila m68k-amigaos-gcc con -O2."],
        ["Los tipos", "Int de 32 bits, Float, Fixed 16.16, String y Bool; listas [T] y diccionarios {String: T} con tipo; structs con métodos y campos weak, enums, constantes y funciones como valor. Los tipos se deducen solos y casi nunca hace falta escribirlos."],
        ["Los números", "Float se calcula por software, con la suma y la multiplicación en ensamblador de 68000, o con la FPU 68881/68882 si compilas con --fpu. Fixed 16.16 hace decimales con aritmética entera; en un 68000, multiplicar así es 2,6 veces más rápido que con Float."],
        ["La memoria", "Textos, listas y structs llevan un contador de referencias y se liberan solos, igual que los temporales de cada vuelta de un bucle. No hay recolector de basura ni pausas. Para buscar fallos, --memcheck avisa de las dobles liberaciones y de lo que queda sin liberar al salir, y --profile cuenta las llamadas y el tiempo de cada función."],
        ["Lo que sale", "Un ejecutable para Kickstart 3.0 o posterior (usa los pools de memoria de exec V39) que funciona en un 68000. Una ventana con su bucle de eventos ocupa 5 KB. Con --small ocupa un 7 % menos, y con --debug sale preparado para el depurador, con los números de línea de tu .dash."],
        ["Probado en el Amiga", "Más de 400 programas de prueba se compilan y se ejecutan en FS-UAE, en un A1200, un A500 y un A1200 con AmigaOS 3.2, y con MUI, AmiSSL o tarjeta gráfica cuando los necesitan. El compilador directo está escrito en C (unas 13.000 líneas). El camino por C es de Python (unas 42.000 líneas), y VS Code usa ese mismo código para entender el lenguaje."],
      ],
    },
    comparativa: {
      titulo: "Frente a Blitz y AMOS",
      texto:
        "Los mismos programas escritos en Dash, AmiBlitz3, AMOS Professional y C (SAS/C y GCC), compilados con lo que trae Coffin OS y medidos en un A1200 emulado a velocidad real. Dash sale dos veces: compilado directo a hunk y por C con GCC. Por C, en cálculos y llamadas va igual de rápido que C, y con textos y listas es el más rápido de todos; ahí AmiBlitz3 y AMOS tardan de 10 a 40 veces más. El directo va más rápido que el de C en textos y bucles, empata en coma flotante y líneas, y va algo más lento con listas. En coma flotante y dibujando líneas gana C.",
      prueba: "Prueba",
      menos: "Menos es mejor. En naranja, el mejor de cada fila.",
      division: "División por cero",
      enlace: "La comparativa completa: también en un A500, el tamaño de los ejecutables, la estabilidad y cómo se midió",
      velocidad: "Velocidad: milisegundos que tarda cada programa de principio a fin. Menos es mejor. Cada barra se compara con la del más lento de su prueba.",
      verCodigo: "Ver el código",
      codigoC: "C (SAS/C y GCC)",
      porqueTitulo: "Por qué salen así",
      porque: [
        ["Dash directo", "El compilador directo genera el código él mismo. Hace en línea el acceso a las listas, saca del bucle los cálculos que no cambian y une texto y número en una sola llamada, escrita para eso. Con listas aún va algo más lento que Dash por C, porque GCC comprueba una sola vez, fuera del bucle, que la lista existe. Arranca antes y compila también en el propio Amiga."],
        ["Dash por C y GCC", "Dash no compila mejor que GCC. Por C, genera C y lo compila el mismo GCC, así que donde hacen lo mismo empatan (bucle y llamadas). Gana donde usa su propio runtime en vez de la librería de C. Para pasar un número a texto saca dos cifras en cada división, en vez de usar el sprintf de libnix, que tiene que ir leyendo el formato. Para el resto (%) usa la división de 16 bits del 68000 cuando los números caben, en vez de la rutina de 32 bits de libgcc. Y escribe con Printf de dos.library, sin los búferes del printf de C, por eso gasta menos memoria. Un programador de C podría hacer lo mismo a mano. La prueba mide lo que sale escribiendo cada lenguaje de la forma normal."],
        ["SAS/C", "Es un compilador de 1995 que optimiza menos que GCC 6. GCC mete la función dentro del bucle y SAS/C la llama de verdad, así que las llamadas tardan más del doble que con GCC (522 ms frente a 224 ms) y el bucle un 20 % más. Gana en coma flotante porque con MATH=FFP usa el formato rápido de Motorola de la ROM (mathffp.library), que tiene menos precisión que el IEEE de los demás. Su sprintf es más rápido que el de libnix y sus ejecutables son pequeños."],
        ["AmiBlitz3", "Hace los ejecutables más pequeños (476 bytes uno vacío), porque solo enlaza las rutinas que usas, y es el que antes arranca. Con enteros tarda de 6 a 13 veces más que C compilado con GCC. Se compiló con -r, que según su ayuda optimiza el tamaño, y con el resto de opciones por defecto, sin afinarlo ni revisar el código que genera. Sin su depurador no comprueba nada: dividir por cero da 2147483647 y un índice fuera de rango escribe en otra zona de memoria."],
        ["AMOS Pro", "Su compilador copia en cada ejecutable las rutinas de su librería y sus datos de sistema (lo avisa al compilar). Por eso un programa vacío ocupa 54 KB, tarda casi un segundo en arrancar mientras monta su propio sistema de pantallas y usa unos 165 KB. Lo más lento son los procedimientos, que tardan de 34 a 41 veces más que en C. A cambio, comprueba los errores igual que su intérprete: si divides por cero o usas un índice fuera de rango, se para con un mensaje de error."],
      ],
    },
    historia: {
      titulo: "Cada vez más rápido",
      texto: "Dash se mide en un A500 y un A1200 emulados cada vez que cambia algo importante, y se guardan todas las medidas. Esto es lo que ha mejorado en un A500 desde la primera, el 14 de octubre de 2026:",
      antes: "antes",
      ahora: "ahora",
      unidad: "microsegundos por vuelta",
      veces: "veces más rápido",
      hitosTitulo: "Lo que se hizo",
      hitos: [
        ["27 dic.", "Dash 3.2.2: dar un entero a un parámetro con decimales podía dar un número disparatado, en todos los sistemas. Conviene volver a compilar los programas. El paquete del Amiga lleva Forja 0.9.2."],
        ["23 dic.", "Dash 3.2.1: arreglos de seguridad para los programas que abren fuentes, imágenes o respuestas que vienen de internet. Conviene volver a compilarlos."],
        ["21 dic.", "Dash 3.2.0: un certificado aceptado solo para su servidor (tls_trust_host), la memoria de los programas sale de la fast para no dejar al Amiga sin chip, arreglos de seguridad en la red y el aviso de los tipos privados de otro módulo, que contó Aurora Rogers."],
        ["10 dic.", "Dash 3.1.0: Print escribe sin salto de línea con newline = false, y el manual va en DASH:Docs del Amiga, que pidió Ferrán García; los botones de GadTools llegan a On Gadget y en Linux Ctrl-C cierra los programas con ventanas."],
        ["10 dic.", "Dash 3.0.1: arreglos para Windows (sin consola negra en los programas con ventanas, iconos y catálogos desde un acceso directo, más pila) y Print con console_write en orden, que contó Ferrán García."],
        ["8 dic.", "Dash 3.0.0: el mismo programa compila para Linux (x86-64 y ARM64), Windows y DashOS, con un paquete para instalar Dash en cada sistema; tareas con memoria propia y canales. La idea fue de SantiDarkG."],
        ["25 nov.", "Dash 2.21.0: aceptar, después de avisar al usuario, un certificado TLS que no se puede comprobar, como hacen los navegadores (tls_last_cert, tls_trust). dashgit lo usa con los servidores https."],
        ["24 nov.", "Dash 2.20.0: sistemas de archivos escritos en Dash (./dash --handler), MiniGL en bloque, lib/motor3d.dash, el motor 3D de Titan Force, iconificar aplicaciones MUI (lo pidió PerspexSphinx para Tachyon) y el rodeo del fallo del JIT de Emu68 que colgaba Tachyon en una PiStorm (lo contaron David Martínez y BordanBordan). Con la extensión de VS Code 0.6.0."],
        ["21 nov.", "Dash 2.19.0: net_bg_peer, la dirección a la que llegó de verdad una conexión, para que Tachyon se proteja del DNS rebinding (lo pidió la revisión de seguridad de Rodrigo Sáez), y flake.nix para preparar Dash con Nix (de nihirash)."],
        ["21 nov.", "Dash 2.18.2: tooltype() mira primero el icono de proyecto con el que se abrió el programa, como hace el Workbench (lo contó Ferrán García)."],
        ["18 nov.", "Dash 2.18.1: con DOpus de escritorio, lo pintado con desktop_canvas (el panel de Trasfondo) ya no se queda en pantalla al quitarse (lo contó Ferrán García)."],
        ["18 nov.", "Dash 2.18.0: wm_screen_front, para saber si la pantalla del Workbench está delante (el dock de Trasfondo ya no sale con DOpus delante, lo contó Ernesto Laura de la Fuente), y arreglos de lo que salió con Fragua y Tachyon: structs sin campos, conversiones con --fpu, x.close(), const W, step y métodos con _."],
        ["17 nov.", "Dash 2.17.1: los arreglos que salieron al grabar el vídeo de Forja 0.8 (Esc, Ctrl+/ con teclado castellano, campos de texto en MUI 3.8, sprites tras Ctrl-C), con Forja 0.8.1."],
        ["17 nov.", "Dash 2.17.0: el ensamblador en línea, completo para demos (funciones en asm, memoria chip, FPU, interrupciones), funciones para demos (saltar en un MOD, leer el raster, cambiar el copper en marcha) y la orden dash con menos de la mitad de memoria: Forja ya se compila en un A1200 con 8 MB. Trae Forja 0.8, con paneles de extensiones y herramientas de demos, e Inferencia 0.2, el copiloto de Forja."],
        ["17 nov.", "Dash 2.16.0: ensamblador 68k en línea con la sintaxis de Devpac y ASM-One, 3D con MiniGL, la ayuda de Dash dentro del Amiga (también para MultiView) y la orden dash compila en la mitad de tiempo. Trae Forja 0.7.0, con extensiones: git, Inferencia como copiloto, sprites, mapas y herramientas para demos."],
        ["16 nov.", "Dash 2.15.0: los programas de Dash abren ventanas en DashOS, con menús, ficheros y el selector de DashOS. En el Amiga, el espacio libre de un disco (path_free_kb), elegir un cajón (dialog_drawer) y opciones excluyentes en los menús de MUI. Y ./dash ya funciona en AmigaOS 3.9 con su ROM Update, como avisó JaviTecH."],
        ["12 nov.", "Dash 2.14.0: esconder ventanas de otros programas en AmigaOS 3.2 (wm_hide y wm_show), para los espacios virtuales de Trasfondo. Y un programa que acaba ya no espera a las imágenes que aún decodifica."],
        ["12 nov.", "Dash 2.13.0: ventanas modales en MUI. Con mui_window_modal, mientras una ventana está abierta las demás del programa esperan (lo pidió David Martínez)."],
        ["12 nov.", "Dash 2.12.0: lo que necesitan las ventanas modernas y el explorador de archivos de Trasfondo: mirar clics sin quitárselos a nadie, la barra de título de cualquier ventana, permisos, comentario y fecha de los ficheros y copiar a trozos con progreso. Y Forja 0.6.2 enseña las variables del depurador en árbol (lo pidió David Martínez)."],
        ["12 nov.", "Dash 2.11.0: Ctrl-C para un programa que da vueltas. Un bucle sin fin ya no obliga a reiniciar el Amiga: Break en la Shell o Parar en Forja 0.6.1 lo acaban, y casi no cuesta (lo contó David Martínez). Además, pegar con Amiga+V en los campos de MUI 3.8 (lo contaron Alex Agauser y Ferrán García) y ventanas de fondo, para que la barra de Trasfondo quede detrás de todo (lo contó Ferrán García)."],
        ["10 nov.", "Dash 2.10.0: los grupos de las expresiones regulares. regex_group(1) da lo que atrapó el primer ( ), y regex_groups() todos en una lista (lo pidió David Martínez)."],
        ["10 nov.", "Dash 2.9.1: Forja 0.6.0 pone Dash al día desde el propio Amiga, sin lha: mira en GitHub, lo comprueba todo antes de cambiar nada y no toca tus ficheros. Y estrena una barra de botones con iconos de color."],
        ["10 nov.", "Dash 2.9.0: if a in (1..10), también con step, en listas, textos y diccionarios, not in, y 1 <= a <= 10 como en Python (lo pidió David Martínez). Y lib/requisitos.dash comprueba en el Amiga lo que necesita un programa, de la línea Requires: de su .readme, la de Aminet."],
        ["9 nov.", "Dash 2.8.0: screen_save_png guarda la pantalla como PNG, también la de una tarjeta gráfica. Con ella, Trasfondo 2.8.7 hace capturas de pantalla (lo pidió JaviTecH)."],
        ["9 nov.", "Dash 2.7.0: en Forja 0.5.2, Help o F1 enseñan la ayuda de lo que hay en el cursor (idea de Javier R. Santurde \"Tolkien\"), y F5 y F10 funcionan con el puntero en cualquier sitio (lo contó David Martínez). Y bitmap_create prepara dibujos sin parpadeo (lo contó JaviTecH)."],
        ["8 nov.", "Dash 2.6.4: la documentación de las 961 funciones, cada una explicada, con un ejemplo probado por grupo. Al probarlas se arreglaron ocho fallos, entre ellos el joystick y el relleno de gfx_flood."],
        ["8 nov.", "Dash 2.6.3: el paquete del Amiga trae Forja 0.5.1, donde al depurar el código ya no salta ni se repinta entero (lo contó David Martínez)."],
        ["8 nov.", "Dash 2.6.2: las interpolaciones con más de 16 números ya salen bien en ./dash, y Forja 0.5 elige dónde dejar los ejecutables (idea de Ferrán García)."],
        ["7 nov.", "Dash 2.6.1: dos programas con lienzo en el escritorio a la vez (Trasfondo y otro) ya no cuelgan la pantalla, y los sprites en una pantalla PAL normal ya no avisan de RTG."],
        ["7 nov.", "Dash 2.6.0: soltar iconos del Workbench sobre las ventanas MUI (Tachyon abre así una página guardada), los builtins propios de DashOS y return en Main por los dos caminos."],
        ["7 nov.", "Dash 2.5.0: arreglos del compilador que encontró Forja, la fuga de memoria del fondo de Trasfondo e imágenes a otro tamaño con bordes suaves; el paquete del Amiga trae Forja 0.4, con autocompletado e ir a la definición, y dashgit 0.2 alfa."],
        ["6 nov.", "Dash 2.4.0: un puerto ARexx propio, avisos en el escritorio, iconos a otro tamaño y pegar con Amiga + V en los campos de GadTools y ReAction."],
        ["4 nov.", "Dash 2.3.1: el paquete del Amiga trae dashgit (en alfa, con mucho por probar) y Forja 0.3 con su menú Git; y la red ya se cierra al salir con el compilador directo."],
        ["4 nov.", "Dash 2.3.0: compila para DashOS (AArch64), SHA-1 y lo demás para dashgit, iconos .info y ventanas de otros programas para el dock de Trasfondo, y un instalador que pone al día la instalación anterior sin cortar el arranque."],
        ["3 nov.", "Dash 2.2.0: mapas de tiles con capas y objetos, sprites acoplados, doble búfer de pantalla y key_down, lo que piden los editores de Forja y Fragua, la biblioteca de juegos."],
        ["3 nov.", "Dash 2.1.0: el mismo C enlazado vale por los dos caminos, el directo y por C con GCC, el paso para llevar programas a PowerPC."],
        ["3 nov.", "Dash 2.0.2: el compilador directo une textos en la mitad de tiempo y ya es más rápido que el camino por C en textos y bucles."],
        ["2 nov.", "Dash 2.0.1: una sola orden, dash, directo a hunk o por C con --gcc. Varios programas que miden la CPU a la vez ven todas las tareas."],
        ["31 oct.", "Dash 2.0: un compilador propio genera el código 68000 sin GCC, en el PC o en el propio Amiga. Un \"hola\" se compila en menos de un segundo en un A1200."],
        ["30 oct.", "Los bloques pequeños vuelven al sistema: tras soltar 3.000 structs con texto, el programa devuelve 149 KB que antes se quedaba."],
        ["28 oct.", "Dash 1.0.1: cada texto guarda su longitud. Texto + número va un 17 % más rápido, buscar en un diccionario con una clave literal un 34-41 %, y cada programa usa 8 KB menos de memoria."],
        ["25 oct.", "Cabecera de objetos de 16 bytes: 1.000 structs pequeños ocupan 24 KB en vez de 33 KB."],
        ["25 oct.", "--cpu 68020 a 68060: compilando para un 68040 en vez de para un 68000, Fixed divide 34 veces más rápido y los textos van un 13 % más deprisa."],
        ["15 oct.", "Fixed 16.16: decimales con aritmética entera, 2,6 veces más rápidos que Float en un 68000."],
        ["15 oct.", "Conteo de referencias completo. Las listas son dueñas de lo que guardan, y los objetos nuevos ya no se ponen a cero porque su constructor rellena todos los campos."],
        ["15 oct.", "Una caché de bloques en clases de 8 bytes para structs y listas, funciones static y pila propia de 16 KB."],
        ["14 oct.", "Float propio, con la suma y la multiplicación en ensamblador de 68000. Multiplicar es ahora 1,5 veces más rápido que con la primera versión, escrita en C."],
        ["14 oct.", "Los temporales de cada vuelta se liberan de una vez; *, / y % usan la división del 68000 cuando los números caben; los textos salen de una caché de bloques y los números se escriben de dos en dos cifras."],
      ],
    },
    documentacion: {
      titulo: "La documentación",
      texto: "Todo está en GitHub, en castellano y en inglés:",
      lista: [
        ["DOCUMENTACION_LENGUAJE", "Guía del lenguaje", "de cero a tu primer programa completo"],
        ["MANUAL_REFERENCIA", "Manual de referencia", "cada parte del lenguaje y de la API del Amiga, con ejemplos"],
        ["QUICK_REFERENCE", "Referencia rápida", "la sintaxis entera en una chuleta"],
        ["BUILTINS", `Las ${BUILTINS} funciones`, "cada una explicada, con un ejemplo probado por grupo"],
        ["INSTALACION", "Instalación", "Dash en el Amiga o en el PC (directo o por C con gcc) y el emulador, paso a paso"],
        ["MUI_EDITOR", "El editor visual de MUI", "el formato .dashui y la extensión de VS Code"],
        ["COMPARATIVA", "Comparativa", "Dash frente a Blitz, AMOS y C, con números"],
      ],
    },
    lightstorm: {
      titulo: "LightStorm 3D, de SantiDarkG",
      texto: "Santi (SantiDarkG) empezó dándole al LightWave del Amiga coordenadas UV, texturas y formatos de hoy, y ha acabado escribiendo un programa de 3D nuevo: LightStorm 3D, con módulo de animación, editor NLA y editor de UVs. Su interfaz está hecha con Dash. También pasó a Dash su CloudSync: en un A1200 a 14 MHz, la ventana se abre en 0,7 s en vez de los 50,1 s que tardaba con Hollywood.",
      rust: "Ahora usa Dash para llevar al 68k programas escritos en Rust: compila para el 68k el motor del programa original, lo envuelve en C y monta encima el programa de Amiga con Dash. La primera prueba es WordCraft, un procesador de textos.",
      verVideo: "Reproducir",
      tituloVideo: "SantiDarkG: de LightWave a LightStorm 3D, con Dash (5 min)",
    },
    editor: {
      titulo: "Programa en VS Code, prueba en el Amiga",
      texto: "La extensión \"Dash for Amiga\" colorea el código, marca los errores mientras escribes, autocompleta, salta a la definición y da formato. Compila el programa y lo lanza en FS-UAE o Amiberry, depura con F5 (también en un Amiga real, por la red) e incluye un diseñador visual de ventanas MUI: colocas los objetos y la extensión escribe el código.",
      instalar: `Se instala desde el fichero .vsix de su página en GitHub (versión ${extension.version}).`,
      boton: "Bajar la extensión",
      verVideo: "Reproducir",
      tituloVideo: "Dash para Amiga en VS Code: tutorial de la extensión (6 min)",
      editorMui: "El diseñador visual de ventanas MUI",
    },
    requisitos: {
      titulo: "Lo que necesitas",
      amiga: ["Para los programas", "AmigaOS 3.0 o posterior; con un 68000 basta. Para MUI y HTTPS, un 68020. También funcionan en MorphOS, con su emulación de 68k."],
      instalarAmiga: ["Para compilar en el Amiga", "Un 68000 y AmigaOS 2.0 o posterior. Descarga dash-3.2.2-amiga.lha de las releases de GitHub, descomprímelo y haz doble clic en Instalar: deja el cajón Dash donde elijas y añade el Assign DASH: y el Path a S:User-Startup (si ya tienes Dash, lo pone al día en su sitio). Desde la 2.9.1, Forja trae las versiones nuevas desde su menú Proyecto. Luego, en un Shell: dash DASH:examples/hola.dash -o RAM:hola. Trae también Forja, el IDE de Dash, e Inferencia, la IA que programa en el Amiga (las dos usan MUI: Forja, la 3.8 o la 5; Inferencia, la 5)."],
      pc: ["Para compilar en el PC", "Linux (x86-64 o ARM64) o Windows: descarga su paquete de las releases de GitHub (dash-3.2.2-linux-x64.tar.gz, dash-3.2.2-linux-arm64.tar.gz o dash-3.2.2-windows-x64.zip) y ejecuta instalar.sh o instalar.cmd; en Linux, con clang y lld del sistema. Compilas en el PC y pasas al Amiga un ejecutable listo para usar, o compilas en el propio Amiga. Para --gcc (y los programas con C dentro), además Lark y el compilador cruzado m68k-amigaos-gcc."],
      guia: "Guía para empezar",
    },
    pie: [
      { texto: "Dash en GitHub", url: REPO },
      { texto: "Tutorial en YouTube", url: `https://youtu.be/${VIDEO}` },
    ],
  },
  en: {
    titulo: "Dash: program your Amiga and take the same code to Linux, Windows and DashOS",
    descripcion:
      "A language for the classic Amiga that reads like Python and compiles to native 68k. Since 3.0, the same program also runs on Linux, Windows, the Raspberry Pi and DashOS. Free.",
    portada: {
      titulo: "Program your Amiga. Then take it to your PC.",
      texto:
        "Dash is the language I made to program the Amiga without fighting C. It reads a lot like Python and gives you a real 68k executable. Since 3.0, the same program also runs on Linux, Windows, the Raspberry Pi and DashOS.",
      descargar: "Download Dash",
      vscode: "VS Code extension",
      version: `Version ${VERSION}, free and open source.`,
      taller: "The same program on four systems",
      codigo: "The program, in Dash",
      orden: "The command that compiles it",
      dashos: "And for DashOS, with dash --dashos.",
      pantallas: {
        amiga: { nombre: "Amiga", pie: "On an emulated A1200 with AmigaOS 3.1." },
        linux: { nombre: "Linux", pie: "On Linux, on a PC, after three clicks." },
        windows: { nombre: "Windows", pie: "On Windows. The screenshot is from Wine." },
        pi: { nombre: "Raspberry Pi", pie: "The ARM64 build, the Raspberry Pi one. The screenshot is from an emulator." },
      },
    },
    usos: {
      titulo: "What you can do with Dash",
      lista: [
        {
          id: "hola",
          titulo: "Your first window on the Amiga",
          texto:
            "These lines open a window on the Workbench and wait for you to close it. It compiles with one command, on the PC or on the Amiga itself. On an emulated A1200 it takes under a second.",
          alt: "The Hola Dash window on the Workbench",
        },
        {
          id: "mui",
          titulo: "A window with buttons",
          texto:
            "With MUI you place buttons, lists and text without working out a single coordinate. If you'd rather place them by hand, the visual editor in VS Code draws them with you and writes the code.",
          alt: "The visual MUI window designer in VS Code",
          alt2: "An MUI window with two buttons, made with Dash",
        },
        {
          id: "juego",
          titulo: "Your own game",
          texto:
            "Sprites, tile maps, the Copper, ProTracker music and 3D. I'm making Titán Kaizark: you drive a 20-metre robot through a city. The robot models are by SantiDarkG.",
          alt: "Titán Kaizark: a giant robot in a street, on an emulated Amiga",
        },
        {
          id: "pc",
          titulo: "From the Amiga to your PC",
          texto:
            "Windows, graphics, Paula sound, networking and MiniGL 3D also work on Linux, Windows and DashOS, without touching the program. The idea came from SantiDarkG, who wanted to take his Amiga 3D to the PC.",
          alt: "A lit cube and a coloured triangle, drawn with MiniGL on Linux",
        },
      ],
      ademas: "And also",
      lista2: [
        "If something fails, the Amiga stays up. The program tells you what happened and on which line.",
        "It compiles on the Amiga itself, from a 68000.",
        "Your programs speak their user's language.",
        "Networking, HTTPS and PNG and JPEG images come ready to use.",
      ],
    },
    hechos: {
      titulo: "Made with Dash",
      texto: "These programs are written in Dash. Whatever they needed that the language didn't have, I added to Dash, so now any program can use it.",
      ver: "Its website",
      lista: [
        {
          id: "tachyon",
          nombre: "Tachyon",
          texto: "A web browser for the Amiga, with HTTPS and JavaScript. It has over 90,000 lines of Dash and also runs on AmigaOS 4, Linux and Windows.",
          alt: "Tachyon showing a freemem.space article on AmigaOS",
        },
        {
          id: "trasfondo",
          nombre: "Trasfondo",
          texto: "The desktop drawn on the Workbench backdrop, without covering anything: a bar, a dock and a system monitor.",
          alt: "The Trasfondo panel on the Coffin desktop",
        },
        {
          id: "forja",
          nombre: "Forja",
          texto: "Dash's IDE, on the Amiga itself. It compiles, debugs and comes with sprite and map editors.",
          alt: "Forja's sprite editor drawing a ship",
        },
        {
          id: "inferencia",
          nombre: "Inferencia",
          texto: "The AI that programs on the Amiga. It is also Forja's copilot.",
          alt: "",
        },
      ],
    },
    descarga: {
      titulo: "Install Dash",
      texto: "The dash command runs on the Amiga, on Linux and on Windows. From any of them you compile for the Amiga.",
      amiga: {
        titulo: "On your Amiga",
        lista: [
          "To compile, a 68000 and AmigaOS 2.0 or later.",
          "Programs run from AmigaOS 3.0. For MUI and HTTPS, a 68020.",
          "It brings Forja, Dash's IDE, and Inferencia, the AI that programs on the Amiga.",
        ],
        instalar: "Unpack it and double-click Instalar. If you already have Dash, it updates it.",
        boton: "Download for Amiga",
      },
      linux: {
        titulo: "On Linux",
        texto: "A 64-bit PC or a Raspberry Pi with a 64-bit system. Unpack it and run instalar.sh. It needs python3, clang, lld and llvm.",
        pc: "Linux (PC)",
        pi: "Linux ARM64 (Raspberry Pi)",
      },
      windows: {
        titulo: "On Windows",
        texto: "64-bit Windows 10 or 11. Unpack it and run instalar.cmd. It brings everything it needs inside.",
        boton: "Windows",
      },
      notas: "What's in this version",
      guia: "Step-by-step installation guide",
      codigo: "The code, on GitHub",
    },
    novedades: {
      titulo: "What's new: Dash 3.0",
      texto: "The latest version is 3.2.2, from 27 December 2026. Your Dash program no longer stays on the Amiga: the same code also compiles for Linux, on a PC or on an ARM board like the Raspberry Pi, for Windows and for DashOS. The idea came from SantiDarkG, who wanted to take his Amiga 3D to the PC. Since 2.0, with the same command, dash, a program compiles in two ways: to a native Amiga hunk executable, or to intermediate C that GCC compiles.",
      lista: [
        {
          estado: "New in 3.0",
          titulo: "The same program, on the PC too",
          texto: "Windows, graphics, custom screens, GadTools, MUI, Paula sound, MiniGL 3D and networking with HTTPS work on Linux, Windows and DashOS without touching the program. There is a package for Linux x86-64, one for Linux ARM64 and one for Windows: unpack it, install it without compiling anything, and you can compile for the Amiga and for the PC. Dash tasks also get their own memory and talk through channels.",
        },
        {
          estado: "New in 2.20",
          titulo: "File systems in Dash",
          texto: "With ./dash --handler, a Dash program is a DOS handler, an Amiga file system, with 19 functions for packets, volumes and device blocks and an example, a RAM disk. Also, MiniGL draws whole arrays of vertices at once, lib/motor3d.dash is Titan Force's software 3D engine for other games, and MUI applications can be iconified from the program.",
        },
        {
          estado: "Since 2.0",
          titulo: "Two ways to compile",
          texto: "By default, dash generates the native Amiga hunk executable directly, with its 68000 code. With --gcc it generates intermediate C and the Amiga GCC compiles it. The language, the functions and what the program does are the same on both paths.",
        },
        {
          estado: "For the Amiga",
          titulo: "And it compiles on the Amiga itself",
          texto: "The dash command runs on Linux, on Windows and on the Amiga, from a 68000 with OS 2.0. On the Amiga it installs with dash-3.2.2-amiga.lha and its own installer, which also brings Forja, Dash's IDE, with its sprite and map editors, and Inferencia, the AI that programs on the Amiga. A \"hello\" compiles in under a second on an emulated A1200, and in 2 to 3 seconds on an A500. The executable it produces is identical on the PC and on the Amiga.",
        },
        {
          estado: "Measured",
          titulo: "Both paths, measured",
          texto: "The comparison below shows both. The straight one is faster than the C one with strings and loops, and starts faster; at floating point and drawing lines they tie. The C one is still ahead with lists (15%) and with function calls on an A1200 (11%).",
        },
        {
          estado: "Done",
          titulo: `${BUILTINS} functions, each one explained`,
          texto: "All of them are explained in English and Spanish: what each parameter is, what they return and what happens when they fail, with an introduction and a tested example per group. The new ones in 2.x include JPEG, PNG, WebP and SVG images decoded by the program itself, TrueType and WOFF fonts, background networking, a window manager, a debugger that VS Code uses too and, in 2.2, tile maps. With @link you can link C libraries; QuickJS already works compiled straight to hunk.",
        },
        {
          estado: "Future",
          titulo: "PowerPC, without going through C",
          texto: "The --gcc mode generates C and bebbo's Amiga GCC compiles it. Today it makes 68000 executables and handles programs with C inside (@native). The 68k executables already run on MorphOS through its emulation. The native version for MorphOS and AmigaOS 4 will be generated by Dash's own compiler, as it already does for the 68000 and AArch64, without going through C. That is decided and not started yet.",
        },
      ],
    },
    frenteC: {
      titulo: "What you do by hand in C, Dash already has",
      texto:
        "You can program the whole Amiga in C, but every program starts with the same chores: opening libraries, allocating memory and giving it back, checking every pointer and closing everything in the right order, also when something fails. Dash already does all that, so your code only has what your program does. Here are three tasks written in C with the SDK and in Dash. The C is written as in a real program: it checks every error and frees everything it asks for.",
      lineas: "lines",
      menos: "fewer than in C",
      cuenta:
        "Lines of code are counted without blank lines or lines that are only a comment. All six programs were compiled (the C with m68k-amigaos-gcc -O2, the AmigaOS includes and the AmiSSL SDK; the Dash with ./dash) and tested in FS-UAE with AmigaOS 3.2: the window and file ones on an A1200, the HTTPS ones on a 68040 with AmiSSL 5.",
      fuentes: "The six programs, on GitHub",
      pestanas: { ventana: "A window with a button", lineas: "A file as lines", https: "A page over HTTPS" },
      notas: {
        ventana:
          "Both open a window on the Workbench with a GadTools button and print \"Pulsado\" (pressed) each time it is clicked. In C you have to lock the screen, get its visual info, work out where the inside of the window starts from the border and the font, handle the refresh message and give everything back at the end, in order. In Dash, gt_init, gt_button and gt_attach do all that, and when the program ends the window and its gadgets are freed on their own.",
        lineas:
          "Both read S:Startup-Sequence, keep its lines and print them from the last one to the first. The C reads the whole file, cuts it in place and keeps the lines in a table that grows with realloc, so it has no line length limit, just like the Dash one. With a fixed buffer and fgets it would be shorter, but a line longer than the buffer would come out split in two. In Dash, the text and the list are freed on their own.",
        https:
          "Both fetch the front page of this site, check that the certificate is valid and belongs to this server, and print the status and the size of the page. The C uses bsdsocket.library and AmiSSL directly: it opens the libraries, looks up the name, connects, sets up TLS, reads the response into a growing buffer and splits off the headers. It also has to ask for more stack, because OpenSSL doesn't fit in what the Shell usually gives; Dash sets it by itself. The Dash one uses lib/red/http.dash, which comes with Dash, and does more: it follows redirects, understands chunked and compressed responses, and doesn't wait forever if the server doesn't answer. In C you can also use someone else's library, but you have to find it, build it and link it.",
      },
      listaTitulo: "What you no longer have to do yourself",
      lista: [
        ["Memory", "In C, every malloc needs its free and every OpenLibrary its CloseLibrary, in the right order and on every error path. In Dash, strings, lists and structs have a reference count and are freed on their own when nothing uses them, with no garbage collector and no pauses. Their blocks come from an exec memory pool, which is given back whole when the program ends. To find bugs, ./dash --memcheck reports what is freed twice, what is used after being freed and what is left unfreed at exit."],
        ["Strings and lists", "In C, a string is a char * with a size you choose beforehand, and a list is a fixed-size array or a table you grow by hand with realloc. In Dash, a string grows as much as needed, joins with + and takes any value with #{...}. Lists grow with push, slice with [a:b], sort with sort and have a type ([String], [Nodo]), and there are {String: T} dictionaries. An index outside the list doesn't write over someone else's memory, as it does in C."],
        ["The system, already done", `${BUILTINS} Amiga functions, each one explained: Intuition windows, GadTools, MUI and ReAction, graphics, Blitter, Copper and sprites, sound and ProTracker modules, IFF, PNG and JPEG images, TCP and UDP networking, TLS with AmiSSL, ARexx, language catalogs and much more. You don't look up which include each structure lives in or write casts, and Dash opens the libraries it needs and closes them at the end.`],
        ["Errors with file and line", "AmigaOS 3 has no memory protection. In C, reading a field through a NULL pointer gives garbage, writing it overwrites the processor's vectors, which live at address 0, and a division by zero ends in a Guru. A Dash program, instead, stops with a message like Error: campo de nil (en juego.dash:42), closes its windows and screens, frees its memory and leaves the Amiga running. With a processor exception (odd address, illegal instruction, division by zero...) it says which one and where; with --memcheck, also the Dash line. It works on any Amiga, including a 68000 with no MMU, and costs little: Tachyon's executable, with 30,000 lines, grows by 0.1%. What it can't prevent is your own C (@native) writing through a wild pointer."],
        ["One command, one executable", "./dash program.dash -o program gives you the Amiga executable, on the PC or on the Amiga itself, from a 68000 with AmigaOS 2.0. No SDK to set up, no link libraries to pick and no Makefile to write. With ./dash --gcc, the same program goes through C and the Amiga GCC compiles it. The same code also compiles for DashOS (AArch64). PowerPC, for MorphOS and AmigaOS 4, is the next step; meanwhile, the 68k executables already run on MorphOS through its emulation."],
        ["The tools", "The VS Code extension marks errors as you type, compiles, runs the program in the emulator and debugs with F5, and its visual MUI editor places the window's objects and writes the code. On the Amiga, Forja, Dash's IDE, compiles and debugs, has its own MUI window designer and comes with sprite and map editors. And Dash is proven in large programs: Tachyon, a web browser of over 90,000 lines; Trasfondo, the desktop drawn on the Workbench backdrop; and Hangar, about 12,000 lines, which finds, installs and updates Amiga programs."],
      ],
    },
    curiosos: {
      titulo: "For the curious",
      texto: "What Dash looks like inside, how fast it runs against C, Blitz and AMOS, and all the documentation. Each part opens on its own.",
      enlace: "Link to this part",
      bloques: {
        "frente-a-c": ["Dash vs C", "The same task in C and in Dash, line by line. Dash needs {min}% to {max}% fewer lines."],
        tuberia: ["From Dash to 68k", "Three examples with their Dash code, the C it generates and how they look on the Amiga."],
        todo: [`The ${BUILTINS} functions`, "Windows, graphics, sound, networking and the rest of the system, counted by area."],
        tecnica: ["Under the hood", "The types, the numbers, memory and how it is tested."],
        comparativa: ["Against Blitz and AMOS", "Six speed tests on an emulated A1200 and A500, with each language's code."],
        historia: ["Faster and faster", "What has improved since the first measurement, and each version with what it brought."],
        requisitos: ["What you need, in detail", "For the programs, for compiling on the Amiga and for compiling on the PC."],
      },
    },
    tuberia: {
      titulo: "From your lines to a 68k executable",
      texto: "Here are three examples. For each one you can see the Dash code, the C that the C path (dash --gcc) synthesizes and how it looks on the Amiga. Without --gcc, the compiler skips the C and generates the 68000 code directly.",
      pasos: ["Dash", "C", "m68k-amigaos-gcc", "Amiga"],
      dash: "What you write",
      c: "The C that Dash generates",
      amiga: "On the Amiga",
      bytes: "executable",
      pestanas: { hola: "A window", mui_hola: "MUI", gravedad: "Fixed point" },
      notas: {
        hola: "A window with its event loop, in fifteen lines. The whole executable, runtime included, takes:",
        mui_hola: "An MUI window with two buttons and their keyboard shortcuts, without working out any coordinates. It works with MUI 3.8 and 5.",
        gravedad: "Balls that fall and bounce using fixed-point numbers. You write 0.85 and Dash turns it into integer maths. On a 68000, multiplying in Fixed is 2.6 times faster than in Float.",
      },
    },
    todo: {
      titulo: `${BUILTINS} functions to get the most out of the Amiga`,
      texto: "Windows, graphics, sound, networking and the rest of the system, without writing C or looking up which library each thing is in:",
      lista: [
        ["Interface", "Intuition, GadTools, ReAction and MUI 3.8 or 5, with a double-buffered drawing area. Use whichever you prefer."],
        ["Graphics", "Copper, Blitter and BOBs, hardware (also attached) and software sprites, tile maps with layers and objects, double buffering, graphics cards (CyberGraphX and Picasso96) and IFF, PNG, JPEG or GIF images."],
        ["Network", "TCP, UDP and HTTPS with AmiSSL 5.1, which reuses the TLS session between connections."],
        ["The language", "Type inference, structs with methods, lambdas, typed lists and dictionaries, Float and Fixed 16.16, and modules. Memory is freed automatically with reference counting, so there's no garbage collector stopping your program in the middle of an animation."],
        ["In your language", "Programs can show up in their user's language. Texts are marked with tr and translations go in locale.library catalogs, like the system's own programs."],
        ["When you need it", "If you need to go lower level, you can put C inside your code (@native, @c) or link any library (@link)."],
        ["No Gurus", "A struct field that is nil, a division by zero or an illegal instruction no longer brings the Amiga down. The program says what happened and where, closes its windows, frees its memory and the system keeps running. This works on any Amiga, including a 68000 with no MMU."],
      ],
    },
    tecnica: {
      titulo: "Under the hood",
      texto: "Dash is not an interpreter. Since 2.0, its compiler generates the 68k code itself; with --gcc, it translates to C for GCC to compile, as in 1.x. This is how it works inside:",
      lista: [
        ["The pipeline", "The compiler, written in C, reads your .dash, checks it (types, names, structs), generates the 68000 code and links it with its runtime into a normal AmigaOS executable, on the PC or on the Amiga itself. With --gcc, it runs it through a parser built with Lark, writes it out as C and m68k-amigaos-gcc compiles it with -O2."],
        ["The types", "32-bit Int, Float, Fixed 16.16, String and Bool; typed lists [T] and dictionaries {String: T}; structs with methods and weak fields, enums, constants and functions as values. Types are inferred, so you hardly ever need to write them."],
        ["The numbers", "Float is calculated in software, with addition and multiplication in 68000 assembly, or with the 68881/68882 FPU if you compile with --fpu. Fixed 16.16 does decimals with integer maths; on a 68000, multiplying this way is 2.6 times faster than with Float."],
        ["Memory", "Strings, lists and structs have a reference count and are freed automatically, and so are the temporaries of each loop iteration. There's no garbage collector and no pauses. To find bugs, --memcheck reports double frees and anything left unfreed at exit, and --profile counts the calls and time of each function."],
        ["What comes out", "An executable for Kickstart 3.0 or later (it uses exec V39 memory pools) that runs on a 68000. A window with its event loop takes 5 KB. With --small it is 7% smaller, and with --debug it comes out ready for the debugger, with the line numbers of your .dash."],
        ["Tested on the Amiga", "Over 400 test programs are compiled and run in FS-UAE, on an A1200, an A500 and an A1200 with AmigaOS 3.2, plus MUI, AmiSSL or a graphics card when they need them. The direct compiler is written in C (about 13,000 lines). The path through C is Python (about 42,000 lines), and VS Code uses that same code to understand the language."],
      ],
    },
    comparativa: {
      titulo: "Against Blitz and AMOS",
      texto:
        "The same programs written in Dash, AmiBlitz3, AMOS Professional and C (SAS/C and GCC), built with the compilers that come with Coffin OS and measured on an emulated A1200 at real speed. Dash shows up twice: compiled straight to hunk and through C with GCC. Through C, it is as fast as C for arithmetic and calls, and the fastest of all with strings and lists; there AmiBlitz3 and AMOS take 10 to 40 times longer. The straight one is faster than the C one with strings and loops, ties at floating point and lines, and is a little slower with lists. C wins at floating point and drawing lines.",
      prueba: "Test",
      menos: "Lower is better. The best of each row is in orange.",
      division: "Division by zero",
      enlace: "The full comparison: also on an A500, executable sizes, stability and how it was measured",
      velocidad: "Speed: milliseconds each program takes from start to finish. Lower is better. Each bar is compared with the slowest one in its test.",
      verCodigo: "Show the code",
      codigoC: "C (SAS/C and GCC)",
      porqueTitulo: "Why the numbers look like this",
      porque: [
        ["Dash straight", "The straight compiler generates the code itself. It does list access inline, moves calculations that don't change out of the loop and joins string and number in a single call written for it. With lists it is still a little slower than Dash through C, because GCC checks only once, outside the loop, that the list exists. It starts faster and also compiles on the Amiga itself."],
        ["Dash through C and GCC", "Dash doesn't compile better than GCC. Through C, it writes C that the same GCC compiles, so where both do the same work they tie (loop and calls). It wins where it uses its own runtime instead of the C library. To turn a number into text it gets two digits per division, instead of using libnix's sprintf, which has to parse the format as it goes. For the remainder (%) it uses the 68000's 16-bit division when the numbers fit, instead of libgcc's 32-bit routine. And it prints with dos.library's Printf, without C's printf buffers, which is why it uses less memory. A C programmer could do the same by hand. The test measures what you get writing each language the normal way."],
        ["SAS/C", "It's a 1995 compiler that optimizes less than GCC 6. GCC puts the function inside the loop while SAS/C really calls it, so calls take more than twice as long as with GCC (522 ms against 224 ms) and the loop 20% longer. It wins at floating point because with MATH=FFP it uses Motorola's fast format from the ROM (mathffp.library), which is less precise than the others' IEEE. Its sprintf is faster than libnix's and its executables are small."],
        ["AmiBlitz3", "It makes the smallest executables (476 bytes for an empty one), because it only links the routines you use, and it starts the fastest. With integers it takes 6 to 13 times longer than C built with GCC. It was built with -r, which its help says optimizes for size, and every other option at its default, without tuning it or checking the code it generates. Without its debugger it checks nothing: dividing by zero gives 2147483647 and an index out of range writes over other memory."],
        ["AMOS Pro", "Its compiler copies its library routines and system data into every executable (it tells you while compiling). That's why an empty program takes 54 KB, needs almost a second to start while it sets up its own screen system, and uses about 165 KB. Procedures are the slowest part: they take 34 to 41 times longer than in C. In return, it checks errors like its interpreter does: if you divide by zero or use an index out of range, it stops with an error message."],
      ],
    },
    historia: {
      titulo: "Faster and faster",
      texto: "Dash is measured on an emulated A500 and A1200 whenever something important changes, and every measurement is kept. This is how much it has improved on an A500 since the first one, on 14 October 2026:",
      antes: "before",
      ahora: "now",
      unidad: "microseconds per iteration",
      veces: "times faster",
      hitosTitulo: "What was done",
      hitos: [
        ["27 Dec", "Dash 3.2.2: giving an integer to a parameter with decimals could produce a nonsense number, on every system. It is worth compiling your programs again. The Amiga package comes with Forja 0.9.2."],
        ["23 Dec", "Dash 3.2.1: security fixes for programs that open fonts, images or answers that come from the internet. It is worth compiling them again."],
        ["21 Dec", "Dash 3.2.0: an accepted certificate only for its server (tls_trust_host), the memory of programs comes from fast RAM so the Amiga is not left without chip, network security fixes and the error for private types of another module, reported by Aurora Rogers."],
        ["10 Dec", "Dash 3.1.0: Print writes without a line break with newline = false, and the manual goes in DASH:Docs on the Amiga, requested by Ferrán García; GadTools buttons reach On Gadget and on Linux Ctrl-C closes programs with windows."],
        ["10 Dec", "Dash 3.0.1: Windows fixes (no black console behind windowed programs, icons and catalogs from a shortcut, a bigger stack) and Print with console_write in order, reported by Ferrán García."],
        ["8 Dec", "Dash 3.0.0: the same program compiles for Linux (x86-64 and ARM64), Windows and DashOS, with a package to install Dash on each system; tasks with their own memory, and channels. The idea came from SantiDarkG."],
        ["25 Nov", "Dash 2.21.0: accepting, after warning the user, a TLS certificate that cannot be verified, as browsers do (tls_last_cert, tls_trust). dashgit uses it with https servers."],
        ["24 Nov", "Dash 2.20.0: file systems written in Dash (./dash --handler), batched MiniGL, lib/motor3d.dash, Titan Force's 3D engine, iconifying MUI applications (requested by PerspexSphinx for Tachyon) and the workaround for the Emu68 JIT bug that hung Tachyon on a PiStorm (reported by David Martínez and BordanBordan). With VS Code extension 0.6.0."],
        ["21 Nov", "Dash 2.19.0: net_bg_peer, the address a connection really reached, so Tachyon can guard against DNS rebinding (requested by Rodrigo Sáez's security review), and flake.nix to set Dash up with Nix (by nihirash)."],
        ["21 Nov", "Dash 2.18.2: tooltype() looks first at the project icon the program was opened with, as Workbench does (reported by Ferrán García)."],
        ["18 Nov", "Dash 2.18.1: with DOpus as the desktop, what desktop_canvas draws (Trasfondo's panel) no longer stays on screen when it goes away (reported by Ferrán García)."],
        ["18 Nov", "Dash 2.18.0: wm_screen_front, to know whether the Workbench screen is in front (Trasfondo's dock no longer pops up with DOpus in front, reported by Ernesto Laura de la Fuente), and fixes from what came up with Fragua and Tachyon: structs without fields, conversions with --fpu, x.close(), const W, step and methods with _."],
        ["17 Nov", "Dash 2.17.1: the fixes that came up while recording the Forja 0.8 video (Esc, Ctrl+/ with the Spanish keymap, text fields on MUI 3.8, sprites after Ctrl-C), with Forja 0.8.1."],
        ["17 Nov", "Dash 2.17.0: the inline assembler, complete for demos (asm functions, chip memory, FPU, interrupts), functions for demos (seek in a MOD, read the raster, change the copper live) and the dash command using less than half the memory: Forja now compiles on an A1200 with 8 MB. It brings Forja 0.8, with extension panels and demo tools, and Inferencia 0.2, Forja's copilot."],
        ["17 Nov", "Dash 2.16.0: inline 68k assembler in Devpac and ASM-One syntax, 3D with MiniGL, Dash's help inside the Amiga (also for MultiView), and the dash command compiles in half the time. It brings Forja 0.7.0, with extensions: git, Inferencia as a copilot, sprites, maps and demo tools."],
        ["16 Nov", "Dash 2.15.0: Dash programs open windows on DashOS, with menus, files and DashOS's file selector. On the Amiga, a disk's free space (path_free_kb), picking a drawer (dialog_drawer) and exclusive options in MUI menus. And ./dash now works on AmigaOS 3.9 with its ROM Update, as JaviTecH reported."],
        ["12 Nov", "Dash 2.14.0: hide other programs' windows on AmigaOS 3.2 (wm_hide and wm_show), for Trasfondo's virtual spaces. And a program that ends no longer waits for the images it is still decoding."],
        ["12 Nov", "Dash 2.13.0: modal windows in MUI. With mui_window_modal, while one window is open the program's other windows wait (asked for by David Martínez)."],
        ["12 Nov", "Dash 2.12.0: what Trasfondo's modern windows and file manager need: watching clicks without taking them from anyone, any window's title bar, file permissions, comments and dates, and copying in steps with progress. And Forja 0.6.2 shows the debugger's variables as a tree (asked for by David Martínez)."],
        ["12 Nov", "Dash 2.11.0: Ctrl-C for a program stuck in a loop. An endless loop no longer means rebooting the Amiga: Break in the Shell or Stop in Forja 0.6.1 ends it, and it costs almost nothing (reported by David Martínez). Also, pasting with Amiga+V in MUI 3.8 fields (reported by Alex Agauser and Ferrán García) and backdrop windows, so Trasfondo's bar stays behind everything (reported by Ferrán García)."],
        ["10 Nov", "Dash 2.10.0: regular expression groups. regex_group(1) gives what the first ( ) caught, and regex_groups() all of them in a list (asked for by David Martínez)."],
        ["10 Nov", "Dash 2.9.1: Forja 0.6.0 updates Dash from the Amiga itself, without lha: it asks GitHub, checks everything before changing anything and leaves your files alone. And it has a new button bar with coloured icons."],
        ["10 Nov", "Dash 2.9.0: if a in (1..10), with step too, in lists, strings and dictionaries, not in, and 1 <= a <= 10 as in Python (asked for by David Martínez). And lib/requisitos.dash checks on the Amiga what a program needs, from the Requires: line of its .readme, the Aminet one."],
        ["9 Nov", "Dash 2.8.0: screen_save_png saves the screen as a PNG, a graphics card's too. With it, Trasfondo 2.8.7 takes screenshots (asked for by JaviTecH)."],
        ["9 Nov", "Dash 2.7.0: in Forja 0.5.2, Help or F1 show the help for what is under the cursor (idea by Javier R. Santurde \"Tolkien\"), and F5 and F10 work with the pointer anywhere (reported by David Martínez). And bitmap_create prepares drawings without flicker (reported by JaviTecH)."],
        ["8 Nov", "Dash 2.6.4: documentation for all 961 functions, each one explained, with a tested example per group. Testing them fixed eight bugs, the joystick and gfx_flood's fill among them."],
        ["8 Nov", "Dash 2.6.3: the Amiga package brings Forja 0.5.1, where the code no longer jumps or repaints as a whole while debugging (reported by David Martínez)."],
        ["8 Nov", "Dash 2.6.2: interpolations with more than 16 numbers now come out right in ./dash, and Forja 0.5 picks where the executables go (an idea of Ferrán García)."],
        ["7 Nov", "Dash 2.6.1: two programs with a desktop canvas at once (Trasfondo and another) no longer hang the display, and sprites on a plain PAL screen no longer warn about RTG."],
        ["7 Nov", "Dash 2.6.0: dropping Workbench icons on MUI windows (Tachyon opens a saved page that way), DashOS's own builtins and return in Main both ways."],
        ["7 Nov", "Dash 2.5.0: compiler fixes found by Forja, the memory leak in Trasfondo's backdrop and pictures at another size with smooth edges; the Amiga package brings Forja 0.4, with completion and go to definition, and dashgit 0.2 alpha."],
        ["6 Nov", "Dash 2.4.0: an ARexx port of its own, desktop notifications, icons at another size and pasting with Amiga + V in GadTools and ReAction fields."],
        ["4 Nov", "Dash 2.3.1: the Amiga package brings dashgit (in alpha, with much still to test) and Forja 0.3 with its Git menu; and the network now closes at exit with the direct compiler."],
        ["4 Nov", "Dash 2.3.0: compiles for DashOS (AArch64), SHA-1 and the rest for dashgit, .info icons and other programs' windows for Trasfondo's dock, and an installer that updates the earlier installation without stopping the boot."],
        ["3 Nov", "Dash 2.2.0: tile maps with layers and objects, attached sprites, screen double buffering and key_down, what Forja's editors and Fragua, the games library, need."],
        ["3 Nov", "Dash 2.1.0: the same linked C works on both paths, straight and through C with GCC, the step to take programs to PowerPC."],
        ["3 Nov", "Dash 2.0.2: the straight compiler joins strings in half the time and is now faster than the C path with strings and loops."],
        ["2 Nov", "Dash 2.0.1: one command, dash, straight to hunk or through C with --gcc. Several programs measuring the CPU at once see every task."],
        ["31 Oct", "Dash 2.0: its own compiler generates the 68000 code without GCC, on the PC or on the Amiga itself. A \"hello\" compiles in under a second on an A1200."],
        ["30 Oct", "Small blocks go back to the system: after freeing 3,000 structs with text, the program returns 149 KB it used to keep."],
        ["28 Oct", "Dash 1.0.1: every string keeps its length. String + number is 17% faster, looking up a dictionary with a literal key 34-41% faster, and every program uses 8 KB less memory."],
        ["25 Oct", "16-byte object header: 1,000 small structs take 24 KB instead of 33 KB."],
        ["25 Oct", "--cpu 68020 to 68060: compiling for a 68040 instead of a 68000, Fixed divides 34 times faster and strings are 13% quicker."],
        ["15 Oct", "Fixed 16.16: decimals with integer maths, 2.6 times faster than Float on a 68000."],
        ["15 Oct", "Full reference counting. Lists own what they hold, and new objects are no longer cleared because their constructor fills every field."],
        ["15 Oct", "A block cache in 8-byte classes for structs and lists, static functions and a 16 KB stack of its own."],
        ["14 Oct", "Dash's own Float, with addition and multiplication in 68000 assembly. Multiplying is now 1.5 times faster than with the first version, written in C."],
        ["14 Oct", "Each iteration's temporaries are freed at once; *, / and % use the 68000's division when the numbers fit; strings come from a block cache and numbers are written two digits at a time."],
      ],
    },
    documentacion: {
      titulo: "The documentation",
      texto: "It's all on GitHub, in English and Spanish:",
      lista: [
        ["DOCUMENTACION_LENGUAJE", "Language guide", "from zero to your first complete program"],
        ["MANUAL_REFERENCIA", "Reference manual", "every part of the language and of the Amiga API, with examples"],
        ["QUICK_REFERENCE", "Quick reference", "the whole syntax on one cheat sheet"],
        ["BUILTINS", `The ${BUILTINS} functions`, "each one explained, with a tested example per group"],
        ["INSTALACION", "Installation", "Dash on the Amiga or on the PC (straight or through C with gcc) and the emulator, step by step"],
        ["MUI_EDITOR", "The visual MUI editor", "the .dashui format and the VS Code extension"],
        ["COMPARATIVA", "Comparison", "Dash against Blitz, AMOS and C, with numbers"],
      ],
    },
    lightstorm: {
      titulo: "LightStorm 3D, by SantiDarkG",
      texto: "Santi (SantiDarkG) started by giving Amiga LightWave UV coordinates, textures and today's formats, and he has ended up writing a brand-new 3D program: LightStorm 3D, with an animation module, an NLA editor and a UV editor. Its interface is built with Dash. He also moved his CloudSync to Dash: on a 14 MHz A1200 the window opens in 0.7 s instead of the 50.1 s it took with Hollywood.",
      rust: "Now he uses Dash to bring programs written in Rust to the 68k: he compiles the original program's engine for the 68k, wraps it in C and builds the Amiga program on top with Dash. The first test is WordCraft, a word processor.",
      verVideo: "Play",
      tituloVideo: "SantiDarkG: from LightWave to LightStorm 3D, with Dash (5 min)",
    },
    editor: {
      titulo: "Write in VS Code, run on the Amiga",
      texto: "The \"Dash for Amiga\" extension highlights your code, flags errors as you type, completes, jumps to definitions and formats. It compiles your program and runs it on FS-UAE or Amiberry, debugs with F5 (on a real Amiga too, over the network) and includes a visual MUI window designer: you place the objects and the extension writes the code.",
      instalar: `Install it from the .vsix file on its GitHub page (version ${extension.version}).`,
      boton: "Download the extension",
      verVideo: "Play",
      tituloVideo: "Dash for Amiga in VS Code: extension tutorial (6 min, Spanish)",
      editorMui: "The visual MUI window designer",
    },
    requisitos: {
      titulo: "What you need",
      amiga: ["For the programs", "AmigaOS 3.0 or later; a 68000 is enough. For MUI and HTTPS, a 68020. They also run on MorphOS, through its 68k emulation."],
      instalarAmiga: ["To compile on the Amiga", "A 68000 and AmigaOS 2.0 or later. Download dash-3.2.2-amiga.lha from the GitHub releases, unpack it and double-click Instalar: it puts the Dash drawer wherever you choose and adds the DASH: assign and the Path to S:User-Startup (if you already have Dash, it updates it where it is). From 2.9.1 on, Forja brings new versions from its Project menu. Then, in a Shell: dash DASH:examples/hola.dash -o RAM:hola. It also brings Forja, Dash's IDE, and Inferencia, the AI that programs on the Amiga (both use MUI: Forja 3.8 or 5, Inferencia 5)."],
      pc: ["To compile on the PC", "Linux (x86-64 or ARM64) or Windows: download its package from the GitHub releases (dash-3.2.2-linux-x64.tar.gz, dash-3.2.2-linux-arm64.tar.gz or dash-3.2.2-windows-x64.zip) and run instalar.sh or instalar.cmd; on Linux, with the system's clang and lld. You compile on the PC and copy a ready-to-run executable to the Amiga, or you compile on the Amiga itself. For --gcc (and programs with C inside), also Lark and the m68k-amigaos-gcc cross compiler."],
      guia: "Getting started guide",
    },
    pie: [
      { texto: "Dash on GitHub", url: REPO },
      { texto: "Tutorial on YouTube", url: `https://youtu.be/${VIDEO}` },
    ],
  },
} satisfies Record<Idioma, unknown>;
