import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion, TestimonioItem } from "../lib/contenido.ts";

export default function Testimonios({
  seccion,
  testimonios,
}: {
  seccion: Entrada<Seccion>;
  testimonios: Entrada<TestimonioItem>[];
}) {
  return html`
    <section class="seccion seccion--humo" id="testimonios">
      <div class="contenedor">
        <div class="centrada">
          <h2>${seccion.titulo ?? ""}</h2>
          <hr class="regla" />
        </div>
        <div class="testimonios-grid">
          ${testimonios.map((t) => {
            const foto = t.foto ?? "/images/testimonial.jpg";
            return html`
              <figure class="testimonio">
                <blockquote>${raw(t.html)}</blockquote>
                <figcaption class="testimonio-autor">
                  <img src=${foto} alt="" loading="lazy" width="48" height="48" />
                  <strong>${t.autor}</strong>
                </figcaption>
              </figure>
            `;
          })}
        </div>
      </div>
    </section>
  `;
}
