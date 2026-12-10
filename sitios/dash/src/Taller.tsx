"use client";

import { useRef, useState, type ReactNode } from "react";

export type Sistema = {
  id: "amiga" | "linux" | "windows" | "pi";
  nombre: string;
  pie: string;
  imagen: string;
  ancho: number;
  alto: number;
  /** La orden que compila el programa para este sistema, con el indicador de su consola */
  indicador: string;
  orden: string;
};

/**
 * La portada: el programa en Dash a un lado y, al otro, cómo se ve en cada sistema. Al cambiar de sistema cambia
 * también la orden que lo compila, debajo del código. Pestañas con flechas, Inicio y Fin.
 */
export function Taller({
  sistemas,
  codigo,
  etiqueta,
  tituloCodigo,
  tituloOrden,
  titulo,
}: {
  sistemas: Sistema[];
  codigo: ReactNode;
  etiqueta: string;
  tituloCodigo: string;
  tituloOrden: string;
  titulo: string;
}) {
  const [actual, setActual] = useState(0);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const s = sistemas[actual];

  function tecla(e: React.KeyboardEvent) {
    const n = sistemas.length;
    const destino =
      e.key === "ArrowRight" ? (actual + 1) % n : e.key === "ArrowLeft" ? (actual + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (destino < 0) return;
    e.preventDefault();
    setActual(destino);
    botones.current[destino]?.focus();
  }

  return (
    <div className="taller">
      <div className="fuente">
        <div className="fuente-barra">
          <span className="fuente-nombre">saluda.dash</span>
          <span className="visualmente-oculto">{tituloCodigo}</span>
        </div>
        {codigo}
        <p className="consola" aria-live="polite">
          <span className="visualmente-oculto">{tituloOrden}: </span>
          <span className="consola-indicador" aria-hidden="true">
            {s.indicador}
          </span>
          <code>{s.orden}</code>
          <span className="consola-cursor" aria-hidden="true" />
        </p>
      </div>

      <figure className="escenario">
        <div className="escenario-pestanas" role="tablist" aria-label={etiqueta} onKeyDown={tecla}>
          {sistemas.map((q, i) => (
            <button
              key={q.id}
              ref={(b) => {
                botones.current[i] = b;
              }}
              type="button"
              role="tab"
              id={`sistema-${q.id}`}
              aria-selected={i === actual}
              aria-controls="escenario-panel"
              tabIndex={i === actual ? 0 : -1}
              className="escenario-pestana"
              onClick={() => setActual(i)}
            >
              {q.nombre}
            </button>
          ))}
        </div>
        <div id="escenario-panel" role="tabpanel" aria-labelledby={`sistema-${s.id}`} className={`pantalla pantalla-${s.id}`} key={s.id}>
          {s.id === "amiga" ? (
            <img src={s.imagen} width={s.ancho} height={s.alto} alt={s.pie} fetchPriority="high" />
          ) : (
            <div className={`marco marco-${s.id}`}>
              <div className="marco-barra" aria-hidden="true">
                <span className="marco-titulo">{titulo}</span>
                <span className="marco-botones">
                  {s.id === "windows" ? (
                    <>
                      <span>&#x2013;</span>
                      <span>&#x25A1;</span>
                      <span>&#x2715;</span>
                    </>
                  ) : (
                    <>
                      <span />
                      <span />
                      <span />
                    </>
                  )}
                </span>
              </div>
              <img src={s.imagen} width={s.ancho} height={s.alto} alt={s.pie} />
            </div>
          )}
        </div>
        <figcaption>{s.pie}</figcaption>
      </figure>
    </div>
  );
}
