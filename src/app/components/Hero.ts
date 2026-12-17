import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion } from "../lib/contenido.ts";

export default function Hero({ seccion }: { seccion: Entrada<Seccion> }) {
  const embedUrl = `https://www.youtube.com/embed/${seccion.youtube}?rel=0`;
  const ctaHref = seccion.ctaHref ?? "#";

  return html`
    <section class="hero" id="inicio">
      <div class="contenedor">
        <p class="hero-presenta"><b>Persigue Tu Esencia</b> presenta</p>
        <h1>
          <span class="hero-doc">Documental</span>
          <span class="hero-titulo">Emprender a Tiempo</span>
        </h1>
        <div class="hero-video">
          <span class="visor-esquina visor-esquina--tl"></span>
          <span class="visor-esquina visor-esquina--tr"></span>
          <span class="visor-esquina visor-esquina--bl"></span>
          <span class="visor-esquina visor-esquina--br"></span>
          <span class="visor-meta"><span class="visor-rec"></span>REC</span>
          <span class="visor-lugar">${seccion.lugar ?? ""}</span>
          <iframe
            src=${embedUrl}
            title="Documental: Emprender a Tiempo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
        <div class="hero-desc">${raw(seccion.html)}</div>
        <div class="btn-grupo">
          <a class="btn btn--dorado" href=${ctaHref} target="_blank" rel="noopener">
            ${seccion.ctaTexto ?? ""}
          </a>
        </div>
      </div>
    </section>
  `;
}
