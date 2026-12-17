import { html, signal } from "@elurjs/core";

type FaqItem = { q: string; a: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const openIndex = signal(-1);

  return html`
    <div class="faq-list">
      ${items.map(
        (item, i) => html`
          <div class="faq-item">
            <button
              class="faq-q"
              type="button"
              aria-expanded=${() => String(openIndex.value === i)}
              @click=${() => (openIndex.value = openIndex.value === i ? -1 : i)}
            >
              <span>${item.q}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            ${() =>
              openIndex.value === i
                ? html`<div class="faq-a"><p>${item.a}</p></div>`
                : null}
          </div>
        `
      )}
    </div>
  `;
}
