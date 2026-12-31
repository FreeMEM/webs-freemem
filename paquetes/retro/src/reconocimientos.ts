/**
 * Quién pidió, propuso o contó cada cosa que ya está publicada. Sale en la sección "Gracias" de cada web.
 *
 * Regla del usuario (08/11/2026): cada arreglo o novedad que venga de una persona lleva su nombre en el commit, en
 * las notas de la versión y aquí. Solo lo que ya está en una release publicada; con el nombre con el que se
 * presenta en el grupo, nunca datos de contacto. Al publicar una versión con nombres, se añade aquí.
 */
export type Aporte = { readonly version: string; readonly es: string; readonly en: string };
export type Reconocido = { readonly persona: string; readonly aportes: readonly Aporte[] };
export type ProgramaReconocido = "dash" | "forja" | "trasfondo" | "tachyon" | "inferencia";

export const RECONOCIMIENTOS: Readonly<Record<ProgramaReconocido, readonly Reconocido[]>> = {
  trasfondo: [
    {
      persona: "Marcus (marjue12255)",
      aportes: [
        { version: "2.11.8", es: "Arreglo: con la barra en marcha y discos PFS3, lo guardado en el disco podía perderse al reiniciar.", en: "Fix: with the bar running and PFS3 disks, files saved to disk could be lost on reboot." },
      ],
    },
    {
      persona: "Rodrigo Sáez",
      aportes: [
        { version: "2.9.9", es: "Actualizar solo instala versiones firmadas, por su aviso de seguridad privado.", en: "Update only installs signed versions, from his private security report." },
      ],
    },
    {
      persona: "pcotter72",
      aportes: [
        { version: "2.9.8", es: "Arreglo: con DOpus de escritorio, el panel se quedaba pintado al ocultarlo. Lo contó en GitHub con la causa y dos programas de prueba.", en: "Fix: with DOpus as the desktop, the panel stayed on screen when hidden. Reported on GitHub with the cause and two test programs." },
      ],
    },
    {
      persona: "Ferrán García",
      aportes: [
        { version: "2.11.11", es: "Arreglo: la lista de tareas y el total de CPU no contaban Tachyon ni otros programas recientes hechos con Dash.", en: "Fix: the task list and the CPU total did not count Tachyon and other recent programs made with Dash." },
        { version: "2.11.10", es: "Arreglo: el botón Actualizar podía decir que estabas al día sin ser verdad.", en: "Fix: the Update button could say you were up to date when it was not true." },
        { version: "2.11.9", es: "Arreglo: el monitor se pintaba en el panel de capas de fxPaint.", en: "Fix: the monitor was drawn on fxPaint's layers panel." },
        { version: "2.11.9", es: "Arreglo: tras cambiar de espacio, las ventanas quedaban desordenadas y los menús salían detrás.", en: "Fix: after switching desktop, windows were out of order and menus came up behind them." },
        { version: "2.11.9", es: "Arreglo: Alt+Tab por escritorio remoto solo cambiaba entre dos ventanas.", en: "Fix: over remote desktop, Alt+Tab only switched between two windows." },
        { version: "2.11.5", es: "Arreglo: en un PiStorm con Emu68, TrasfondoPrefs se colgaba al 100 % de CPU o tardaba mucho en abrir la página Ventanas.", en: "Fix: on a PiStorm with Emu68, TrasfondoPrefs hung at 100 % CPU or took a long time to open the Windows page." },
        { version: "2.11.4", es: "Arreglo: tras actualizar, TrasfondoPrefs seguía diciendo \"vuelve a arrancar\" con Trasfondo ya en marcha.", en: "Fix: after updating, TrasfondoPrefs kept saying \"starting again\" with Trasfondo already running." },
        { version: "2.11.3", es: "Arreglo: al cerrar o iconificar una ventana con DOpus de escritorio, los espacios se liaban y saltaban solos de uno a otro.", en: "Fix: closing or iconifying a window with DOpus as the desktop mixed up the spaces, which jumped from one to another by themselves." },
        { version: "2.11.1", es: "Arreglo: pulsar el cajón Prefs del dock con su ventana abierta abría otra en vez de traerla delante.", en: "Fix: clicking the Prefs drawer in the dock with its window open opened another one instead of bringing it to the front." },
        { version: "2.10.1", es: "Si falla la conexión segura al actualizar o al mirar el tiempo, dice el motivo real y no siempre que el certificado no vale.", en: "When the secure connection fails while updating or fetching the weather, it says the real reason instead of always blaming the certificate." },
        { version: "2.10.0", es: "Pilas en el dock: un cajón fijado que al pulsarlo despliega sus programas, como los subdocks de AmiDock.", en: "Stacks in the dock: a pinned drawer that unfolds its programs when clicked, like AmiDock's subdocks." },
        { version: "2.10.0", es: "Arreglo: un cajón del dock (Prefs) no se abría con el WBRun de Aminet; tampoco en los ajustes rápidos.", en: "Fix: a dock drawer (Prefs) did not open with Aminet's WBRun; nor in the quick settings." },
        { version: "2.10.0", es: "Arreglo: pulsar el icono del fondo en el dock lo apagaba. Y el fondo apunta cuándo arranca y por qué se para.", en: "Fix: clicking the backdrop's icon in the dock stopped it. And the backdrop logs when it starts and why it stops." },
        { version: "2.10.0", es: "Pulsar los puntos de los espacios en la barra cambia de espacio.", en: "Clicking the workspace dots in the bar switches workspace." },
        { version: "2.9.11", es: "Valen los tooltypes del icono de proyecto con el que arranca una pieza, como un icono en WBStartup.", en: "The tooltypes of the project icon a piece starts from, like an icon in WBStartup, now count." },
        { version: "2.9.10", es: "El icono de Archivos ya no se crea en WBStartup, y TrasfondoPrefs ofrece pasar Trasfondo a su propio cajón.", en: "The Files icon is no longer created in WBStartup, and TrasfondoPrefs offers to move Trasfondo to its own drawer." },
        { version: "2.9.8", es: "Arreglo: con DOpus de escritorio, el panel se quedaba pintado al ocultarlo.", en: "Fix: with DOpus as the desktop, the panel stayed on screen when hidden." },
        { version: "2.9.6", es: "Arreglo: con una WiFi lenta, Exchange tardaba segundos en ocultar o mostrar el monitor.", en: "Fix: with a slow WiFi, Exchange took seconds to hide or show the monitor." },
        { version: "2.9.5", es: "El panel rápido abre el explorador y lleva los botones que elijas.", en: "The quick panel opens the file manager and carries the buttons you choose." },
        { version: "2.9.2", es: "Arreglo: TrasfondoVentanas no encajaba ni hacía caso al doble clic con MCP o PowerWindows.", en: "Fix: TrasfondoVentanas did not snap or answer double clicks with MCP or PowerWindows." },
        { version: "2.9.1", es: "Los botones con su tecla de TrasfondoArchivos, para usar el ratón o el teclado.", en: "TrasfondoArchivos's buttons with their key, to use the mouse or the keyboard." },
        { version: "2.9.1", es: "Arreglo: tras actualizar, la barra seguía con el programa viejo hasta reiniciar.", en: "Fix: after updating, the bar kept the old program until rebooting." },
        { version: "2.9", es: "La barra completa, siempre detrás de las demás ventanas, y la opción Profundidad.", en: "The full bar, always behind the other windows, and the Depth option." },
        { version: "2.9", es: "Elegir qué discos salen y en qué orden, aunque sean más de ocho.", en: "Choosing which disks show and in what order, even more than eight." },
        { version: "2.8.1", es: "La temperatura de la Pi en la línea de arriba del fondo, junto a la CPU.", en: "The Pi temperature on the top line of the backdrop, next to the CPU." },
        { version: "2.8.1", es: "Arreglo: \"Ver los segundos\" se montaba encima de otra casilla en TrasfondoPrefs.", en: "Fix: \"Show the seconds\" sat on top of another checkbox in TrasfondoPrefs." },
        { version: "2.8", es: "Editor del dock en TrasfondoPrefs.", en: "Dock editor in TrasfondoPrefs." },
        { version: "2.8", es: "Los segundos en la hora del fondo y de la barra.", en: "Seconds on the backdrop and bar clock." },
        { version: "2.8", es: "Elegir qué enseña la barra.", en: "Choosing what the bar shows." },
        { version: "2.8", es: "La barra y el dock en Exchange.", en: "The bar and the dock in Exchange." },
        { version: "2.7", es: "Arreglo: la raya que aparecía junto al botón de profundidad.", en: "Fix: the line that showed up next to the depth gadget." },
        { version: "2.6", es: "Arreglo: la barra cargaba la red sin la pila TCP/IP en marcha, y con MiamiDx estorbaba al conectar.", en: "Fix: the bar loaded the network without the TCP/IP stack running, which got in MiamiDx's way when connecting." },
        { version: "2.6", es: "La barra, pegada al botón de profundidad en todas las pantallas.", en: "The bar, flush against the depth gadget on every screen." },
        { version: "2.5", es: "El LEEME del paquete a 80 columnas.", en: "The package readme at 80 columns." },
        { version: "2.5", es: "TrasfondoPrefs se cierra y se abre sola tras actualizar, ya con las opciones nuevas.", en: "TrasfondoPrefs closes and reopens by itself after an update, with the new options." },
        { version: "2.5", es: "Arreglo: la barra nacía a la izquierda y se movía a su sitio.", en: "Fix: the bar was born on the left and then moved into place." },
        { version: "2.4", es: "La barra dentro de la barra de título de la pantalla.", en: "The bar inside the screen title bar." },
        { version: "2.2", es: "Pulsar la hora o la barra con su panel abierto lo cierra.", en: "Clicking the clock or the bar with its panel open closes it." },
        { version: "2.2", es: "El botón de reiniciar avisa de que hay que pulsarlo otra vez.", en: "The reboot button says it needs a second click." },
        { version: "2.2", es: "En TrasfondoPrefs, Arranque enciende y apaga cada pieza en el momento.", en: "In TrasfondoPrefs, Startup turns each piece on and off right away." },
        { version: "2.2", es: "Arreglo: la red de los ajustes rápidos ponía \"no Roadshow\" con MiamiDx.", en: "Fix: the quick settings' network said \"no Roadshow\" with MiamiDx." },
      ],
    },
    {
      persona: "Oskis R.P",
      aportes: [
        { version: "2.11.9", es: "Trasfondo se quita y vuelve solo cuando VisualPrefs o Plumage cierran el Workbench para aplicar sus cambios.", en: "Trasfondo quits and comes back by itself when VisualPrefs or Plumage close the Workbench to apply their changes." },
        { version: "2.11.5", es: "Arreglo: en un PiStorm con Emu68, TrasfondoPrefs se colgaba al 100 % de CPU o tardaba mucho en abrir la página Ventanas.", en: "Fix: on a PiStorm with Emu68, TrasfondoPrefs hung at 100 % CPU or took a long time to open the Windows page." },
        { version: "2.8", es: "Avisó de que el fondo perdía memoria poco a poco.", en: "Reported that the backdrop slowly lost memory." },
      ],
    },
    {
      persona: "David Martínez",
      aportes: [
        { version: "2.11.11", es: "Arreglo: la lista de tareas y el total de CPU no contaban Tachyon ni otros programas recientes hechos con Dash.", en: "Fix: the task list and the CPU total did not count Tachyon and other recent programs made with Dash." },
        { version: "2.9.5", es: "La botonera grande en dos filas del explorador, como Directory Opus 4.", en: "The file manager's big two-row button bar, like Directory Opus 4." },
        { version: "2.9.2", es: "Arreglo: TrasfondoVentanas no encajaba las ventanas, sobre todo contra el borde izquierdo.", en: "Fix: TrasfondoVentanas did not snap windows, above all against the left edge." },
        { version: "2.5", es: "Arreglo: lo que se abría desde el dock no tenía el path del Workbench.", en: "Fix: what opened from the dock lacked the Workbench path." },
      ],
    },
    {
      persona: "JaviTecH",
      aportes: [
        { version: "2.8.6", es: "Avisó de que el dock parpadeaba al pasar el ratón.", en: "Reported that the dock flickered when the mouse moved over it." },
        { version: "2.8.7", es: "Pidió las capturas de pantalla: con una tecla, desde los ajustes rápidos o por ARexx.", en: "Asked for screenshots: with a key, from the quick settings or through ARexx." },
        { version: "2.9.7", es: "Arreglo: Version enseñaba un $VER vacío en vez de la versión de Trasfondo.", en: "Fix: Version showed an empty $VER instead of Trasfondo's version." },
        { version: "2.9.8", es: "Arreglo: con AmiNetXDuo la red marcaba 0 B/s; lo encontró con la sonda.", en: "Fix: with AmiNetXDuo the network showed 0 B/s; he found it with the probe." },
      ],
    },
    {
      persona: "Ernesto Laura de la Fuente",
      aportes: [
        { version: "2.11.2", es: "Arreglo: instalado copiando el cajón (con Hangar), al arrancar el Workbench no encontraba la herramienta del icono de WBStartup.", en: "Fix: when installed by copying the drawer (with Hangar), at boot Workbench could not find the tool of the WBStartup icon." },
        { version: "2.10.0", es: "Pilas en el dock: un cajón fijado que al pulsarlo despliega sus programas, como los subdocks de AmiDock.", en: "Stacks in the dock: a pinned drawer that unfolds its programs when clicked, like AmiDock's subdocks." },
        { version: "2.9.7", es: "Arreglo: con DOpus en su pantalla, el dock salía y ponía el Workbench delante.", en: "Fix: with DOpus on its own screen, the dock came out and put the Workbench in front." },
      ],
    },
    {
      persona: "Santi",
      aportes: [
        { version: "2.11.1", es: "Arreglo: en AmigaOS 3.1, pulsar el cajón Prefs del dock no hacía nada.", en: "Fix: on AmigaOS 3.1, clicking the Prefs drawer in the dock did nothing." },
        { version: "2.10.0", es: "Pulsar los puntos de los espacios en la barra cambia de espacio.", en: "Clicking the workspace dots in the bar switches workspace." },
      ],
    },
    {
      persona: "Ingloriond",
      aportes: [
        { version: "2.9.7", es: "Arreglo: la barra y el panel daban temperaturas distintas; la barra la leía solo al arrancar.", en: "Fix: the bar and the panel showed different temperatures; the bar read it only at startup." },
      ],
    },
  ],
  forja: [
    {
      persona: "Jose",
      aportes: [
        { version: "0.9", es: "El diseñador visual de ventanas: se dibuja la ventana y doble clic en un objeto lleva a su código.", en: "The visual window designer: draw the window, and a double click on an object goes to its code." },
      ],
    },
    {
      persona: "SantiDarkG",
      aportes: [
        { version: "0.9", es: "Los modelos 3D del Taller 3D, el editor 3D de Titan Force.", en: "The 3D models of the 3D Workshop, the Titan Force 3D editor." },
      ],
    },
    {
      persona: "David Martínez",
      aportes: [
        { version: "0.6.2", es: "Las variables del depurador en árbol: listas y structs que se despliegan, con desplazamiento a lo ancho.", en: "The debugger's variables as a tree: lists and structs that unfold, with sideways scrolling." },
        { version: "0.6.1", es: "Parar acaba un programa que da vueltas, y al depurar el código ya no salta con un clic.", en: "Stop ends a program stuck in a loop, and while debugging the code no longer jumps on a click." },
        { version: "0.5.2", es: "Las teclas del editor, como F5 y F10, llegan con el puntero en cualquier sitio de la ventana.", en: "The editor keys, such as F5 and F10, arrive with the pointer anywhere in the window." },
        { version: "0.4", es: "Arreglo: al depurar, F5 y F10 dejaban de responder.", en: "Fix: F5 and F10 stopped working while debugging." },
        { version: "0.5.1", es: "Arreglo: al depurar, el código saltaba y se repintaba entero en cada paso.", en: "Fix: while debugging, the code jumped and repainted as a whole on every step." },
      ],
    },
    {
      persona: "Tolkien",
      aportes: [
        { version: "0.5.2", es: "Help o F1 para ver la ayuda del nombre que hay en el cursor.", en: "Help or F1 to see the help for the name under the cursor." },
        { version: "0.4", es: "Encontrar dash aunque no esté la asignación DASH:.", en: "Finding dash even without the DASH: assign." },
        { version: "0.4", es: "Pidió autocompletado en el editor.", en: "Asked for code completion in the editor." },
      ],
    },
    {
      persona: "Ferrán García",
      aportes: [
        { version: "0.5", es: "Elegir la carpeta donde se dejan los ejecutables, por ejemplo RAM:.", en: "Choosing the folder for the executables, RAM: for example." },
        { version: "0.2", es: "Preferencias más anchas, con botón Elegir... y DASH:dash por defecto.", en: "Wider preferences, with a Choose... button and DASH:dash by default." },
        { version: "0.2", es: "Elegir, copiar y guardar las líneas de la salida, con barras para moverse.", en: "Selecting, copying and saving output lines, with scroll bars." },
        { version: "0.2", es: "$VER: para C:Version.", en: "$VER: for C:Version." },
      ],
    },
  ],
  dash: [
    {
      persona: "Aurora Rogers",
      aportes: [
        { version: "3.2.0", es: "Arreglo: usar como tipo un struct o un enum privado de otro módulo da error, también sin choque de nombres.", en: "Fix: using a private struct or enum of another module as a type is an error, also without a name clash." },
      ],
    },
    {
      persona: "SantiDarkG",
      aportes: [
        { version: "3.0.0", es: "Dash 3.0: el mismo programa compila también para Linux, Windows y DashOS. Quería llevar su 3D del Amiga al PC.", en: "Dash 3.0: the same program also compiles for Linux, Windows and DashOS. He wanted to take his Amiga 3D to the PC." },
      ],
    },
    {
      persona: "Jose",
      aportes: [
        { version: "2.20.0", es: "Extensión de VS Code 0.6.0: doble clic en un objeto del editor de ventanas lleva al código de su evento.", en: "VS Code extension 0.6.0: a double click on an object in the window editor goes to its event's code." },
      ],
    },
    {
      persona: "PerspexSphinx",
      aportes: [
        { version: "2.20.0", es: "mui_app_iconify, mui_app_iconified y mui_app_icon: iconificar una aplicación MUI desde el programa, para Tachyon.", en: "mui_app_iconify, mui_app_iconified and mui_app_icon: iconify an MUI application from the program, for Tachyon." },
      ],
    },
    {
      persona: "BordanBordan",
      aportes: [
        { version: "2.20.0", es: "Rodeo del fallo del JIT de Emu68 1.1.0-beta.1 con las multiplicaciones de 32 bits: Tachyon se colgaba en una PiStorm.", en: "Workaround for the Emu68 1.1.0-beta.1 JIT bug with 32-bit multiplications: Tachyon hung on a PiStorm." },
      ],
    },
    {
      persona: "Rodrigo Sáez",
      aportes: [
        { version: "2.19.0", es: "net_bg_peer, la dirección real de una conexión, para que Tachyon se proteja del DNS rebinding.", en: "net_bg_peer, the real address of a connection, so Tachyon can guard against DNS rebinding." },
      ],
    },
    {
      persona: "nihirash",
      aportes: [
        { version: "2.19.0", es: "flake.nix para preparar Dash con Nix, también en sistemas como SteamOS.", en: "flake.nix to set Dash up with Nix, also on systems like SteamOS." },
      ],
    },
    {
      persona: "pcotter72",
      aportes: [
        { version: "2.18.1", es: "Arreglo: con DOpus de escritorio, lo pintado con desktop_canvas se quedaba en pantalla.", en: "Fix: with DOpus as the desktop, what desktop_canvas drew stayed on screen." },
      ],
    },
    {
      persona: "Ernesto Laura de la Fuente",
      aportes: [
        { version: "2.18.0", es: "wm_screen_front, para que el dock de Trasfondo no salga con otra pantalla delante, como la de DOpus.", en: "wm_screen_front, so Trasfondo's dock does not pop up with another screen in front, like DOpus's." },
      ],
    },
    {
      persona: "Ferrán García",
      aportes: [
        { version: "3.1.0", es: "Print x, newline = false: escribir sin salto de línea.", en: "Print x, newline = false: writing without a line break." },
        { version: "3.1.0", es: "Print con su apartado en el manual, el índice de Dash.guide sin entradas raras y los documentos de Dash en DASH:Docs del Amiga.", en: "Print with its own section in the manual, the Dash.guide index without odd entries, and Dash's documents in DASH:Docs on the Amiga." },
        { version: "3.0.1", es: "Arreglo: lo escrito con Print y con console_write sale en orden, sin mezclarse.", en: "Fix: what Print and console_write write comes out in order, not mixed up." },
        { version: "2.18.2", es: "Arreglo: tooltype() lee primero el icono de proyecto con el que se abrió el programa.", en: "Fix: tooltype() reads the project icon the program was opened with first." },
        { version: "2.18.1", es: "Arreglo: con DOpus de escritorio, lo pintado con desktop_canvas se quedaba en pantalla.", en: "Fix: with DOpus as the desktop, what desktop_canvas drew stayed on screen." },
        { version: "2.11.0", es: "Ventanas de fondo (window_next_backdrop, screen_show_title), para que la barra de Trasfondo quede detrás de todo.", en: "Backdrop windows (window_next_backdrop, screen_show_title), so Trasfondo's bar stays behind everything." },
        { version: "2.11.0", es: "Pegar, copiar y cortar en los campos de MUI 3.8, y mui_active_object y mui_string_pos para pegar donde está el cursor.", en: "Paste, copy and cut in MUI 3.8 fields, and mui_active_object and mui_string_pos to paste where the cursor is." },
        { version: "2.6.2", es: "Elegir dónde van los ejecutables, en Forja 0.5 y en la extensión de VS Code (dash.outputFolder).", en: "Choosing where the executables go, in Forja 0.5 and in the VS Code extension (dash.outputFolder)." },
        { version: "2.6.0", es: "Soltar iconos del Workbench sobre las ventanas MUI.", en: "Dropping Workbench icons on MUI windows." },
        { version: "2.4.0", es: "La referencia rápida en castellano.", en: "The quick reference in Spanish." },
        { version: "2.4.0", es: "El LEEME y el README del paquete a 80 columnas.", en: "The package LEEME and README at 80 columns." },
        { version: "2.4.0", es: "Arreglo: el texto de MUI salía oscuro en pantallas de 32 bits.", en: "Fix: MUI text came out dark on 32-bit screens." },
        { version: "2.3.0", es: "Arreglos del instalador, y forja e inferencia desde cualquier Shell.", en: "Installer fixes, and forja and inferencia from any Shell." },
        { version: "2.3.0", es: "Arreglo: \"version dash\" no decía la versión.", en: "Fix: \"version dash\" did not show the version." },
      ],
    },
    {
      persona: "David Martínez",
      aportes: [
        { version: "2.20.0", es: "Rodeo del fallo del JIT de Emu68 1.1.0-beta.1 con las multiplicaciones de 32 bits: Tachyon se colgaba en una PiStorm.", en: "Workaround for the Emu68 1.1.0-beta.1 JIT bug with 32-bit multiplications: Tachyon hung on a PiStorm." },
        { version: "2.13.0", es: "Ventanas modales en MUI: mientras una está abierta, las demás del programa esperan.", en: "Modal windows in MUI: while one is open, the program's other windows wait." },
        { version: "2.11.0", es: "Ctrl-C para un programa que da vueltas: un bucle sin fin ya no obliga a reiniciar el Amiga.", en: "Ctrl-C for a program stuck in a loop: an endless loop no longer means rebooting the Amiga." },
        { version: "2.10.0", es: "Los grupos de las expresiones regulares: regex_group y regex_groups.", en: "Regular expression groups: regex_group and regex_groups." },
        { version: "2.9.0", es: "x in (1..10), x in lista, not in y 1 <= a <= 10 como en Python.", en: "x in (1..10), x in list, not in and 1 <= a <= 10 as in Python." },
        { version: "2.7.0", es: "mui_canvas_take_keys: una zona de dibujo de MUI recibe las teclas sin el puntero encima (F5 y F10 en Forja 0.5.2).", en: "mui_canvas_take_keys: a MUI drawing area gets the keys without the pointer over it (F5 and F10 in Forja 0.5.2)." },
        { version: "2.6.3", es: "Arreglo en Forja 0.5.1: al depurar, el código saltaba y se repintaba entero en cada paso.", en: "Fix in Forja 0.5.1: while debugging, the code jumped and repainted as a whole on every step." },
      ],
    },
    {
      persona: "Alex Agauser",
      aportes: [
        { version: "2.11.0", es: "Avisó de que en MUI 3.8 no se podía pegar con Amiga+V en los campos de texto (la barra de direcciones de Tachyon).", en: "Reported that in MUI 3.8 Amiga+V did not paste in text fields (Tachyon's address bar)." },
      ],
    },
    {
      persona: "JaviTecH",
      aportes: [
        { version: "2.7.0", es: "bitmap_create con profundidad 0: un bitmap como la pantalla, para dibujar sin parpadeo (el dock de Trasfondo).", en: "bitmap_create with depth 0: a bitmap like the screen, to draw without flicker (Trasfondo's dock)." },
        { version: "2.8.0", es: "screen_save_png: la pantalla a un PNG, para las capturas de Trasfondo.", en: "screen_save_png: the screen to a PNG, for Trasfondo's screenshots." },
        { version: "2.15.0", es: "Avisó de que los programas de ./dash caían en AmigaOS 3.9 con su ROM Update (su PiStorm con CaffeineOS).", en: "Reported that ./dash programs crashed on AmigaOS 3.9 with its ROM Update (their PiStorm with CaffeineOS)." },
      ],
    },
    {
      persona: "Oskis R.P",
      aportes: [
        { version: "2.5.0", es: "Avisó de la fuga de memoria que tenía el fondo de Trasfondo.", en: "Reported the memory leak in Trasfondo's backdrop." },
      ],
    },
    {
      persona: "Tolkien",
      aportes: [
        { version: "2.7.0", es: "En Forja 0.5.2, Help o F1 para ver la ayuda del nombre que hay en el cursor.", en: "In Forja 0.5.2, Help or F1 to see the help for the name under the cursor." },
        { version: "2.3.0", es: "Probó los ejecutables de Dash en MorphOS.", en: "Tried Dash's executables on MorphOS." },
      ],
    },
  ],
  tachyon: [
    {
      persona: "Javier de las Rivas",
      aportes: [
        { version: "0.18.0-beta", es: "Contó que la rueda del ratón se quedaba corta. Ahora cada paso baja el doble.", en: "Reported that the mouse wheel fell short. Each notch now scrolls twice as far." },
        { version: "0.17.0-beta", es: "Contó que en AmigaOS 4 la rueda del ratón no movía las páginas, y que algunos signos salían como un recuadro. Arreglado lo uno y lo otro.", en: "Reported that on AmigaOS 4 the mouse wheel did not scroll pages, and that some characters came out as a box. Both are fixed." },
      ],
    },
    {
      persona: "DeltaSoft-Amiga",
      aportes: [
        { version: "0.17.0-beta", es: "Encontró un fallo del compilador de C del Amiga que daba código malo sin avisar. Tachyon ya se compila sin esa opción.", en: "Found a fault in the Amiga C compiler that gave wrong code without saying so. Tachyon is now built without that option." },
        { version: "0.16.0-beta", es: "La página ligera de YouTube para el Amiga: suya es la idea y la receta. La de un vídeo sale en segundos, cuando antes hacían falta minutos.", en: "The light YouTube page for the Amiga: the idea and the recipe are theirs. A video page is ready in seconds, where it used to take minutes." },
        { version: "0.15.0-beta", es: "Avisó de que muchos vídeos de YouTube no se veían. Arreglado: se reproducen los vídeos y los cortos.", en: "Reported that many YouTube videos did not play. Fixed: videos and Shorts play." },
        { version: "0.14.4-beta", es: "Contó siete fallos y mandó hecho el arreglo de uno. El peor podía colgar el Amiga entero al pulsar un enlace y luego una tecla de cursor.", en: "Reported seven bugs and sent one of the fixes ready-made. The worst could hang the whole Amiga when you clicked a link and then pressed a cursor key." },
        { version: "0.14.0-beta", es: "Mandó hecho el arreglo de las descargas que el servidor corta a medias: ya no salen estropeadas.", en: "Sent a ready-made fix for downloads that the server cuts off: they no longer come out damaged." },
      ],
    },
    {
      persona: "Miguel (C= Amiga Factory)",
      aportes: [
        { version: "0.18.0-beta", es: "Contó que el sonido de los vídeos se cortaba. Ahora se lee por delante de la imagen.", en: "Reported that video sound broke up. It is now read ahead of the picture." },
        { version: "0.16.0-beta", es: "Contó que la portada de YouTube se quedaba en blanco después de contestar al aviso de cookies. Arreglado.", en: "Reported that the YouTube front page went blank after answering the cookie notice. Fixed." },
        { version: "0.14.4-beta", es: "Contó que en un Amiga lento la comprobación de Google y YouTube se quedaban a medias, y que no se sabía si una página seguía trabajando. Ahora el estado lo dice, y los scripts largos llegan al final.", en: "Reported that on a slow Amiga Google's check and YouTube stopped halfway, and that you could not tell whether a page was still working. Now the status bar says so, and long scripts run to the end." },
        { version: "0.13.12-alfa", es: "Contó que Google bloqueaba sus búsquedas y no salía la casilla para seguir. Arreglado: la casilla y las fotos de la prueba se ven y se pueden pulsar, y Tachyon explica el bloqueo y ofrece otros buscadores.", en: "Reported that Google blocked searches and the checkbox to go on did not show up. Fixed: the checkbox and the test's pictures show and can be clicked, and Tachyon explains the block and offers other search engines." },
      ],
    },
    {
      persona: "PerspexSphinx",
      aportes: [
        { version: "0.12.0-alfa", es: "Iconificar Tachyon (Amiga-I) y cambiar el tamaño del texto (Amiga +, - y 0).", en: "Iconify Tachyon (Amiga-I) and change the text size (Amiga +, - and 0)." },
      ],
    },
    {
      persona: "BordanBordan",
      aportes: [
        { version: "0.12.0-alfa", es: "Avisaron de que Tachyon se colgaba con Emu68 1.1.0-beta.1 en una PiStorm. Arreglado: rodea el fallo del JIT.", en: "Reported that Tachyon hung with Emu68 1.1.0-beta.1 on a PiStorm. Fixed: it works around the JIT bug." },
      ],
    },
    {
      persona: "Rodrigo Sáez",
      aportes: [
        { version: "0.11.2-alfa", es: "Revisó la 0.11.1: la red de casa también se protege en las redirecciones, con direcciones escritas de otra forma y contra el DNS rebinding.", en: "Reviewed 0.11.1: the home network is also protected through redirects, with addresses written in other forms and against DNS rebinding." },
        { version: "0.11.1-alfa", es: "Aviso de seguridad privado, con los ficheros y las líneas: cada web solo ve sus cookies y su localStorage, fetch respeta el mismo origen, nada a la red de casa ni ficheros del Amiga como script, y actualizaciones firmadas.", en: "Private security report, with the files and lines: each site only sees its own cookies and localStorage, fetch follows the same-origin policy, nothing to the home network nor Amiga files as scripts, and signed updates." },
      ],
    },
    {
      persona: "Ingloriond",
      aportes: [
        { version: "0.11.0-alfa", es: "Arreglo: el instalador avisaba de que faltaba bsdsocket.library con la red en marcha si la pila la tiene en su cajón.", en: "Fix: the installer said bsdsocket.library was missing with the network running when the stack keeps it in its own drawer." },
      ],
    },
    {
      persona: "David Martínez",
      aportes: [
        { version: "0.12.0-alfa", es: "Avisaron de que Tachyon se colgaba con Emu68 1.1.0-beta.1 en una PiStorm. Arreglado: rodea el fallo del JIT.", en: "Reported that Tachyon hung with Emu68 1.1.0-beta.1 on a PiStorm. Fixed: it works around the JIT bug." },
        { version: "0.9.4", es: "Avisó de que dash.freemem.space se quedaba colgada. Arreglado: el JavaScript ve el texto original, las hojas y scripts atascados tienen tope y reintento, las animaciones que no cambian no se repintan y requestAnimationFrame va a 15 por segundo.", en: "Reported that dash.freemem.space hung. Fixed: JavaScript sees the original text, stuck style sheets and scripts get a limit and a retry, animations that don't change aren't repainted and requestAnimationFrame runs at 15 per second." },
      ],
    },
    {
      persona: "Oskis R.P",
      aportes: [
        { version: "0.9.4", es: "Pidió el registro de depuración de red (Herramientas > Network debug log), y confirmó el cuelgue de dash.freemem.space en su PiStorm.", en: "Asked for the network debug log (Tools > Network debug log), and confirmed the dash.freemem.space hang on a PiStorm." },
      ],
    },
    {
      persona: "JaviTecH",
      aportes: [
        { version: "0.14.3-beta", es: "Contó que GitHub iba lento. En Linux, la página de un proyecto carga ya en menos de la mitad de tiempo.", en: "Told us GitHub was slow. On Linux, a project page now loads in less than half the time." },
        { version: "0.9.9", es: "Avisó de los problemas con dashos.freemem.space. Arreglado que acabara en \"This page couldn't load\": faltaba getPointAtLength de SVG.", en: "Reported the problems with dashos.freemem.space. Fixed it ending on \"This page couldn't load\": SVG getPointAtLength was missing." },
        { version: "0.9.8", es: "Avisó del \"Recoverable Alert 0100000F\" con AmigaOS 3.9 en su PiStorm con CaffeineOS. Arreglado: Tachyon escribía un cero en la memoria que usa el exec del 3.9.", en: "Reported the \"Recoverable Alert 0100000F\" on AmigaOS 3.9 on a PiStorm with CaffeineOS. Fixed: Tachyon wrote a zero into memory that 3.9's exec uses." },
        { version: "0.9.4", es: "Confirmó el cuelgue de dash.freemem.space en su MiSTer y vio que la bola animada se comía la CPU.", en: "Confirmed the dash.freemem.space hang on a MiSTer and spotted that the animated ball ate the CPU." },
      ],
    },
    {
      persona: "Ferrán García",
      aportes: [
        { version: "0.18.0-beta", es: "Contó que las miniaturas de Wikipedia salían sin foto, que las flechas de su índice no giraban y que la lista de incidencias de GitHub daba error. Arreglado.", en: "Reported that Wikipedia's thumbnails had no picture, that the arrows in its contents list did not turn and that GitHub's issue list failed. Fixed." },
        { version: "0.15.0-beta", es: "Contó que con la 0.14.4 y AmiSSL 6 el Amiga entero se quedaba parado al abrir Tachyon. Arreglado.", en: "Reported that with 0.14.4 and AmiSSL 6 the whole Amiga froze when opening Tachyon. Fixed." },
        { version: "0.9.6", es: "Avisó de que no se podía pegar en la barra de direcciones. Arreglado: Amiga-V o el menú Proyecto pegan donde está el cursor, también con MUI 3.8.", en: "Reported that pasting in the address bar did not work. Fixed: Amiga-V or the Project menu paste at the cursor, also with MUI 3.8." },
        { version: "0.9.3", es: "Abrir ficheros del disco desde el menú (Amiga-O) y soltando su icono en la ventana.", en: "Opening files from disk from the menu (Amiga-O) and by dropping their icon on the window." },
        { version: "0.9.1", es: "Guardar un enlace o la página como fichero, para bajarse también los .readme de Aminet.", en: "Saving a link or the page as a file, to download Aminet's .readme files too." },
        { version: "0.9.1", es: "Pegar, copiar y cortar en los campos de las páginas.", en: "Pasting, copying and cutting in the page's fields." },
      ],
    },
    {
      persona: "Alex Agauser",
      aportes: [
        { version: "0.14.4-beta", es: "El icono de cada web, junto a la dirección, en las pestañas y en los marcadores.", en: "Each site's icon, next to the address, on the tabs and in the bookmarks." },
        { version: "0.9.6", es: "Avisó de que con MUI 3.8 no se podía pegar con Amiga-V en la barra de direcciones. Arreglado en esta versión.", en: "Reported that with MUI 3.8 Amiga-V did not paste in the address bar. Fixed in this version." },
      ],
    },
    {
      persona: "Israel Ortuño Gogeta",
      aportes: [
        { version: "0.18.0-beta", es: "Contó que las miniaturas de YouTube se quedaban a medias. Arreglado, también cuando otro programa ocupa el Amiga.", en: "Reported that YouTube thumbnails stopped halfway. Fixed, also when another program is keeping the Amiga busy." },
        { version: "0.7.5", es: "Avisó de que el .lha daba error al descomprimirlo. Desde entonces el paquete va comprimido, en un tercio de lo que ocupaba.", en: "Reported that the .lha failed to unpack. Since then the package is compressed, a third of its old size." },
      ],
    },
  ],
  inferencia: [],
};

/**
 * El trabajo de otros sobre el que se construye cada programa: código incluido, firmware y herramientas sin las
 * que no existiría. Contrastado con third_party/, runtime/ y los README de cada proyecto (08/11/2026).
 */
export type Tercero = {
  readonly proyecto: string;
  readonly autores: string;
  /** Los autores en inglés, si cambian. */
  readonly autoresEn?: string;
  readonly es: string;
  readonly en: string;
};

const EMU68: Tercero = { proyecto: "Emu68", autores: "Michal Schulz", es: "El emulador de 68k en la Raspberry Pi con el que Dash corre en una PiStorm.", en: "The 68k emulator on the Raspberry Pi that runs Dash on a PiStorm." };
const MUI: Tercero = { proyecto: "MUI", autores: "Stefan Stuntz y el equipo de MUI", autoresEn: "Stefan Stuntz and the MUI team", es: "Las ventanas.", en: "The windows." };
const AMISSL: Tercero = { proyecto: "AmiSSL", autores: "el equipo de AmiSSL", autoresEn: "the AmiSSL team", es: "HTTPS en el Amiga.", en: "HTTPS on the Amiga." };
const FSUAE: Tercero = { proyecto: "FS-UAE", autores: "Frode Solheim", es: "El emulador donde pasan todas las pruebas.", en: "The emulator every test runs in." };
const ZLIB: Tercero = { proyecto: "zlib", autores: "Jean-loup Gailly y Mark Adler", autoresEn: "Jean-loup Gailly and Mark Adler", es: "Comprimir y descomprimir.", en: "Compression." };
const STB: Tercero = { proyecto: "stb", autores: "Sean Barrett", es: "Imágenes y fuentes TrueType.", en: "Images and TrueType fonts." };
const NANOSVG: Tercero = { proyecto: "NanoSVG", autores: "Mikko Mononen", es: "Dibujos SVG.", en: "SVG drawings." };
const TJPGD: Tercero = { proyecto: "TJpgDec", autores: "ChaN", es: "Fotos JPEG.", en: "JPEG photos." };
const LIBWEBP: Tercero = { proyecto: "libwebp", autores: "Google", es: "Imágenes WebP.", en: "WebP images." };
const BROTLI: Tercero = { proyecto: "Brotli", autores: "los autores de Brotli (Google)", autoresEn: "the Brotli authors (Google)", es: "Fuentes WOFF2 y páginas comprimidas.", en: "WOFF2 fonts and compressed pages." };
const FDLIBM: Tercero = { proyecto: "fdlibm", autores: "Sun Microsystems", es: "Las funciones matemáticas.", en: "The maths functions." };
const RYU: Tercero = { proyecto: "Ryu", autores: "Ulf Adams", es: "Escribir números decimales exactos.", en: "Printing exact decimal numbers." };

export const TERCEROS: Readonly<Record<ProgramaReconocido, readonly Tercero[]>> = {
  dash: [
    { proyecto: "amiga-gcc", autores: "Stefan \"bebbo\" Franke", es: "El gcc de Amiga del camino por C (--gcc).", en: "The Amiga gcc behind the C path (--gcc)." },
    { proyecto: "Lark", autores: "Erez Shinan", es: "El analizador del camino por C.", en: "The parser of the C path." },
    EMU68, MUI, AMISSL, ZLIB, STB, NANOSVG, TJPGD, LIBWEBP, BROTLI, FDLIBM, RYU, FSUAE,
  ],
  forja: [MUI, AMISSL, FSUAE],
  trasfondo: [
    { ...EMU68, es: "Da la temperatura de la Raspberry Pi de una PiStorm.", en: "Gives the temperature of a PiStorm's Raspberry Pi." },
    { proyecto: "PiStorm", autores: "Claude Schwarz", es: "La placa que pone una Raspberry Pi como CPU del Amiga.", en: "The board that turns a Raspberry Pi into the Amiga's CPU." },
    FSUAE,
    { proyecto: "Amiberry", autores: "Dimitris Panokostas", es: "El emulador de las pruebas con Coffin.", en: "The emulator for the Coffin tests." },
  ],
  tachyon: [
    { proyecto: "QuickJS", autores: "Fabrice Bellard y Charlie Gordon", autoresEn: "Fabrice Bellard and Charlie Gordon", es: "El JavaScript.", en: "The JavaScript." },
    { proyecto: "Hubbub", autores: "el proyecto NetSurf", autoresEn: "the NetSurf project", es: "El analizador de HTML5.", en: "The HTML5 parser." },
    { proyecto: "MintVID", autores: "Darren \"boingball\" Banfi", es: "El vídeo, con libavc de Android.", en: "Video, with Android's libavc." },
    STB, NANOSVG, TJPGD, LIBWEBP, BROTLI, FDLIBM, RYU,
    { proyecto: "Lucide", autores: "los autores de Lucide y Feather (Cole Bemis)", autoresEn: "the Lucide and Feather authors (Cole Bemis)", es: "Los iconos de la barra.", en: "The toolbar icons." },
    MUI, AMISSL, FSUAE,
  ],
  inferencia: [],
};
