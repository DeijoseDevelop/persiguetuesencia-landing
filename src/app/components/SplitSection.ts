import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion } from "../lib/contenido.ts";

function Fotograma() {
  return html`
    <div class="fotograma" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
  `;
}

export default function SplitSection({ seccion }: { seccion: Entrada<Seccion> }) {
  const tema = seccion.tema ?? "papel";
  const sectionClass = `seccion seccion--${tema}`;
  const splitClass = seccion.invertida ? "split split--invertida" : "split";
  const imagen = seccion.imagen ?? "";
  const imagenAlt = seccion.imagenAlt ?? "";
  const ctaHref = seccion.ctaHref ?? "#";
  const externo = ctaHref.startsWith("http");

  return html`
    <section class=${sectionClass}>
      ${seccion.bordeFilm
        ? html`<span class="borde-film" aria-hidden="true">${seccion.textoBordeFilm ?? ""}</span>`
        : null}
      <div class="contenedor">
        <div class=${splitClass}>
          <div class="split-media">
            <img src=${imagen} alt=${imagenAlt} loading="lazy" />
            ${Fotograma()}
          </div>
          <div>
            <span class="tc">${seccion.tc ?? ""}</span>
            <h2>${seccion.titulo ?? ""}</h2>
            <hr class="regla" />
            ${raw(seccion.html)}
            <div class="btn-grupo" style="margin-top: 2rem">
              ${externo
                ? html`<a class="btn btn--dorado" href=${ctaHref} target="_blank" rel="noopener">${seccion.ctaTexto ?? ""}</a>`
                : html`<a class="btn btn--dorado" href=${ctaHref}>${seccion.ctaTexto ?? ""}</a>`}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
