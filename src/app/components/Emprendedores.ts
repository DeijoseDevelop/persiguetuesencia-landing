import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { EconomiaItem, Entrada, Seccion } from "../lib/contenido.ts";

export default function Emprendedores({
  seccion,
  economias,
}: {
  seccion: Entrada<Seccion>;
  economias: Entrada<EconomiaItem>[];
}) {
  const ctaHref = seccion.ctaHref ?? "#";

  return html`
    <section class="seccion seccion--humo" id="emprendedores">
      <div class="contenedor">
        <div class="centrada">
          <span class="tc">${seccion.tc ?? ""}</span>
          <h2>${seccion.titulo ?? ""}</h2>
          <hr class="regla" />
          ${raw(seccion.html)}
        </div>
        <div class="economia-grid">
          ${economias.map(
            (e, i) => html`
              <div class="economia-card">
                <span class="economia-num" aria-hidden="true">${`0${i + 1}`}</span>
                <h4>${e.titulo}</h4>
                ${raw(e.html)}
              </div>
            `
          )}
        </div>
        <div class="centrada mt-cta">
          <a class="btn btn--negro" href=${ctaHref} target="_blank" rel="noopener">
            ${seccion.ctaTexto ?? ""}
          </a>
        </div>
      </div>
    </section>
  `;
}
