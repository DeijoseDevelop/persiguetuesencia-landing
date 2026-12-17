import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, HistoriaItem, Seccion } from "../lib/contenido.ts";

function PlayIcon() {
  return html`
    <svg viewBox="0 0 54 54" fill="none" aria-hidden="true">
      <circle cx="27" cy="27" r="26" fill="rgba(226,178,29,0.92)" />
      <path d="M37 27L22 35.5V18.5L37 27Z" fill="#000000" />
    </svg>
  `;
}

export default function Historias({
  seccion,
  historias,
}: {
  seccion: Entrada<Seccion>;
  historias: Entrada<HistoriaItem>[];
}) {
  const ctaHref = seccion.ctaHref ?? "#";

  return html`
    <section class="seccion seccion--papel" id="historias">
      <div class="contenedor">
        <div class="centrada">
          <span class="tc">${seccion.tc ?? ""}</span>
          <h2>${seccion.titulo ?? ""}</h2>
          <hr class="regla" />
          ${raw(seccion.html)}
        </div>
        <div class="historias-grid">
          ${historias.map(
            (h) => html`
              <a class="historia-card" href=${h.video} target="_blank" rel="noopener">
                <div class="historia-thumb">
                  <img src=${h.imagen} alt=${h.titulo} loading="lazy" />
                  <span class="historia-tc">${h.ep}</span>
                  <div class="historia-play">${PlayIcon()}</div>
                </div>
                <div class="historia-body">
                  <h4>${h.titulo}</h4>
                  ${raw(h.html)}
                </div>
              </a>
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
