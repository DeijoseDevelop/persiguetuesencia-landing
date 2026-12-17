import { html } from "@elurjs/core";
import type { Entrada, Seccion } from "../lib/contenido.ts";

function Serie({ frases }: { frases: string[] }) {
  return html`
    <div class="ticker-serie">
      ${frases.map((frase) => html`<span>${frase}</span><i>◆</i>`)}
    </div>
  `;
}

export default function Ticker({ seccion }: { seccion: Entrada<Seccion> }) {
  const frases = seccion.frases ?? [];
  return html`
    <div class="ticker" aria-hidden="true">
      <div class="ticker-pista">
        ${Serie({ frases })}
        ${Serie({ frases })}
      </div>
    </div>
  `;
}
