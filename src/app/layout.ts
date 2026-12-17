import { html } from "@elurjs/core";
import { island, type LayoutProps } from "@elurjs/kit";
import MobileNav from "../islands/MobileNav.ts";
import type { CreditoItem, NavItem, SitioGeneral } from "./lib/contenido.ts";

type LayoutData = {
  sitio: SitioGeneral;
  nav: NavItem[];
  creditos: CreditoItem[];
};

export default function Layout({ children, data }: LayoutProps) {
  const { sitio, nav, creditos } = (data ?? {}) as Partial<LayoutData>;
  const links = nav ?? [];
  const lineas = creditos ?? [];

  return html`
    <header class="site-header">
      <div class="contenedor">
        <a class="brand" href="/" aria-label="Persigue Tu Esencia — Inicio">
          <span class="brand-word" aria-hidden="true">Persigue <em>Tu</em> Esencia</span>
          <img class="brand-mark" src="/images/logo-script.png" alt="" width="64" height="38" aria-hidden="true" />
        </a>
        <nav class="nav-desktop" aria-label="Navegación principal">
          ${links.map(
            (link) => html`<a href=${link.href}>${link.label}</a>`
          )}
        </nav>
        ${island("MobileNav", MobileNav, { links }, "load")}
      </div>
    </header>

    ${children}

    <footer class="site-footer">
      <div class="contenedor">
        <div class="creditos">
          ${lineas.map(
            (c) => html`
              <p class="credito-linea">
                <span class="credito-rol">${c.rol}</span>
                <span class="credito-nombre">${c.nombre}</span>
              </p>
            `
          )}
        </div>
        <img class="firma" src="/images/logo-script.png" alt="Pte — Persigue Tu Esencia" width="108" height="64" />
        <p class="copyright">${sitio?.copyright ?? ""}</p>
      </div>
    </footer>
  `;
}
