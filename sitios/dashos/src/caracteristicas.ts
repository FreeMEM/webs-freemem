import type { Idioma } from "retro";

/**
 * Las características clave, en grupos (como la portada de redox-os.org), cada una con su estado. Al día del
 * 13/11/2026, puesto al día el 1/12/2026 con el README del repositorio (ARM, x86-64 y la caja en Linux): el estado que dio la sesión de DashOS sobre la rama revision (y lo hecho en ramas aún sin unir), con
 * docs/REVISION_LOOP.md y docs/diseño/RESUMEN.md. Todo lo "hecho" está probado en QEMU; en una placa real,
 * solo la Pi 5 y solo lo que dice docs/bitacoras/pi5.md. No publicar: que la Pi 4 funcione en hardware real, cifras que no estén medidas, ni la tienda.
 */
export type EstadoClave = "hecho" | "curso" | "plan";
type Grupo = { titulo: string; items: [EstadoClave, string][] };

export const CLAVES: Record<Idioma, { titulo: string; texto: string; estados: Record<EstadoClave, string>; grupos: Grupo[] }> = {
  es: {
    titulo: "Características clave",
    texto:
      "Lo que tiene y lo que tendrá. \"Hecho\" funciona y está probado en el emulador QEMU; \"en curso\" se está haciendo; \"diseñado\" está decidido en su diseño, pero aún no existe.",
    estados: { hecho: "Hecho", curso: "En curso", plan: "Diseñado" },
    grupos: [
      {
        titulo: "Caja Amiga",
        items: [
          ["hecho", "Programas 68k de AmigaOS 3.x con el JIT de Emu68 y bibliotecas nativas en Rust, sin emular un Amiga entero"],
          ["hecho", "exec, dos, utility, timer, graphics, layers, intuition, gadtools, keymap y commodities, nativas"],
          ["hecho", "GadTools, BOOPSI y ReAction, con dos aspectos: el clásico de 3.x o como DashOS"],
          ["hecho", "Bibliotecas de disco y el AmigaOS del usuario como capa de solo lectura (DashOS no trae ROM ni Workbench)"],
          ["hecho", "Sin discos Amiga falsos: dos.library usa el sistema de archivos de DashOS, con sus volúmenes y asignaciones"],
          ["hecho", "Guardia contra virus: SYS: de solo lectura, papelera, avisos del bloque de arranque y preguntas antes de tocar ficheros vigilados"],
          ["hecho", "La caja corre aislada en su propio proceso, a la vez que el escritorio, la caja Linux y el resto del sistema"],
          ["hecho", "Dentro, las tareas 68k se turnan como en un Amiga: Forbid() solo detiene la caja, no el sistema"],
          ["hecho", "MUI 5 dentro de la caja"],
          ["hecho", "Programas de verdad: AMines, AmigaAMP, Directory Opus 5, ProTracker 4.1 y HippoPlayer"],
          ["plan", "Una caja por programa, cada una en su núcleo: comparten los ficheros, y un puente les pasa ARexx, el portapapeles y los puertos"],
          ["hecho", "Chips imitados (CIA, Blitter, Copper, Paula, Denise y sprites) para los programas que los tocan"],
          ["curso", "Red para los programas del Amiga (bsdsocket.library)"],
          ["curso", "La caja Amiga como programa de Linux, el \"WINE de AmigaOS\": va, pero todavía no está madura"],
          ["plan", "La caja Amiga en AROS (idea, aún sin diseñar)"],
        ],
      },
      {
        titulo: "Caja Linux",
        items: [
          ["hecho", "Arch Linux ARM en una máquina virtual propia, con varios núcleos"],
          ["hecho", "Sus programas Wayland en el escritorio de DashOS: terminal, GTK 4 y Firefox, con portapapeles"],
          ["hecho", "Gráficos 2D por virtio-gpu"],
          ["hecho", "Red con cortafuegos: Internet sí, la red de casa no, y el puerto del correo cerrado"],
          ["plan", "Gráficos 3D y Vulkan"],
        ],
      },
      {
        titulo: "Escritorio",
        items: [
          ["hecho", "Compositor Wayland propio, con varias pantallas"],
          ["hecho", "Barra con espacios, lanzador y avisos en pantalla"],
          ["hecho", "Panel rápido y centro de control: ajustes, permisos, seguridad, discos y apariencia"],
          ["hecho", "Explorador de archivos con barra lateral, pestañas, papelera y arrastrar"],
          ["hecho", "Material 3 con los colores sacados del fondo de pantalla"],
          ["hecho", "Monitor de procesos y Trasfondo integrados"],
        ],
      },
      {
        titulo: "Estabilidad y seguridad",
        items: [
          ["hecho", "Micronúcleo en Rust: solo reparte la CPU, la memoria, los mensajes y las interrupciones"],
          ["hecho", "Capacidades (llaves): un programa nuevo no puede hacer nada salvo lo que le dan"],
          ["hecho", "Controladores y servicios fuera del kernel, como procesos aislados"],
          ["hecho", "Cuatro fases de endurecimiento, cada una con una auditoría independiente y pruebas hostiles"],
          ["hecho", "Si un programa del Amiga falla, cae su caja, no el sistema"],
        ],
      },
      {
        titulo: "Usuarios",
        items: [
          ["hecho", "Entrada y bloqueo con frase propia"],
          ["curso", "Cambio rápido de usuario"],
          ["hecho", "Un volumen cifrado para cada usuario"],
          ["hecho", "Permisos por programa, preguntados la primera vez, y registro de seguridad"],
          ["hecho", "Administrador sin superusuario, y cupos de memoria"],
        ],
      },
      {
        titulo: "Archivos, red y sonido",
        items: [
          ["hecho", "DashFS, a partir de RedoxFS: nombres sin distinguir mayúsculas, comentario y bits del Amiga"],
          ["hecho", "Instantáneas del disco y una herramienta que lo comprueba y lo repara"],
          ["hecho", "Pila TCP/IP propia: DHCP y conexiones TCP salientes"],
          ["curso", "DNS para los programas, UDP, servidores e IPv6"],
          ["hecho", "Servicio de sonido con mezcla; audio.device nativo para la caja Amiga"],
        ],
      },
      {
        titulo: "Máquinas y arranque",
        items: [
          ["hecho", "Arranque por UEFI con árbol de dispositivos o ACPI, en QEMU"],
          ["hecho", "Teclado, ratón y tableta USB, disco NVMe e interrupciones MSI-X"],
          ["hecho", "PC x86-64 en QEMU: todos los núcleos, xHCI, NVMe, IOMMU y el mismo escritorio que en ARM"],
          ["hecho", "La caja Amiga en PC con RelevoJIT, nuestro JIT 68k para x86"],
          ["hecho", "Pendrive en vivo con instalador, que puede hacer sitio encogiendo Windows"],
          ["curso", "Raspberry Pi 5 de verdad: arranca con el escritorio, el teclado, el ratón y la caja Amiga; aún no se puede instalar"],
          ["curso", "Imagen para la Raspberry Pi 4 y el pendrive de PC, aún sin probar en una máquina real"],
          ["plan", "Otros ordenadores ARM que arrancan por UEFI: placas y portátiles"],
        ],
      },
      {
        titulo: "Programar y abierto",
        items: [
          ["hecho", "Los programas de Dash compilados para 68k corren en la caja Amiga"],
          ["hecho", "Dash para AArch64 compila programas nativos de DashOS, con ventanas del kit"],
          ["hecho", "Motor de interfaz propio para programas nativos, con el modelo de MUI y dibujado en Material 3"],
          ["plan", "Sus caras MUI, ReAction y GadTools, para escribir programas nativos con esas API"],
          ["hecho", "Código abierto con licencia MPL-2.0, con su diseño y sus auditorías publicados"],
        ],
      },
    ],
  },
  en: {
    titulo: "Key features",
    texto:
      "What it has and what it will have. \"Done\" works and is tested in the QEMU emulator; \"in progress\" is being built; \"designed\" is decided in its design but does not exist yet.",
    estados: { hecho: "Done", curso: "In progress", plan: "Designed" },
    grupos: [
      {
        titulo: "Amiga box",
        items: [
          ["hecho", "AmigaOS 3.x 68k programs with the Emu68 JIT and native libraries in Rust, without emulating a whole Amiga"],
          ["hecho", "Native exec, dos, utility, timer, graphics, layers, intuition, gadtools, keymap and commodities"],
          ["hecho", "GadTools, BOOPSI and ReAction, with two looks: classic 3.x or DashOS style"],
          ["hecho", "Disk libraries and the user's own AmigaOS as a read-only layer (DashOS ships no ROM or Workbench)"],
          ["hecho", "No fake Amiga disks: dos.library uses the DashOS file system, with its volumes and assigns"],
          ["hecho", "Virus guard: read-only SYS:, a trash can, boot block warnings and questions before touching watched files"],
          ["hecho", "The box runs isolated in its own process, alongside the desktop, the Linux box and the rest of the system"],
          ["hecho", "Inside, 68k tasks take turns as on an Amiga: Forbid() only stops the box, not the system"],
          ["hecho", "MUI 5 inside the box"],
          ["hecho", "Real programs: AMines, AmigaAMP, Directory Opus 5, ProTracker 4.1 and HippoPlayer"],
          ["plan", "One box per program, each on its own core: they share files, and a bridge carries ARexx, the clipboard and ports"],
          ["hecho", "Imitated chips (CIA, Blitter, Copper, Paula, Denise and sprites) for programs that drive them"],
          ["curso", "Networking for Amiga programs (bsdsocket.library)"],
          ["curso", "The Amiga box as a Linux program, the \"WINE of AmigaOS\": it works, but it is not mature yet"],
          ["plan", "The Amiga box on AROS (an idea, not designed yet)"],
        ],
      },
      {
        titulo: "Linux box",
        items: [
          ["hecho", "Arch Linux ARM in its own virtual machine, with several cores"],
          ["hecho", "Its Wayland programs on the DashOS desktop: terminal, GTK 4 and Firefox, with clipboard"],
          ["hecho", "2D graphics through virtio-gpu"],
          ["hecho", "Networking with a firewall: Internet yes, the home network no, and the mail port closed"],
          ["plan", "3D graphics and Vulkan"],
        ],
      },
      {
        titulo: "Desktop",
        items: [
          ["hecho", "Its own Wayland compositor, with several monitors"],
          ["hecho", "Bar with workspaces, launcher and on-screen notices"],
          ["hecho", "Quick panel and control centre: settings, permissions, security, disks and appearance"],
          ["hecho", "File manager with a sidebar, tabs, trash and drag and drop"],
          ["hecho", "Material 3 with colours taken from the wallpaper"],
          ["hecho", "Built-in process monitor and Trasfondo"],
        ],
      },
      {
        titulo: "Stability and security",
        items: [
          ["hecho", "Microkernel in Rust: it only shares out the CPU, memory, messages and interrupts"],
          ["hecho", "Capabilities (keys): a new program can do nothing except what it is given"],
          ["hecho", "Drivers and services outside the kernel, as isolated processes"],
          ["hecho", "Four hardening phases, each with an independent audit and hostile tests"],
          ["hecho", "If an Amiga program crashes, its box goes down, not the system"],
        ],
      },
      {
        titulo: "Users",
        items: [
          ["hecho", "Login and lock screen with a passphrase"],
          ["curso", "Fast user switching"],
          ["hecho", "An encrypted volume for each user"],
          ["hecho", "Per-program permissions, asked the first time, and a security log"],
          ["hecho", "Administrator with no superuser, and memory quotas"],
        ],
      },
      {
        titulo: "Files, network and sound",
        items: [
          ["hecho", "DashFS, based on RedoxFS: case-insensitive names, Amiga comment and protection bits"],
          ["hecho", "Disk snapshots and a tool that checks and repairs the disk"],
          ["hecho", "Its own TCP/IP stack: DHCP and outgoing TCP connections"],
          ["curso", "DNS for programs, UDP, servers and IPv6"],
          ["hecho", "Sound service with mixing; native audio.device for the Amiga box"],
        ],
      },
      {
        titulo: "Machines and boot",
        items: [
          ["hecho", "UEFI boot with a device tree or ACPI, on QEMU"],
          ["hecho", "USB keyboard, mouse and tablet, NVMe disk and MSI-X interrupts"],
          ["hecho", "x86-64 PC on QEMU: all cores, xHCI, NVMe, IOMMU and the same desktop as on ARM"],
          ["hecho", "The Amiga box on PC with RelevoJIT, our own 68k JIT for x86"],
          ["hecho", "Live USB stick with an installer that can make room by shrinking Windows"],
          ["curso", "A real Raspberry Pi 5: it boots with the desktop, keyboard, mouse and the Amiga box; it cannot be installed yet"],
          ["curso", "Image for the Raspberry Pi 4 and the PC USB stick, not yet tested on a real machine"],
          ["plan", "Other ARM computers that boot via UEFI: boards and laptops"],
        ],
      },
      {
        titulo: "Programming and open",
        items: [
          ["hecho", "Dash programs compiled for 68k run in the Amiga box"],
          ["hecho", "Dash for AArch64 builds native DashOS programs, with kit windows"],
          ["hecho", "Its own UI engine for native programs, with MUI's model and drawn in Material 3"],
          ["plan", "Its MUI, ReAction and GadTools faces, to write native programs with those APIs"],
          ["hecho", "Open source under the MPL-2.0 licence, with its design and audits published"],
        ],
      },
    ],
  },
};
