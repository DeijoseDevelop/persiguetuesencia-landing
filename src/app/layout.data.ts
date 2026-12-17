import {
  cargarEntrada,
  cargarLista,
  type CreditoItem,
  type NavItem,
  type SitioGeneral,
} from "./lib/contenido.ts";

export const load = async () => {
  const [sitio, nav, creditos] = await Promise.all([
    cargarEntrada<SitioGeneral>("sitio", "general"),
    cargarLista<NavItem>("nav"),
    cargarLista<CreditoItem>("creditos"),
  ]);

  return {
    sitio,
    nav,
    creditos,
    headLinks: [
      '<link rel="icon" type="image/png" href="/images/favicon.png" />',
      '<link rel="preconnect" href="https://fonts.googleapis.com" />',
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" />',
      '<link rel="stylesheet" href="/styles.css" />',
    ],
    headScripts: [
      // Anclas de sección: en home las maneja el router con scroll suave;
      // en páginas internas el target no existe → navegación completa a /#ancla.
      `<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!id||document.getElementById(id))return;e.preventDefault();location.assign('/'+a.getAttribute('href'));},true);</script>`,
      // Marca colapsable: arriba el wordmark completo; al hacer scroll,
      // la clase .scrolled en <html> lo transiciona al monograma "Pte".
      `<script>(function(){var u=function(){document.documentElement.classList.toggle('scrolled',window.scrollY>60)};window.addEventListener('scroll',u,{passive:true});document.addEventListener('elur:rendered',u);u();})();</script>`,
    ],
  };
};
