"use client";

import { useEffect } from "react";

/**
 * Lo técnico va plegado (<details>). Un enlace a una de sus partes (#comparativa, de la web de antes o de otra web)
 * la abre y la enseña, al cargar la página y al cambiar el ancla.
 */
export function AbrirAnclas() {
  useEffect(() => {
    function abrir() {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const destino = document.getElementById(id);
      const plegado = destino?.closest("details");
      if (!destino || !plegado || plegado.open) return;
      plegado.open = true;
      destino.scrollIntoView();
    }
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
  }, []);
  return null;
}
