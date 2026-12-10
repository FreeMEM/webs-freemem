/**
 * El programa de la portada, tal cual (también en herramientas/ejemplos_dash/saluda.dash). Las capturas de
 * public/imagenes/sal-*.webp son de este programa, compilado con Dash 3.0.1 el 2026-12-10:
 *  - sal-amiga: `dash saluda.dash` en un A1200 emulado con AmigaOS 3.1 (tools/emu_run.py --screenshot de Dash),
 *    con la altura doblada para que los píxeles de la pantalla hires salgan con su forma.
 *  - sal-linux: `dash --linux --x64`, en un Xvfb sin gestor de ventanas, tras tres clics (XTest); la barra de la
 *    ventana la dibuja la web.
 *  - sal-pi: `dash --linux --arm64`, igual, con qemu-aarch64 (no en una Raspberry Pi de verdad); bajo qemu cada uno
 *    de los tres clics contó dos veces, por eso dice 6.
 *  - sal-windows: `dash --windows`, en Wine, tras tres clics.
 */
export const SALUDA = `Window Saludo
    title "Hola desde Dash"
    width 300
    height 110
end

Main
    Saludo.open
    gt_init()
    texto = gt_text(20, 15, 260, 16, "", "Pulsa el botón")
    boton = gt_button(90, 50, 120, 20, "Saluda")
    gt_attach()
    veces = 0
    ev = gt_wait_event()
    while ev != -2
        if ev == boton
            veces = veces + 1
            gt_set_text(texto, "Has pulsado #{veces} veces")
        end
        ev = gt_wait_event()
    end
end`;
