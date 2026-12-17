import { defineCollection } from "@elurjs/kit/content";
import { z } from "zod";

/*
 * Esquemas de validación del contenido.
 * Si un archivo .md tiene un campo faltante o mal escrito, el build falla
 * con un error que indica exactamente qué archivo y qué campo revisar.
 * Así el sitio publicado nunca queda a medias: o sale bien, o no sale.
 */

// Orden de aparición + bandera de borrador, comunes a las listas.
const base = {
  orden: z.number().int(),
  borrador: z.boolean().optional(),
};

export const collections = {
  // Ajustes globales del sitio (un solo archivo: general.md)
  sitio: defineCollection({
    schema: z.strictObject({
      titulo: z.string(),
      descripcion: z.string(),
      copyright: z.string(),
    }),
  }),

  // Enlaces del menú de navegación
  nav: defineCollection({
    schema: z.strictObject({
      ...base,
      label: z.string(),
      href: z.string(),
    }),
  }),

  // Textos fijos de cada bloque/sección de la página de inicio
  secciones: defineCollection({
    schema: z.strictObject({
      titulo: z.string().optional(),
      subtitulo: z.string().optional(),
      kicker: z.string().optional(),
      cita: z.string().optional(),
      imagen: z.string().optional(),
      imagenAlt: z.string().optional(),
      ctaTexto: z.string().optional(),
      ctaHref: z.string().optional(),
      cta2Texto: z.string().optional(),
      cta2Href: z.string().optional(),
      youtube: z.string().optional(),
      lugar: z.string().optional(),
      frases: z.array(z.string()).optional(),
      telefono: z.string().optional(),
      base: z.string().optional(),
      horario: z.string().optional(),
      facebook: z.string().optional(),
      instagram: z.string().optional(),
      youtubeRed: z.string().optional(),
      linkedin: z.string().optional(),
      tiktok: z.string().optional(),
      // Campos de diseño (avanzados): controlan la maquetación del bloque
      tc: z.string().optional(),
      tema: z.enum(["papel", "negra", "carbon", "humo"]).optional(),
      invertida: z.boolean().optional(),
      bordeFilm: z.boolean().optional(),
      textoBordeFilm: z.string().optional(),
    }),
  }),

  // Tarjetas de video-historias
  historias: defineCollection({
    schema: z.strictObject({
      ...base,
      ep: z.string(),
      titulo: z.string(),
      imagen: z.string(),
      video: z.string(),
    }),
  }),

  // Tipos de economía de la red de emprendedores
  economias: defineCollection({
    schema: z.strictObject({
      ...base,
      titulo: z.string(),
    }),
  }),

  // Preguntas frecuentes (pregunta en frontmatter, respuesta en el cuerpo)
  faq: defineCollection({
    schema: z.strictObject({
      ...base,
      pregunta: z.string(),
    }),
  }),

  // Testimonios (autor en frontmatter, cita en el cuerpo)
  testimonios: defineCollection({
    schema: z.strictObject({
      ...base,
      autor: z.string(),
      foto: z.string().optional(),
    }),
  }),

  // Líneas de créditos del pie de página
  creditos: defineCollection({
    schema: z.strictObject({
      ...base,
      rol: z.string(),
      nombre: z.string(),
    }),
  }),

  // Secciones de la página del documental /emprender-a-tiempo/
  documental: defineCollection({
    schema: z.strictObject({
      titulo: z.string().optional(),
      tagline: z.string().optional(),
      kicker: z.string().optional(),
      genero: z.string().optional(),
      meta: z.array(z.string()).optional(),
      estado: z.string().optional(),
      tc: z.string().optional(),
      intro: z.string().optional(),
      imagen: z.string().optional(),
      imagenAlt: z.string().optional(),
      ctaTexto: z.string().optional(),
      ctaHref: z.string().optional(),
      cta2Texto: z.string().optional(),
      cta2Href: z.string().optional(),
      textoBordeFilm: z.string().optional(),
      seoTitulo: z.string().optional(),
      seoDescripcion: z.string().optional(),
    }),
  }),

  // Paradas del recorrido del documental
  recorrido: defineCollection({
    schema: z.strictObject({
      ...base,
      lugar: z.string(),
      detalle: z.string(),
    }),
  }),
};
