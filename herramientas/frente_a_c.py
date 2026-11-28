#!/usr/bin/env python3
"""Dash frente a C: la misma tarea escrita en C con el SDK y en Dash (herramientas/frente_a_c/), con las líneas de
cada una. Cuenta las líneas de código: sin las vacías ni las que solo son un comentario. Deja todo en un JSON para la
web.

    python3 herramientas/frente_a_c.py sitios/dash/src/frente_a_c.json

Los programas se compilaron y se ejecutaron en FS-UAE con AmigaOS 3.2 antes de publicarlos (los de HTTPS, en un
68040 con AmiSSL 5; los demás, en un A1200): el C con m68k-amigaos-gcc -noixemul -O2 (el de HTTPS, con
-lamisslstubs del SDK de AmiSSL), el Dash con ./dash.
"""
import json
import re
import sys
from pathlib import Path

CARPETA = Path(__file__).resolve().parent / "frente_a_c"
TAREAS = ["ventana", "lineas", "https"]


def lineas_de_codigo(texto, comentario):
    return sum(1 for l in texto.splitlines() if l.strip() and not re.match(comentario, l.strip()))


def main():
    res = {}
    for tarea in TAREAS:
        c = (CARPETA / f"{tarea}.c").read_text()
        dash = (CARPETA / f"{tarea}.dash").read_text()
        res[tarea] = {
            "c": c.strip("\n"),
            "dash": dash.strip("\n"),
            "lineas_c": lineas_de_codigo(c, r"^/\*.*\*/$"),
            "lineas_dash": lineas_de_codigo(dash, r"^#"),
        }
        print(tarea, res[tarea]["lineas_c"], "líneas de C,", res[tarea]["lineas_dash"], "de Dash")
    Path(sys.argv[1]).write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    main()
