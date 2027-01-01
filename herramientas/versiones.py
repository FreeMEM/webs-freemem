#!/usr/bin/env python3
"""Pregunta a GitHub por la última versión de cada programa y la deja en `sitios/<web>/src/version.json`, que es
lo que leen los botones de descarga. Sin dependencias: solo la API pública de GitHub (60 consultas por hora sin
token; con GITHUB_TOKEN en el entorno, más).

    python3 herramientas/versiones.py            # todas
    python3 herramientas/versiones.py tachyon

Escribe el fichero solo si cambia, y dice qué ha cambiado (la salida vacía es que no hay nada nuevo).
"""
import fnmatch
import functools
import json
import os
import sys
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent

# web: (repositorio, fichero que se baja, si valen las prerreleases, prefijo de la etiqueta)
# Inferencia aún no tiene release propia: va dentro del paquete de Dash para el Amiga. Forja tiene la suya (v0.1,
# prerrelease, solo Forja), pero lo normal es bajarla con Dash, que la instala lista: sus botones siguen con Dash
# (su versión propia está en FORJA_VERSION de sitios/forja/src/contenido.ts).
# Otras descargas de la misma release que la web enseña (además de la principal): su nombre (o un patrón, si lleva la
# versión), con su dirección y tamaño
OTROS = {
    "tachyon": ["tachyon-os4.lha", "tachyon-mos.lha", "Tachyon-linux-x64.tar.gz", "Tachyon-linux-arm64.tar.gz", "Tachyon-windows-x64.zip"],
}

# Una segunda release que enseña una web, en otro fichero de su src/: la web de Dash da a bajar la extensión de VS Code
# (version.json) y Dash para cada sistema (paquetes.json)
SEGUNDAS = {
    "dash": (
        "paquetes.json",
        ("FreeMEM/dash", "dash-*-amiga.lha", False, "v"),
        ["dash-*-linux-x64.tar.gz", "dash-*-linux-arm64.tar.gz", "dash-*-windows-x64.zip"],
    ),
}

FUENTES = {
    "trasfondo": ("FreeMEM/trasfondo", "*.lha", False, "v"),
    # (con su nombre entero: cada versión puede llevar también tachyon-os4.lha, el de AmigaOS 4)
    "tachyon": ("FreeMEM/tachyon", "tachyon.lha", True, "v"),
    "dash": ("FreeMEM/dash", "*.vsix", False, "vscode-"),
    "forja": ("FreeMEM/dash", "dash-*-amiga.lha", False, "v"),
    "inferencia": ("FreeMEM/dash", "dash-*-amiga.lha", False, "v"),
}


# (una vez por repositorio: tres webs miran las versiones de Dash, y actualizar.py pasa por aquí cada 5 minutos; sin esto se
# gastaban las 60 consultas por hora y las webs dejaban de publicarse un rato)
@functools.lru_cache(maxsize=None)
def api(ruta):
    pet = urllib.request.Request(f"https://api.github.com/{ruta}", headers={"Accept": "application/vnd.github+json"})
    if os.environ.get("GITHUB_TOKEN"):
        pet.add_header("Authorization", f"Bearer {os.environ['GITHUB_TOKEN']}")
    with urllib.request.urlopen(pet, timeout=20) as r:
        return json.load(r)


def ultima(repo, patron, pre, prefijo, otros=()):
    for rel in api(f"repos/{repo}/releases?per_page=30"):
        if rel["draft"] or (rel["prerelease"] and not pre) or not rel["tag_name"].startswith(prefijo):
            continue
        fichero = next((a for a in rel["assets"] if fnmatch.fnmatch(a["name"], patron)), None)
        if not fichero:
            continue
        if any(not any(fnmatch.fnmatch(a["name"], o) for a in rel["assets"]) for o in otros):
            continue
        r = {
            "version": rel["tag_name"][len(prefijo):],
            "etiqueta": rel["tag_name"],
            "fecha": rel["published_at"][:10],
            "notas": rel["html_url"],
            "descarga": fichero["browser_download_url"],
            "fichero": fichero["name"],
            "bytes": fichero["size"],
        }
        if otros:
            r["otros"] = {
                a["name"]: {"descarga": a["browser_download_url"], "bytes": a["size"]}
                for a in rel["assets"]
                if any(fnmatch.fnmatch(a["name"], o) for o in otros)
            }
        return r
    raise SystemExit(f"{repo}: no hay ninguna release con un {patron}")


def main():
    webs = sys.argv[1:] or list(FUENTES)
    for web in webs:
        pedidos = [("version.json", FUENTES[web], OTROS.get(web, ()))]
        if web in SEGUNDAS:
            pedidos.append(SEGUNDAS[web])
        for nombre, fuente, otros in pedidos:
            nueva = ultima(*fuente, otros=otros)
            destino = RAIZ / "sitios" / web / "src" / nombre
            vieja = json.loads(destino.read_text()) if destino.exists() else {}
            if vieja != nueva:
                destino.write_text(json.dumps(nueva, ensure_ascii=False, indent=1) + "\n")
                print(f"{web} ({nombre}): {vieja.get('etiqueta', 'nada')} -> {nueva['etiqueta']}")


if __name__ == "__main__":
    main()
