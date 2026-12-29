import { Gracias, Cabecera, Novedades, Pie, VideoYouTube, datosPrograma, tamano, type Idioma } from "retro";

import { BASE, CONTENIDO, CORTOS, DESCARGA, OTRAS, RELEASE, REPO, VERSION, VIDEO, VIDEO_MOS } from "./contenido";
import { Comparativa } from "./Comparativa";
import { Escenario, type Pantalla } from "./Escenario";

/** Las barras de colores de las demos del Amiga (el copper), detrás del titular. */
const BARRAS = [28, 205, 35, 320, 190, 45, 260];

const ESCENAS: Omit<Pantalla, "nombre" | "pie">[] = [
  { id: "amiga", imagen: "/imagenes/escena-amiga.webp", ancho: 1280, alto: 1024 },
  { id: "os4", imagen: "/imagenes/escena-os4.webp", ancho: 1381, alto: 810 },
  { id: "mos", imagen: "/imagenes/escena-mos.webp", ancho: 1381, alto: 728 },
  { id: "linux", imagen: "/imagenes/escena-linux.webp", ancho: 983, alto: 691 },
  { id: "windows", imagen: "/imagenes/escena-windows.webp", ancho: 1280, alto: 675 },
];

export function Inicio({ idioma }: { idioma: Idioma }) {
  const t = CONTENIDO[idioma];
  const raiz = idioma === "es" ? "/" : "/en/";
  const datos = datosPrograma({
    nombre: "Tachyon",
    descripcion: t.descripcion,
    url: `${BASE}${raiz}`,
    descarga: DESCARGA,
    version: VERSION,
    requisitos: "AmigaOS 3.2 (3.5/3.9), 68020+FPU, MUI 3.8/5, TCP/IP, AmiSSL 5.1+; AmigaOS 4.1 (native PowerPC), AmiSSL 6.2+; MorphOS 3.20+ (native PowerPC); Linux x86-64/ARM64; Windows 10/11 x64",
    imagen: `${BASE}/og.png`,
    idioma,
    codigo: REPO,
    categoria: "BrowserApplication",
  });
  const pantallas: Pantalla[] = ESCENAS.map((e) => ({ ...e, ...t.portada.pantallas[e.id] }));
  const cortos = CORTOS.filter((c) => c.idiomas.includes(idioma));
  const os4 = OTRAS.find((o) => o.fichero === "tachyon-os4.lha")!;
  const mos = OTRAS.find((o) => o.fichero === "tachyon-mos.lha")!;
  const escritorio = OTRAS.filter((o) => o !== os4 && o !== mos);
  const linux = OTRAS.filter((o) => o.fichero.startsWith("Tachyon-linux"));
  const windows = OTRAS.filter((o) => o.fichero.startsWith("Tachyon-windows"));

  return (
    <>
      <Cabecera actual="tachyon" idioma={idioma} rutaOtroIdioma={idioma === "es" ? "/en/" : "/"} />
      <main>
        <section className="portada" aria-labelledby="titular">
          <div className="copper" aria-hidden="true">
            {BARRAS.map((tono, i) => (
              <span key={i} className="barra" style={{ "--tono": tono, "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="portada-texto">
            <img className="portada-logo" src="/logo.svg" width={580} height={128} alt="Tachyon" />
            <h1 id="titular">{t.portada.titulo}</h1>
            <p className="portada-entrada">{t.portada.texto}</p>
            <div className="acciones">
              <a className="boton" href={DESCARGA}>
                {t.portada.descargar}
              </a>
              <a className="boton" href={os4.descarga}>
                {t.portada.descargarOs4}
              </a>
              <a className="boton" href={mos.descarga}>
                {t.portada.descargarMos}
              </a>
            </div>
            <p className="peso">
              {t.portada.peso}. {t.portada.otras}{" "}
              {escritorio.map((o, i) => (
                <span key={o.fichero}>
                  {i > 0 ? (i === escritorio.length - 1 ? (idioma === "es" ? " y " : " and ") : ", ") : ""}
                  <a href={o.descarga}>{o[idioma]}</a>
                </span>
              ))}
              .
            </p>
            <p className="aviso-beta">{t.portada.beta}</p>
          </div>
          <Escenario pantallas={pantallas} etiqueta={t.portada.maquinas} />
        </section>

        <section className="usos" aria-labelledby="usos">
          <h2 id="usos">{t.usos.titulo}</h2>
          {t.usos.lista.map((u) => (
            <article className="uso" key={u.titulo}>
              <div className="uso-texto">
                <h3>{u.titulo}</h3>
                <p>{u.texto}</p>
              </div>
              {"imagen2" in u ? (
                <div className="uso-pareja">
                  <img src={u.imagen2} width={u.ancho} height={u.alto} alt={u.alt2} loading="lazy" />
                  <img src={u.imagen} width={u.ancho} height={u.alto} alt={u.alt} loading="lazy" />
                </div>
              ) : (
                <img src={u.imagen} width={u.ancho} height={u.alto} alt={u.alt} loading="lazy" />
              )}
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

        {cortos.length > 0 && (
          <section className="cortos" aria-labelledby="cortos">
            <h2 id="cortos">{t.cortos.titulo}</h2>
            <p>{t.cortos.texto}</p>
            <div className="video-ancho">
              <VideoYouTube id={VIDEO_MOS} titulo={t.cortos.mos} portada="/imagenes/video-mos.jpg" textoBoton={t.curiosos.video.boton} />
            </div>
            <div className="cortos-fila">
              {cortos.map((c) => (
                <video key={c.video} className="corto" src={c.video} poster={c.portada} controls playsInline preload="none" width={1080} height={1920} />
              ))}
            </div>
          </section>
        )}

        <section className="tres" aria-labelledby="tres">
          <div className="tres-texto">
            <h2 id="tres">{t.tres.titulo}</h2>
            {t.tres.texto.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a href={`https://dash.freemem.space${raiz}`}>{t.tres.enlace}</a>
          </div>
          <div className="tres-dibujo" aria-hidden="true">
            <svg className="tres-lineas" viewBox="0 0 100 100" preserveAspectRatio="none">
              {[7.5, 28.75, 50, 71.25, 92.5].map((y) => (
                <line key={y} x1="0" y1="50" x2="100" y2={y} vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <span className="tres-origen">Dash</span>
            <span className="tres-destino d-amiga">AmigaOS 3</span>
            <span className="tres-destino d-os4">AmigaOS 4</span>
            <span className="tres-destino d-mos">MorphOS</span>
            <span className="tres-destino d-linux">Linux</span>
            <span className="tres-destino d-windows">Windows</span>
          </div>
        </section>

        <section className="descarga" id="descarga" aria-labelledby="titulo-descarga">
          <h2 id="titulo-descarga">{t.descarga.titulo}</h2>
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
                {t.portada.descargar}
              </a>
            </div>
            <div className="sistema sistema-amiga">
              <h3>{t.descarga.os4.titulo}</h3>
              <ul>
                {t.descarga.os4.lista.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p>
                {t.descarga.os4.instalar} <a href="https://aminet.net/package/util/libs/AmiSSL-v6-OS4">{t.descarga.os4.amissl}</a>.
              </p>
              <a className="boton" href={os4.descarga}>
                {t.portada.descargarOs4}
              </a>
            </div>
            <div className="sistema sistema-amiga">
              <h3>{t.descarga.mos.titulo}</h3>
              <ul>
                {t.descarga.mos.lista.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p>{t.descarga.mos.instalar}</p>
              <a className="boton" href={mos.descarga}>
                {t.portada.descargarMos}
              </a>
            </div>
            <div className="sistema">
              <h3>{t.descarga.linux.titulo}</h3>
              <p>{t.descarga.linux.texto}</p>
              {linux.map((o) => (
                <a key={o.fichero} className="boton boton-suave" href={o.descarga}>
                  {o[idioma]} <span className="boton-peso">{tamano(o.bytes, idioma)}</span>
                </a>
              ))}
            </div>
            <div className="sistema">
              <h3>{t.descarga.windows.titulo}</h3>
              <p>{t.descarga.windows.texto}</p>
              {windows.map((o) => (
                <a key={o.fichero} className="boton boton-suave" href={o.descarga}>
                  {o[idioma]} <span className="boton-peso">{tamano(o.bytes, idioma)}</span>
                </a>
              ))}
            </div>
          </div>
          <p className="descarga-enlaces">
            <a href={RELEASE}>{t.descarga.notas}</a>
            <a href={REPO}>{t.descarga.codigo}</a>
          </p>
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
            <dl className="motor">
              {t.curiosos.motor.map(([que, como]) => (
                <div key={que}>
                  <dt>{que}</dt>
                  <dd>{como}</dd>
                </div>
              ))}
            </dl>
            <h3>{t.curiosos.wpt.titulo}</h3>
            <p className="medida">{t.curiosos.wpt.texto}</p>
            <ul className="wpt">
              {t.curiosos.wpt.filas.map(([nombre, cifra]) => (
                <li key={nombre} className={nombre === "Tachyon" ? "wpt-tachyon" : undefined}>
                  <span className="wpt-nombre">{nombre}</span>
                  <span className="wpt-barra" style={{ "--cifra": cifra } as React.CSSProperties} />
                  <span className="wpt-cifra">{cifra.toLocaleString(idioma === "es" ? "es-ES" : "en-GB")} %</span>
                </li>
              ))}
            </ul>
            <p className="medida">{t.curiosos.wpt.acid}</p>
          </div>
          <Comparativa idioma={idioma} />
          <div className="seccion" id="video">
            <h3>{t.curiosos.video.titulo}</h3>
            <p className="medida">{t.curiosos.video.texto}</p>
            <VideoYouTube id={VIDEO[idioma]} titulo={t.curiosos.video.titulo_video} portada={`/imagenes/video-${idioma}.jpg`} textoBoton={t.curiosos.video.boton} />
          </div>
          <div className="seccion">
            <h3>{t.curiosos.falta.titulo}</h3>
            <ul className="lista">
              {t.curiosos.falta.lista.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="medida">{t.curiosos.falta.informe}</p>
            <a href={`${REPO}/issues`}>{t.curiosos.falta.avisos}</a>
          </div>
        </section>

        <Gracias programa="tachyon" idioma={idioma} />
      </main>
      <Pie idioma={idioma} enlaces={t.pie} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
    </>
  );
}
