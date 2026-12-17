import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion } from "../lib/contenido.ts";

export default function SobreMi({ seccion }: { seccion: Entrada<Seccion> }) {
  const imagen = seccion.imagen ?? "";
  const imagenAlt = seccion.imagenAlt ?? "";
  const ctaHref = seccion.ctaHref ?? "#";

  return html`
    <section class="seccion seccion--negra" id="sobremi">
      <span class="borde-film" aria-hidden="true">${seccion.textoBordeFilm ?? ""}</span>
      <div class="contenedor">
        <div class="sobre-grid">
          <div class="sobre-foto">
            <img src=${imagen} alt=${imagenAlt} loading="lazy" />
          </div>
          <div>
            <span class="tc">${seccion.tc ?? ""}</span>
            <h2>${seccion.titulo ?? ""}</h2>
            <hr class="regla" />
            <p class="sobre-cita">${seccion.cita ?? ""}</p>
            ${raw(seccion.html)}
            <div class="btn-grupo" style="margin-top: 2rem">
              <a class="btn btn--dorado" href=${ctaHref} target="_blank" rel="noopener">
                ${seccion.ctaTexto ?? ""}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
