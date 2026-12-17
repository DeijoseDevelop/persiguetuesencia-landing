/*
 * Capa de acceso al contenido editorial.
 * Lee las colecciones de src/content/ y las prepara para los componentes:
 *   - orden:      por el campo `orden` del frontmatter
 *   - borrador:   entradas con `borrador: true` quedan fuera
 *   - html:       cuerpo markdown renderizado (para secciones)
 *   - texto:      cuerpo como texto plano (para islas, donde no hay formato)
 */
import {
  getCollection,
  getEntry,
  renderEntryHTML,
} from "@elurjs/kit/content";

export type EntradaBase = {
  orden?: number;
  borrador?: boolean;
};

/** Entrada de contenido ya preparada para renderizar. */
export type Entrada<T> = T & {
  slug: string;
  /** Cuerpo markdown renderizado a HTML (inyectar con raw()). */
  html: string;
  /** Cuerpo como texto plano de un solo párrafo. */
  texto: string;
};

function textoPlano(body: string): string {
  return body.replace(/\s+/g, " ").trim();
}

/** Lista una colección ordenada por `orden`, sin borradores, con el cuerpo renderizado. */
export async function cargarLista<T>(
  coleccion: string
): Promise<Entrada<T>[]> {
  const entradas = await getCollection<T & EntradaBase>(coleccion);
  const visibles = entradas
    .filter((e) => !e.data.borrador)
    .sort((a, b) => (a.data.orden ?? 99) - (b.data.orden ?? 99));
  return Promise.all(
    visibles.map(async (e) => ({
      ...(e.data as T),
      slug: e.slug,
      html: await renderEntryHTML(e),
      texto: textoPlano(e.body),
    }))
  );
}

/** Carga una entrada única por slug. Falla en build si no existe: mejor un error claro que una sección vacía en producción. */
export async function cargarEntrada<T>(
  coleccion: string,
  slug: string
): Promise<Entrada<T>> {
  const e = await getEntry<T & EntradaBase>(coleccion, slug);
  if (!e) {
    throw new Error(
      `[contenido] Falta el archivo src/content/${coleccion}/${slug}.md — la página no puede construirse sin él.`
    );
  }
  return {
    ...(e.data as T),
    slug: e.slug,
    html: await renderEntryHTML(e),
    texto: textoPlano(e.body),
  };
}

/* ── Tipos del contenido editorial (espejo de los esquemas zod) ── */

export type SitioGeneral = {
  titulo: string;
  descripcion: string;
  copyright: string;
};

export type NavItem = {
  orden: number;
  label: string;
  href: string;
};

export type Seccion = {
  titulo?: string;
  subtitulo?: string;
  kicker?: string;
  cita?: string;
  imagen?: string;
  imagenAlt?: string;
  ctaTexto?: string;
  ctaHref?: string;
  cta2Texto?: string;
  cta2Href?: string;
  youtube?: string;
  lugar?: string;
  frases?: string[];
  telefono?: string;
  base?: string;
  horario?: string;
  facebook?: string;
  instagram?: string;
  youtubeRed?: string;
  linkedin?: string;
  tiktok?: string;
  tc?: string;
  tema?: "papel" | "negra" | "carbon" | "humo";
  invertida?: boolean;
  bordeFilm?: boolean;
  textoBordeFilm?: string;
};

export type HistoriaItem = {
  orden: number;
  ep: string;
  titulo: string;
  imagen: string;
  video: string;
};

export type EconomiaItem = {
  orden: number;
  titulo: string;
};

export type FaqItemData = {
  orden: number;
  pregunta: string;
};

export type TestimonioItem = {
  orden: number;
  autor: string;
  foto?: string;
};

export type CreditoItem = {
  orden: number;
  rol: string;
  nombre: string;
};

export type DocumentalSeccion = {
  titulo?: string;
  tagline?: string;
  kicker?: string;
  genero?: string;
  meta?: string[];
  estado?: string;
  tc?: string;
  intro?: string;
  imagen?: string;
  imagenAlt?: string;
  ctaTexto?: string;
  ctaHref?: string;
  cta2Texto?: string;
  cta2Href?: string;
  textoBordeFilm?: string;
  seoTitulo?: string;
  seoDescripcion?: string;
};

export type RecorridoItem = {
  orden: number;
  lugar: string;
  detalle: string;
};
