import { html, signal } from "@elurjs/core";

type NavLink = { href: string; label: string };

export default function MobileNav({ links }: { links: NavLink[] }) {
  const open = signal(false);

  return html`
    <div class="movil-nav">
      <button
        class="nav-toggle"
        type="button"
        aria-label="Abrir menú"
        aria-expanded=${() => String(open.value)}
        @click=${() => (open.value = !open.value)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      ${() =>
        open.value
          ? html`
              <nav class="movil-panel" aria-label="Navegación móvil">
                ${links.map(
                  (link) => html`
                    <a href=${link.href} @click=${() => (open.value = false)}>
                      ${link.label}
                    </a>
                  `
                )}
              </nav>
            `
          : null}
    </div>
  `;
}
