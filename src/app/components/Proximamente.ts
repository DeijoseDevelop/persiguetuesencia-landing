import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion } from "../lib/contenido.ts";

export default function Proximamente({ seccion }: { seccion: Entrada<Seccion> }) {
  const imagen = seccion.imagen ?? "";
  const imagenAlt = seccion.imagenAlt ?? "";
  const ctaHref = seccion.ctaHref ?? "#";
  const cta2Href = seccion.cta2Href ?? "#";
  const ctaExterno = ctaHref.startsWith("http");
  const cta2Externo = cta2Href.startsWith("http");

  return html`
    <section class="seccion proximamente">
      <span class="borde-film" aria-hidden="true">${seccion.textoBordeFilm ?? ""}</span>
      <div class="contenedor">
        <div class="split">
          <div>
            <span class="tc">${seccion.tc ?? ""}</span>
            <h2>${seccion.titulo ?? ""}</h2>
            <hr class="regla" />
            ${raw(seccion.html)}
            <div class="btn-grupo" style="margin-top: 2rem">
              ${ctaExterno
                ? html`<a class="btn btn--dorado" href=${ctaHref} target="_blank" rel="noopener">${seccion.ctaTexto ?? ""}</a>`
                : html`<a class="btn btn--dorado" href=${ctaHref}>${seccion.ctaTexto ?? ""}</a>`}
              ${cta2Externo
                ? html`<a class="btn btn--linea" href=${cta2Href} target="_blank" rel="noopener">${seccion.cta2Texto ?? ""}</a>`
                : html`<a class="btn btn--linea" href=${cta2Href}>${seccion.cta2Texto ?? ""}</a>`}
            </div>
          </div>
          <div class="split-media">
            <img src=${imagen} alt=${imagenAlt} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  `;
}
