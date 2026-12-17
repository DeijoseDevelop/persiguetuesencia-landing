import { html } from "@elurjs/core";
import { raw } from "@elurjs/kit/content";
import type { Entrada, Seccion } from "../lib/contenido.ts";

function icono(nombre: string) {
  switch (nombre) {
    case "Facebook":
      return html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.4 0-4.05 1.47-4.05 4.17v2.33H7.5V13h2.7v8h3.3z"/></svg>`;
    case "Instagram":
      return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg>`;
    case "Youtube":
      return html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z"/></svg>`;
    case "Linkedin":
      return html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5v12h-4v-12h4zM4.94 2a2.32 2.32 0 1 1 0 4.64 2.32 2.32 0 0 1 0-4.64zm6.56 6.5h3.84v1.71h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.14v6.21h-4v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9v5.6h-4v-12z" transform="translate(0 -0.5) scale(0.9)"/></svg>`;
    case "Tiktok":
      return html`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.36 1.98 1.72 3.44 3.9 3.62v3.02c-1.44.02-2.84-.42-3.9-1.15v6.35c0 4.52-4.42 7.34-8.4 5.4-2.32-1.13-3.77-3.3-3.77-5.64 0-4.16 4.06-6.94 7.97-5.68v3.17c-1.14-.42-2.4-.16-3.23.62-.98.92-1.13 2.44-.34 3.56.9 1.27 2.82 1.37 3.86.21.54-.6.81-1.37.81-2.35V3h3.1z"/></svg>`;
    default:
      return html`<span>${nombre}</span>`;
  }
}

export default function Contacto({ seccion }: { seccion: Entrada<Seccion> }) {
  const imagen = seccion.imagen ?? "/images/contacto-bg.jpg";
  // Las redes se arman desde las claves del frontmatter; las vacías no aparecen.
  const redes = [
    { nombre: "Facebook", href: seccion.facebook },
    { nombre: "Instagram", href: seccion.instagram },
    { nombre: "Youtube", href: seccion.youtubeRed },
    { nombre: "Linkedin", href: seccion.linkedin },
    { nombre: "Tiktok", href: seccion.tiktok },
  ].filter((r): r is { nombre: string; href: string } => Boolean(r.href));

  return html`
    <section class="seccion contacto" id="contacto">
      <img class="contacto-bg" src=${imagen} alt="" loading="lazy" />
      <div class="contenedor">
        <span class="tc tc--fin">TC · FIN</span>
        <h2>${seccion.titulo ?? ""}</h2>
        <hr class="regla" />
        ${raw(seccion.html)}
        <div class="contacto-lista">
          <div class="contacto-item">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>
            <div>
              <small>Teléfono / WhatsApp</small>
              <span>${seccion.telefono ?? ""}</span>
            </div>
          </div>
          <div class="contacto-item">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5z"/></svg>
            <div>
              <small>Base de operaciones</small>
              <span>${seccion.base ?? ""}</span>
            </div>
          </div>
          <div class="contacto-item">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.59l4.24 2.54-.75 1.23L11 13V7h2v5.59z"/></svg>
            <div>
              <small>Horario</small>
              <span>${seccion.horario ?? ""}</span>
            </div>
          </div>
        </div>
        <div class="social">
          ${redes.map(
            (r) => html`
              <a href=${r.href} target="_blank" rel="noopener" aria-label=${r.nombre} title=${r.nombre}>
                ${icono(r.nombre)}
              </a>
            `
          )}
        </div>
      </div>
    </section>
  `;
}
