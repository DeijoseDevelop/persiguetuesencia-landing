import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion } from "../lib/contenido.ts";

export default function CtaBanner({ seccion }: { seccion: Entrada<Seccion> }) {
  const ctaHref = seccion.ctaHref ?? "#";

  return html`
    <section class="seccion seccion--dorada banner-dorado">
      <div class="contenedor centrada">
        <h2>${seccion.titulo ?? ""}</h2>
        ${raw(seccion.html)}
        <div class="btn-grupo" style="justify-content: center; margin-top: 2.2rem">
          <a class="btn btn--negro" href=${ctaHref}>${seccion.ctaTexto ?? ""}</a>
        </div>
      </div>
    </section>
  `;
}
