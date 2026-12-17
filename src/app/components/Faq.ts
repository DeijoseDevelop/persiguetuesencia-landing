import { html } from "@elurjs/core";
import { island } from "@elurjs/kit";
import FaqAccordion from "../../islands/FaqAccordion.ts";
import type { Entrada, FaqItemData, Seccion } from "../lib/contenido.ts";

export default function Faq({
  seccion,
  faq,
}: {
  seccion: Entrada<Seccion>;
  faq: Entrada<FaqItemData>[];
}) {
  // Las respuestas pasan a la isla como texto plano: el acordeón no usa formato.
  const items = faq.map((f) => ({ q: f.pregunta, a: f.texto }));

  return html`
    <section class="seccion seccion--papel" id="faq">
      <div class="contenedor">
        <div class="centrada">
          <h2>${seccion.titulo ?? ""}</h2>
          <hr class="regla" />
        </div>
        ${island("FaqAccordion", FaqAccordion, { items }, "visible")}
      </div>
    </section>
  `;
}
