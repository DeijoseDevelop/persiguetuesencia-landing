# Persigue Tu Esencia — Landing

Landing page de [persiguetuesencia.com](https://persiguetuesencia.com) construida con
[Elur Kit](https://github.com/elurjs/elur-kit) (`@elurjs/kit@2.7.0`) sobre
[Elur](https://elur.dev/) (`@elurjs/core@4.1.0`).

Transformada desde el export HTML original de WordPress/Elementor (`index.html`,
conservado en la raíz como referencia) a una arquitectura de componentes Elur con
SSG, islas interactivas y SEO completo.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo
npm run build      # build de producción → dist/
npm run preview    # servir el build de producción
npm run check      # validación del proyecto
npm run typecheck  # typecheck estricto
```

## Deploy en Vercel

El sitio es 100% estático (SSG) — `vercel.json` ya le dice a Vercel exactamente
cómo compilarlo:

- **install**: `bun install` (hay `bun.lock` en el repo)
- **build**: `bun run build` → `elur-kit build`
- **output**: `dist/`
- Los assets hasheados de `/_elur/` se sirven con `Cache-Control: immutable` (1 año).

Pasos: importar el repo en vercel.com → New Project → no hace falta tocar nada,
la configuración se lee del repo. Cada push a `main` (incluidas las ediciones de
contenido desde la web de GitHub) dispara un deploy automático en ~1 minuto.

Notas:

- Si alguna vez falla porque `bun` no está disponible en el build image, cambia
  en `vercel.json` los comandos a `npm install` / `npm run build` — funcionan igual.
- El adapter `@elurjs/kit/adapters/vercel` NO se usa: es para apps con SSR
  serverless, y este sitio es estático puro.
- El dominio `persiguetuesencia.com` se apunta en Vercel → Settings → Domains
  cuando se dé de baja WordPress.

## Contenido editable en markdown

**Todo el texto del sitio vive en `src/content/` como archivos markdown** —
no hay contenido escrito a mano en el código. Quien edite el sitio no necesita
saber programar: lee **GUIA-DE-CONTENIDO.md** (guía para personas no técnicas,
con el flujo de edición desde GitHub y en local).

```text
src/content/
  config.ts            # esquemas zod: el build FALLA si un .md tiene campos mal escritos
  sitio/general.md     # título/descripción SEO globales + copyright
  nav/                 # enlaces del menú (un archivo por enlace, campo `orden`)
  secciones/           # textos fijos de cada bloque de la home (hero, contacto…)
  historias/           # tarjetas de video-historias (agregar = crear un archivo)
  economias/           # tipos de economía de la red
  faq/                 # preguntas frecuentes (pregunta en ficha, respuesta en cuerpo)
  testimonios/         # testimonios
  creditos/            # líneas de créditos del footer
  documental/          # secciones de /emprender-a-tiempo/
  recorrido/           # paradas del mapa del documental
```

Cómo funciona por dentro:

- Los loaders (`page.data.ts` / `layout.data.ts`) leen las colecciones con
  `getCollection`/`getEntry` de `@elurjs/kit/content` y reparten los datos a los
  componentes, que son renderers puros. La capa de acceso es `src/app/lib/contenido.ts`
  (ordena por `orden`, excluye `borrador: true`, renderiza el markdown con `marked`
  y extrae texto plano para las islas).
- El frontmatter es un **subconjunto YAML plano** (nada de objetos anidados ni
  multilínea): escalares y arrays de strings. Los textos largos van en el cuerpo
  markdown. Los comentarios `#` dentro de la ficha se ignoran — se usan como guía.
- **Validación zod estricta** en `src/content/config.ts`: un campo mal escrito
  (ej. `tituulo`) hace fallar el build indicando archivo y campo — el sitio
  publicado nunca queda roto ni a medias.
- **Borrador**: `borrador: true` en cualquier item de lista lo oculta sin borrarlo.
- **Recarga en dev**: `scripts/dev.mjs` (hook de `npm run dev`/`bun dev`) vigila
  `src/content` y ejecuta `elur-kit build` al guardar — el dev server sirve
  `dist/`, así que el cambio aparece al recargar el navegador sin reiniciar nada.

## Estructura del código

```text
src/
  app/
    layout.ts          # shell: header con nav + isla de menú móvil, footer de créditos
    layout.data.ts     # loader compartido: nav/créditos/sitio + headLinks + scripts
    page.ts            # home: compone todas las secciones con datos del loader
    page.data.ts       # loader: lee todas las colecciones de la home + metadata SEO
    lib/contenido.ts   # capa de acceso a colecciones + tipos del contenido
    emprender-a-tiempo/
      page.ts            # página del documental (ficha de película)
      page.data.ts       # loader: colecciones documental/recorrido + SEO
    components/        # secciones de la landing (server-rendered, renderers puros)
      Hero.ts            # hero de póster cinematográfico + video en marco visor
      Ticker.ts          # cinta dorada en movimiento (marquee tipo festival)
      SplitSection.ts    # capítulos imagen+texto (Agua de Oro, Relatos, Humaniza)
      SobreMi.ts         # bio de Denis Castillo (#sobremi)
      Historias.ts       # grid de historias tipo episodios documentales (#historias)
      Proximamente.ts    # documental Emprender a Tiempo
      Emprendedores.ts   # 4 tipos de economía con numerales en outline (#emprendedores)
      Faq.ts             # preguntas frecuentes (acordeón)
      CtaBanner.ts       # banner dorado ¿conoces alguna historia?
      Testimonios.ts     # testimonios
      Contacto.ts        # cierre tipo créditos de cine, "TC · FIN" (#contacto)
  islands/
    MobileNav.ts       # menú móvil (hidratación en load)
    FaqAccordion.ts    # acordeón FAQ (hidratación al ser visible)
public/
  styles.css           # sistema de diseño (negro/dorado, Anton + Montserrat)
  images/              # assets descargados del sitio original
index.html             # export original de WordPress (referencia, no se usa)
elur.config.ts         # configuración del kit (lang es, site)
```

## Concepto de diseño: "la landing montada como un documental"

La página se comporta como una cinta de película, en línea con el negocio
(narrativa documental). Sistema de marca intacto: negro `#000` + dorado `#E2B21D`,
Anton + Montserrat, contenedor 1140px. Sobre esa base:

- **Timecodes de capítulo** (`TC 00:01` → `TC · FIN`) en chips mono tipo burn-in.
- **Hero de póster**: tipografía Anton gigante estilo cartel de cine, con el video
  del documental enmarcardo como visor de cámara (brackets de esquina + indicador REC).
- **Perforaciones de película 35mm** en los bordes de las imágenes y **marca de
  borde vertical** ("edge print") en las secciones oscuras a ≥1280px.
- **Grano de cine** sutil sobre toda la página (SVG noise, `mix-blend-mode`).
- **Ticker dorado** en movimiento continuo, inspirado en marquesinas de festival.
- Ritmo visual alternando secciones papel (blanco) y carbón (negro) como
  cambios de escena; cierre tipo créditos con fondo fotográfico.

### Capa de acabado premium (investigación Awwwards/estudios)

- **Marca colapsable en el header** — arriba el wordmark completo; al hacer scroll
  colapsa al monograma script "Pte" (clase `.scrolled` en `<html>` vía micro-script
  en `layout.data.ts`). Nunca coexisten: la arquitectura de marca prohíbe
  monograma + wordmark juntos, y aquí uno *reemplaza* al otro. El monograma usa
  `logo-script.png` (versión recortada del logo, mejor presencia) y también es la
  firma del footer.
- **Space Mono como capa de metadata** — timecodes, edge print, créditos y datos
  técnicos (convención del cine: A24/NEON usan mono para metadatos).
- **Grado de color unificado** en toda la fotografía (`saturate .84 / contrast
  1.06` + overlay cálido): todas las fotos comparten una misma LUT de colorista.
- **Ken Burns** muy lento en las fotos de capítulos (scale 1 → 1.055, 24s).
- **Footer de créditos finales** — pares rol/nombre en mono+Anton y firma "Pte".
- **Nav con tracking animado** — el letter-spacing se abre al hover.
- **Letterbox 2.39:1** en imágenes seleccionadas de la página del documental.

### Anclas entre páginas y scroll

Los enlaces de sección usan hash puro (`#historias`). En la home los intercepta el
router con scroll suave; en páginas internas un micro-script en `layout.data.ts`
detecta que el target no existe y navega a `/#ancla` con carga completa.

**No usar `scroll-behavior: smooth` global en CSS**: convierte el `scrollTo(0,0)`
de reseteo del router en una animación que el cambio de layout cancela al navegar
entre páginas (la página nueva quedaba a medio scroll). El router ya aplica scroll
suave explícito en las anclas, así que nada se pierde.

## Notas

- Las páginas sin islas no envían JS al cliente; solo `MobileNav` y `FaqAccordion`
  se hidratan (arquitectura de islas). Las respuestas del FAQ pasan a la isla como
  texto plano — no admiten formato markdown (enlaces/negrita) por diseño.
- La sección de testimonios conserva el contenido placeholder del sitio original
  (`Client Name`, texto en inglés): reemplazar editando `src/content/testimonios/`.
- El kit vigila `src/app` y `src/islands` en dev pero no `src/content` ni `public/`:
  por eso existe `scripts/dev.mjs` para el contenido; y si editas solo archivos de
  `public/` (css/imágenes), reinicia el dev server para servir la versión fresca.
