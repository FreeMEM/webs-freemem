"use client";

import { useState } from "react";

export type Pantalla = {
  id: "amiga" | "linux" | "windows";
  nombre: string;
  pie: string;
  imagen: string;
  ancho: number;
  alto: number;
};

/** La misma web en tres máquinas: cada una con el marco de ventana de su sistema. Se cambia con las pestañas. */
export function Escenario({
  pantallas,
  etiqueta,
}: {
  pantallas: Pantalla[];
  etiqueta: string;
}) {
  const [actual, setActual] = useState(0);
  const p = pantallas[actual];
  return (
    <figure className="escenario">
      <div className="escenario-pestanas" role="tablist" aria-label={etiqueta}>
        {pantallas.map((q, i) => (
          <button
            key={q.id}
            type="button"
            role="tab"
            id={`pestana-${q.id}`}
            aria-selected={i === actual}
            aria-controls="escenario-panel"
            className={`escenario-pestana pestana-${q.id}`}
            onClick={() => setActual(i)}
          >
            {q.nombre}
          </button>
        ))}
      </div>
      <div
        id="escenario-panel"
        role="tabpanel"
        aria-labelledby={`pestana-${p.id}`}
        className={`marco marco-${p.id}`}
        key={p.id}
      >
        {p.id !== "amiga" && (
          <div className="marco-barra" aria-hidden="true">
            {p.id === "linux" && (
              <>
                <span className="marco-titulo">Tachyon</span>
                <span className="marco-botones">
                  <span />
                  <span />
                  <span />
                </span>
              </>
            )}
            {p.id === "windows" && (
              <>
                <span className="marco-titulo">Tachyon</span>
                <span className="marco-botones">
                  <span>&#x2013;</span>
                  <span>&#x25A1;</span>
                  <span>&#x2715;</span>
                </span>
              </>
            )}
          </div>
        )}
        <img
          src={p.imagen}
          width={p.ancho}
          height={p.alto}
          alt={p.pie}
          fetchPriority={p.id === "amiga" ? "high" : undefined}
        />
      </div>
      <figcaption>{p.pie}</figcaption>
    </figure>
  );
}
