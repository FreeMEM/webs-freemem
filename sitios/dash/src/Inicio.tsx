import type React from "react";
import { Gracias, Cabecera, Codigo, Novedades, Pie, VentanaDesplazable, VentanaWB, VideoYouTube, datosPrograma, tamano, type Idioma } from "retro";

import { AbrirAnclas } from "./AbrirAnclas";
import {
  AREAS,
  BASE,
  BUILTINS,
  BYTES_AMIGA,
  COLUMNAS_DASH,
  COMPARATIVA,
  CONTENIDO,
  DESCARGA,
  DIVISION_CERO,
  EXTENSION,
  HISTORIA,
  LENGUAJES,
  PAQUETES,
  PRUEBAS,
  RELEASE,
  REPO,
  VELOCIDAD,
  VERSION,
  VIDEO,
  VIDEO_LIGHTSTORM,
} from "./contenido";
import codigos from "./comparativa_codigo.json";
import ejemplos from "./ejemplos.json";
import frenteAC from "./frente_a_c.json";
import { LogoDash } from "./LogoDash";
import { Pestanas } from "./Pestanas";
import { SALUDA } from "./saluda";
import { Taller, type Sistema } from "./Taller";

/** Las capturas de cada ejemplo en el Amiga (sacadas de Coffin con el ejecutable que mide ejemplos.json). */
const CAPTURAS = {
  hola: { src: "/imagenes/ej-hola.webp", ancho: 804, alto: 604 },
  mui_hola: { src: "/imagenes/ej-mui_hola.webp", ancho: 332, alto: 276 },
  gravedad: { src: "/imagenes/ej-gravedad.webp", ancho: 644, alto: 412 },
} as const;

type IdEjemplo = keyof typeof CAPTURAS;

/** saluda.dash en cada sistema (cómo se hicieron las capturas: src/saluda.ts) y la orden que lo compila en cada uno */
const SISTEMAS: Omit<Sistema, "nombre" | "pie">[] = [
  { id: "amiga", imagen: "/imagenes/sal-amiga.webp", ancho: 800, alto: 720, indicador: "1>", orden: "dash saluda.dash -o saluda" },
  { id: "linux", imagen: "/imagenes/sal-linux.webp", ancho: 876, alto: 291, indicador: "$", orden: "dash --linux saluda.dash -o saluda" },
  { id: "windows", imagen: "/imagenes/sal-windows.webp", ancho: 876, alto: 292, indicador: "C:\\>", orden: "dash --windows saluda.dash -o saluda.exe" },
  { id: "pi", imagen: "/imagenes/sal-pi.webp", ancho: 876, alto: 291, indicador: "$", orden: "dash --linux --arm64 saluda.dash -o saluda" },
];

/** Un documento del repositorio de Dash en GitHub, en el idioma de la página (el inglés es NOMBRE.en.md). */
function doc(nombre: string, idioma: Idioma) {
  return `${REPO}/blob/main/docs/${nombre}${idioma === "en" ? ".en" : ""}.md`;
}

function numero(n: number, idioma: Idioma) {
  return n.toLocaleString(idioma === "es" ? "de-DE" : "en-US");
}

/** Las partes de "Para curiosos", en orden: su id es el ancla (#comparativa) de la web de antes, igual en los dos idiomas */
const CURIOSOS = ["frente-a-c", "tuberia", "todo", "tecnica", "comparativa", "historia", "requisitos"] as const;
type IdCurioso = (typeof CURIOSOS)[number];

/** Las tres tareas de "Frente a C", en el orden de sus pestañas (herramientas/frente_a_c.py) */
const TAREAS = ["ventana", "lineas", "https"] as const;
/** Los seis programas, en el repositorio de esta web */
const FUENTES_FRENTE_A_C = "https://github.com/FreeMEM/webs-freemem/tree/main/herramientas/frente_a_c";

function kb(bytes: number) {
  return `${(bytes / 1024).toFixed(1).replace(".0", "")} KB`;
}

export function Inicio({ idioma }: { idioma: Idioma }) {
  const t = CONTENIDO[idioma];
  const raiz = idioma === "es" ? "/" : "/en/";
  const datos = datosPrograma({
    nombre: "Dash",
    descripcion: t.descripcion,
    url: `${BASE}${raiz}`,
    descarga: DESCARGA,
    version: VERSION,
    requisitos:
      "AmigaOS 2.0+ y 68000 para compilar en el Amiga; Linux x86-64/ARM64 o Windows 10/11 x64 para compilar en el PC. Ejecutables para AmigaOS 3.0+, Linux, Windows y DashOS",
    imagen: `${BASE}/og.png`,
    idioma,
    codigo: REPO,
    categoria: "DeveloperApplication",
  });
  const maximo = Math.max(...AREAS.map((a) => a[2]));
  const sistemas: Sistema[] = SISTEMAS.map((s) => ({ ...s, ...t.portada.pantallas[s.id] }));

  const paneles = (Object.keys(CAPTURAS) as IdEjemplo[]).map((id) => {
    const ej = ejemplos[id];
    const cap = CAPTURAS[id];
    return {
      id,
      nombre: t.tuberia.pestanas[id],
      contenido: (
        <div className="tuberia">
          <figure className="tuberia-paso">
            <figcaption>
              <span className="tuberia-marca">{id}.dash</span> {t.tuberia.dash}
            </figcaption>
            <Codigo codigo={ej.dash} lenguaje="dash" />
          </figure>
          <figure className="tuberia-paso tuberia-c">
            <figcaption>
              <span className="tuberia-marca">{id}.c</span> {t.tuberia.c}
            </figcaption>
            <Codigo codigo={ej.c} lenguaje="c" />
          </figure>
          <figure className="tuberia-paso tuberia-amiga">
            <figcaption>
              <span className="tuberia-marca">{id}</span> {t.tuberia.amiga}
            </figcaption>
            <img src={cap.src} width={cap.ancho} height={cap.alto} alt={t.tuberia.notas[id]} loading="lazy" />
            <p className="tuberia-nota">{t.tuberia.notas[id]}</p>
            <p className="tuberia-bytes">
              <strong>{kb(ej.bytes)}</strong> {t.tuberia.bytes}
            </p>
          </figure>
        </div>
      ),
    };
  });

  const frente = TAREAS.map((id) => {
    const tarea = frenteAC[id];
    return { id, ...tarea, menos: Math.round((1 - tarea.lineas_dash / tarea.lineas_c) * 100) };
  });
  const menosMin = Math.min(...frente.map((f) => f.menos));
  const menosMax = Math.max(...frente.map((f) => f.menos));
  const panelesFrente = frente.map((f) => ({
    id: `frente-${f.id}`,
    nombre: t.frenteC.pestanas[f.id],
    contenido: (
      <>
        <div className="frente">
          <figure className="tuberia-paso tuberia-c">
            <figcaption>
              <span className="tuberia-marca">{f.id}.c</span> {f.lineas_c} {t.frenteC.lineas}
            </figcaption>
            <Codigo codigo={f.c} lenguaje="c" />
          </figure>
          <figure className="tuberia-paso">
            <figcaption>
              <span className="tuberia-marca">{f.id}.dash</span> {f.lineas_dash} {t.frenteC.lineas}
            </figcaption>
            <Codigo codigo={f.dash} lenguaje="dash" />
          </figure>
        </div>
        <p className="medida frente-nota">{t.frenteC.notas[f.id]}</p>
      </>
    ),
  }));

  /** El cuerpo de cada parte de "Para curiosos" (lo que antes era una sección suelta, con sus datos intactos) */
  const curiosos: Record<IdCurioso, React.ReactNode> = {
    "frente-a-c": (
      <>
        <h4 className="pliegue-titular">{t.frenteC.titulo}</h4>
        <p className="medida">{t.frenteC.texto}</p>
        <ul className="frente-cifras">
          {frente.map((f) => (
            <li key={f.id}>
              <span className="frente-tarea">{t.frenteC.pestanas[f.id]}</span>
              <span className="frente-barras">
                <span className="frente-barra frente-barra-c" style={{ inlineSize: "100%" }}>
                  C <strong>{f.lineas_c}</strong>
                </span>
                <span className="frente-barra frente-barra-dash" style={{ inlineSize: `${(f.lineas_dash / f.lineas_c) * 100}%` }}>
                  Dash <strong>{f.lineas_dash}</strong>
                </span>
              </span>
              <span className="frente-menos">
                <strong>{f.menos} %</strong> {t.frenteC.menos}
              </span>
            </li>
          ))}
        </ul>
        <Pestanas etiqueta={t.frenteC.titulo} paneles={panelesFrente} />
        <p className="nota medida">
          {t.frenteC.cuenta} <a href={FUENTES_FRENTE_A_C}>{t.frenteC.fuentes}</a>
        </p>
        <h4 className="comparativa-porque">{t.frenteC.listaTitulo}</h4>
        <dl className="lista-todo lista-tecnica lista-frente">
          {t.frenteC.lista.map(([que, como]) => (
            <div key={que}>
              <dt>{que}</dt>
              <dd>{como}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
    tuberia: (
      <>
        <h4 className="pliegue-titular">{t.tuberia.titulo}</h4>
        <p className="medida">{t.tuberia.texto}</p>
        <ol className="tuberia-cadena">
          {t.tuberia.pasos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
        <Pestanas etiqueta={t.tuberia.titulo} paneles={paneles} />
      </>
    ),
    todo: (
      <div className="seccion-todo">
        <div>
          <h4 className="pliegue-titular">{t.todo.titulo}</h4>
          <p>{t.todo.texto}</p>
          <dl className="lista-todo">
            {t.todo.lista.map(([que, como]) => (
              <div key={que}>
                <dt>{que}</dt>
                <dd>{como}</dd>
              </div>
            ))}
          </dl>
        </div>
        <VentanaWB titulo={`${BUILTINS} builtins`} className="ventana-areas">
          <ul className="areas">
            {AREAS.map(([es, en, n]) => (
              <li key={es}>
                <span className="area-nombre">{idioma === "es" ? es : en}</span>
                <span className="area-barra" style={{ inlineSize: `${(n / maximo) * 100}%` }} />
                <span className="area-n">{n}</span>
              </li>
            ))}
          </ul>
        </VentanaWB>
      </div>
    ),
    tecnica: (
      <>
        <p className="medida">{t.tecnica.texto}</p>
        <dl className="lista-todo lista-tecnica">
          {t.tecnica.lista.map(([que, como]) => (
            <div key={que}>
              <dt>{que}</dt>
              <dd>{como}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
    comparativa: (
      <>
        <p className="medida">{t.comparativa.texto}</p>
        <p className="nota">{t.comparativa.velocidad}</p>
        {(["a1200", "a500"] as const).map((maquina) => (
          <div key={maquina} className="velocidad">
            <h4>
              {maquina === "a1200" ? "A1200" : "A500"} <small>{maquina === "a1200" ? "68020, 14 MHz" : "68000, 7 MHz"}</small>
            </h4>
            <div className="velocidad-pruebas">
              {PRUEBAS.map(([id, es, en]) => {
                const valores = VELOCIDAD[maquina][id];
                const peor = Math.max(...valores);
                const mejor = Math.min(...valores);
                return (
                  <figure key={id} className="prueba">
                    <figcaption>{idioma === "es" ? es : en}</figcaption>
                    {valores.map((v, i) => (
                      <div key={LENGUAJES[i]} className={`barra${i < COLUMNAS_DASH ? " barra-dash" : ""}${v === mejor ? " barra-mejor" : ""}`}>
                        <span className="barra-nombre">{LENGUAJES[i]}</span>
                        <span className="barra-pista">
                          <span style={{ inlineSize: `${Math.max(1.5, (v / peor) * 100)}%` }} />
                        </span>
                        <span className="barra-valor">{numero(v, idioma)}</span>
                      </div>
                    ))}
                    <details className="prueba-codigo">
                      <summary>{t.comparativa.verCodigo}</summary>
                      <Pestanas
                        etiqueta={`${t.comparativa.verCodigo}: ${idioma === "es" ? es : en}`}
                        paneles={(
                          [
                            ["dash", "Dash", "dash"],
                            ["blitz", "AmiBlitz3", "basic"],
                            ["amos", "AMOS Pro", "basic"],
                            ["c", t.comparativa.codigoC, "c"],
                          ] as const
                        ).map(([lenguaje, nombre, color]) => ({
                          id: `${maquina}-${id}-${lenguaje}`,
                          nombre,
                          contenido: <Codigo codigo={codigos[id][lenguaje]} lenguaje={color} />,
                        }))}
                      />
                    </details>
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
        <div className="comparativa-caja">
          <table className="comparativa">
            <thead>
              <tr>
                <th scope="col">{t.comparativa.prueba}</th>
                {LENGUAJES.map((l) => (
                  <th scope="col" key={l}>
                    {l}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARATIVA.map(([es, en, valores]) => {
                const mejor = Math.min(...valores);
                return (
                  <tr key={es}>
                    <th scope="row">{idioma === "es" ? es : en}</th>
                    {valores.map((v, i) => (
                      <td key={LENGUAJES[i]} className={v === mejor ? "mejor" : undefined}>
                        {numero(v, idioma)}
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr>
                <th scope="row">{t.comparativa.division}</th>
                {DIVISION_CERO.map(([es, en, bien], i) => (
                  <td key={LENGUAJES[i]} className={bien ? "texto bien" : "texto mal"}>
                    {idioma === "es" ? es : en}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="nota">{t.comparativa.menos}</p>
        <h4 className="comparativa-porque">{t.comparativa.porqueTitulo}</h4>
        <dl className="lista-todo lista-tecnica">
          {t.comparativa.porque.map(([quien, por]) => (
            <div key={quien}>
              <dt>{quien}</dt>
              <dd>{por}</dd>
            </div>
          ))}
        </dl>
        <p>
          <a href={doc("COMPARATIVA", idioma)}>{t.comparativa.enlace}</a>
        </p>
      </>
    ),
    historia: (
      <>
        <p className="medida">{t.historia.texto}</p>
        <ul className="historia">
          {HISTORIA.map(([es, en, antes, ahora]) => (
            <li key={es}>
              <span className="historia-que">{idioma === "es" ? es : en}</span>
              <span className="historia-pista">
                <span className="historia-antes" />
                <span className="historia-ahora" style={{ inlineSize: `${(ahora / antes) * 100}%` }} />
              </span>
              <span className="historia-cifras">
                {numero(antes, idioma)} <span className="historia-flecha" /> <strong>{numero(ahora, idioma)}</strong> {t.historia.unidad}
              </span>
              <span className="historia-veces">×{(antes / ahora).toFixed(1).replace(".", idioma === "es" ? "," : ".")}</span>
            </li>
          ))}
        </ul>
        <VentanaDesplazable titulo={t.historia.hitosTitulo} className="ventana-hitos">
          <dl className="hitos">
            {t.historia.hitos.map(([cuando, que]) => (
              <div key={que}>
                <dt>{cuando}</dt>
                <dd>{que}</dd>
              </div>
            ))}
          </dl>
        </VentanaDesplazable>
      </>
    ),
    requisitos: (
      <>
        <dl className="lista-todo">
          {[t.requisitos.amiga, t.requisitos.instalarAmiga, t.requisitos.pc].map(([que, como]) => (
            <div key={que}>
              <dt>{que}</dt>
              <dd>{como}</dd>
            </div>
          ))}
        </dl>
        <p>
          <a href={doc("INSTALACION", idioma)}>{t.requisitos.guia}</a>
        </p>
      </>
    ),
  };

  const imagenesHechos: Record<string, { src: string; ancho: number; alto: number } | undefined> = {
    tachyon: { src: "/imagenes/tachyon.webp", ancho: 1400, alto: 1022 },
    trasfondo: { src: "/imagenes/trasfondo.webp", ancho: 1400, alto: 1123 },
    forja: { src: `/imagenes/forja-sprites-${idioma}.webp`, ancho: 1024, alto: 768 },
  };

  return (
    <>
      <Cabecera actual="dash" idioma={idioma} rutaOtroIdioma={idioma === "es" ? "/en/" : "/"} />
      <AbrirAnclas />
      <main>
        <section className="portada" aria-labelledby="titular">
          <div className="portada-texto">
            <p className="marca">
              <LogoDash tamano={64} />
              <span>Dash</span>
            </p>
            <h1 id="titular">{t.portada.titulo}</h1>
            <p className="portada-entrada">{t.portada.texto}</p>
            <div className="acciones">
              <a className="boton" href="#descarga">
                {t.portada.descargar}
              </a>
              <a className="boton boton-suave" href={EXTENSION}>
                {t.portada.vscode}
              </a>
            </div>
            <p className="portada-version">{t.portada.version}</p>
          </div>
          <Taller
            sistemas={sistemas}
            codigo={<Codigo codigo={SALUDA} lenguaje="dash" />}
            etiqueta={t.portada.taller}
            tituloCodigo={t.portada.codigo}
            tituloOrden={t.portada.orden}
            titulo="Hola desde Dash"
          />
          <p className="portada-dashos">{t.portada.dashos}</p>
        </section>

        <section className="usos" aria-labelledby="usos">
          <h2 id="usos">{t.usos.titulo}</h2>
          {t.usos.lista.map((u) => (
            <article className={`uso uso-${u.id}`} key={u.id}>
              <div className="uso-texto">
                <h3>{u.titulo}</h3>
                <p>{u.texto}</p>
              </div>
              {u.id === "hola" && (
                <div className="uso-hola">
                  <Codigo codigo={ejemplos.hola.dash} lenguaje="dash" />
                  <img src={CAPTURAS.hola.src} width={CAPTURAS.hola.ancho} height={CAPTURAS.hola.alto} alt={u.alt} loading="lazy" />
                </div>
              )}
              {u.id === "mui" && "alt2" in u && (
                <div className="uso-pareja">
                  <img src="/imagenes/editor-mui.webp" width={1000} height={560} alt={u.alt} loading="lazy" />
                  <img src={CAPTURAS.mui_hola.src} width={CAPTURAS.mui_hola.ancho} height={CAPTURAS.mui_hola.alto} alt={u.alt2} loading="lazy" />
                </div>
              )}
              {u.id === "juego" && <img className="uso-imagen" src="/imagenes/titan.webp" width={960} height={720} alt={u.alt} loading="lazy" />}
              {u.id === "pc" && <img className="uso-imagen" src="/imagenes/cubo-linux.webp" width={640} height={480} alt={u.alt} loading="lazy" />}
            </article>
          ))}
          <div className="ademas">
            <h3>{t.usos.ademas}</h3>
            <ul>
              {t.usos.lista2.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="hechos-seccion" aria-labelledby="hecho">
          <h2 id="hecho">{t.hechos.titulo}</h2>
          <p className="medida">{t.hechos.texto}</p>
          <article className="lightstorm" aria-labelledby="lightstorm">
            <div className="lightstorm-texto">
              <h3 id="lightstorm">{t.lightstorm.titulo}</h3>
              <p>{t.lightstorm.texto}</p>
              <p>{t.lightstorm.rust}</p>
            </div>
            <VideoYouTube id={VIDEO_LIGHTSTORM[idioma]} titulo={t.lightstorm.tituloVideo} portada="/imagenes/lightstorm.jpg" textoBoton={t.lightstorm.verVideo} />
          </article>
          <ul className="hechos">
            {t.hechos.lista.map((h) => {
              const img = imagenesHechos[h.id];
              return (
                <li key={h.id} className={img ? "hecho" : "hecho hecho-sin-imagen"}>
                  {img ? (
                    <img src={img.src} width={img.ancho} height={img.alto} alt={h.alt} loading="lazy" />
                  ) : (
                    <img className="hecho-icono" src={`/familia/${h.id}.png`} width={80} height={52} alt="" loading="lazy" />
                  )}
                  <h3>
                    <a href={`https://${h.id}.freemem.space${raiz}`}>{h.nombre}</a>
                  </h3>
                  <p>{h.texto}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="descarga" id="descarga" aria-labelledby="titulo-descarga">
          <h2 id="titulo-descarga">{t.descarga.titulo}</h2>
          <p className="medida">{t.descarga.texto}</p>
          <div className="descarga-sistemas">
            <div className="sistema sistema-amiga">
              <h3>{t.descarga.amiga.titulo}</h3>
              <ul>
                {t.descarga.amiga.lista.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p>{t.descarga.amiga.instalar}</p>
              <a className="boton" href={DESCARGA}>
                {t.descarga.amiga.boton} <span className="boton-peso">{tamano(BYTES_AMIGA, idioma)}</span>
              </a>
            </div>
            <div className="sistema">
              <h3>{t.descarga.linux.titulo}</h3>
              <p>{t.descarga.linux.texto}</p>
              <a className="boton boton-suave" href={PAQUETES.linux.descarga}>
                {t.descarga.linux.pc} <span className="boton-peso">{tamano(PAQUETES.linux.bytes, idioma)}</span>
              </a>
              <a className="boton boton-suave" href={PAQUETES.pi.descarga}>
                {t.descarga.linux.pi} <span className="boton-peso">{tamano(PAQUETES.pi.bytes, idioma)}</span>
              </a>
            </div>
            <div className="sistema">
              <h3>{t.descarga.windows.titulo}</h3>
              <p>{t.descarga.windows.texto}</p>
              <a className="boton boton-suave" href={PAQUETES.windows.descarga}>
                {t.descarga.windows.boton} <span className="boton-peso">{tamano(PAQUETES.windows.bytes, idioma)}</span>
              </a>
            </div>
          </div>
          <p className="descarga-enlaces">
            <a href={RELEASE}>{t.descarga.notas}</a>
            <a href={doc("INSTALACION", idioma)}>{t.descarga.guia}</a>
            <a href={REPO}>{t.descarga.codigo}</a>
          </p>

          <div className="editor" aria-labelledby="editor">
            <div className="editor-texto">
              <h3 id="editor">{t.editor.titulo}</h3>
              <p>{t.editor.texto}</p>
              <p className="nota">{t.editor.instalar}</p>
              <a className="boton" href={EXTENSION}>
                {t.editor.boton}
              </a>
            </div>
            <VideoYouTube id={VIDEO} titulo={t.editor.tituloVideo} portada="/imagenes/video.jpg" textoBoton={t.editor.verVideo} />
          </div>
        </section>

        <section className="seccion seccion-novedades" aria-labelledby="novedades">
          <h2 id="novedades">{t.novedades.titulo}</h2>
          <p className="medida">{t.novedades.texto}</p>
          <Novedades lista={t.novedades.lista} />
        </section>

        <section className="curiosos" aria-labelledby="curiosos">
          <div className="seccion">
            <h2 id="curiosos">{t.curiosos.titulo}</h2>
            <p className="medida">{t.curiosos.texto}</p>
            {CURIOSOS.map((id) => {
              const [titulo, resumen] = t.curiosos.bloques[id];
              return (
                <details key={id} className="pliegue" id={id}>
                  <summary>
                    <h3>{titulo}</h3>
                    <span className="pliegue-resumen">{resumen.replace("{min}", String(menosMin)).replace("{max}", String(menosMax))}</span>
                  </summary>
                  <div className="pliegue-cuerpo">{curiosos[id]}</div>
                </details>
              );
            })}

            <div className="documentacion" aria-labelledby="documentacion">
              <h3 id="documentacion">{t.documentacion.titulo}</h3>
              <p className="medida">{t.documentacion.texto}</p>
              <dl className="lista-todo">
                {t.documentacion.lista.map(([fichero, nombre, que]) => (
                  <div key={fichero}>
                    <dt>
                      <a href={doc(fichero, idioma)}>{nombre}</a>
                    </dt>
                    <dd>{que}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <Gracias programa="dash" idioma={idioma} />
        </section>
      </main>
      <Pie idioma={idioma} enlaces={t.pie} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
    </>
  );
}
