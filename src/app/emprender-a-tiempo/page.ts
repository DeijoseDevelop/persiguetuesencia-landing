import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { PageProps } from "@elurjs/kit";
import type { load } from "./page.data.ts";

function Fotograma() {
  return html`
    <div class="fotograma" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
  `;
}

export default function EmprenderATiempoPage({ data }: PageProps<typeof load>) {
  const { portada, sinopsis, recorridoIntro, primeraPersona, cierre, recorrido } =
    data.contenido;

  const meta = [...(portada.meta ?? []), portada.estado ?? ""].filter(Boolean);
  const ctaHref = portada.ctaHref ?? "#";
  const cta2Href = portada.cta2Href ?? "/";
  const cierreCtaHref = cierre.ctaHref ?? "#";
  const cierreCta2Href = cierre.cta2Href ?? "#";

  return html`
    <main>
      <!-- Tarjeta de título -->
      <section class="peli-hero">
        <div class="contenedor">
          <p class="mono-kicker">${portada.kicker ?? ""}</p>
          <p class="mono-genero">${portada.genero ?? ""}</p>
          <h1 class="peli-titulo">
            ${(portada.titulo ?? "").split("|").map((linea, i, arr) => html`${linea.trim()}${i < arr.length - 1 ? html`<br />` : null}`)}
          </h1>
          <p class="peli-tagline">${portada.tagline ?? ""}</p>
          <p class="peli-meta">
            ${meta.map(
              (item, i) => html`
                ${i > 0 ? html`<span aria-hidden="true">·</span>` : null}
                <span class=${item === portada.estado ? "peli-estado" : ""}>${item}</span>
              `
            )}
          </p>
          <div class="btn-grupo btn-grupo--centro" style="margin-top: 2.5rem">
            <a class="btn btn--dorado" href=${ctaHref} target="_blank" rel="noopener">
              ${portada.ctaTexto ?? ""}
            </a>
            <a class="btn btn--linea" href=${cta2Href}>${portada.cta2Texto ?? ""}</a>
          </div>
        </div>
      </section>

      <!-- Sinopsis -->
      <section class="seccion seccion--papel">
        <div class="contenedor">
          <div class="split">
            <div>
              <span class="tc">${sinopsis.tc ?? ""}</span>
              <h2>${sinopsis.titulo ?? ""}</h2>
              <hr class="regla" />
              ${raw(sinopsis.html)}
            </div>
            <div class="split-media letterbox">
              <img
                src=${sinopsis.imagen ?? ""}
                alt=${sinopsis.imagenAlt ?? ""}
                loading="lazy"
              />
              ${Fotograma()}
            </div>
          </div>
        </div>
      </section>

      <!-- El recorrido -->
      <section class="seccion seccion--carbon peli-recorrido">
        <span class="borde-film" aria-hidden="true">${recorridoIntro.textoBordeFilm ?? ""}</span>
        <div class="contenedor">
          <span class="tc">${recorridoIntro.tc ?? ""}</span>
          <h2>${recorridoIntro.titulo ?? ""}</h2>
          <hr class="regla" />
          <div class="recorrido-intro">${raw(recorridoIntro.html)}</div>
          <ol class="recorrido-lista">
            ${recorrido.map(
              (parada, i) => html`
                <li class="recorrido-parada">
                  <span class="recorrido-nro">${String(i + 1).padStart(2, "0")}</span>
                  <span class="recorrido-lugar">${parada.lugar}</span>
                  <span class="recorrido-detalle">${parada.detalle}</span>
                </li>
              `
            )}
          </ol>
        </div>
      </section>

      <!-- En primera persona -->
      <section class="seccion seccion--negra">
        <div class="contenedor">
          <div class="split split--invertida">
            <div class="split-media split-media--retrato">
              <img
                src=${primeraPersona.imagen ?? ""}
                alt=${primeraPersona.imagenAlt ?? ""}
                loading="lazy"
              />
            </div>
            <div>
              <span class="tc">${primeraPersona.tc ?? ""}</span>
              <h2>${primeraPersona.titulo ?? ""}</h2>
              <hr class="regla" />
              <blockquote class="cita">${raw(primeraPersona.html)}</blockquote>
            </div>
          </div>
        </div>
      </section>

      <!-- Cierre -->
      <section class="seccion seccion--dorada centrada">
        <div class="contenedor">
          <h2>${cierre.titulo ?? ""}</h2>
          ${raw(cierre.html)}
          <div class="btn-grupo btn-grupo--centro" style="margin-top: 2rem">
            <a class="btn btn--negro" href=${cierreCtaHref} target="_blank" rel="noopener">
              ${cierre.ctaTexto ?? ""}
            </a>
            <a class="btn btn--linea-negro" href=${cierreCta2Href}>${cierre.cta2Texto ?? ""}</a>
          </div>
        </div>
      </section>
    </main>
  `;
}
