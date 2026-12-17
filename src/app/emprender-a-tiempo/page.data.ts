import {
  cargarEntrada,
  cargarLista,
  type DocumentalSeccion,
  type RecorridoItem,
} from "../lib/contenido.ts";

export const load = async () => {
  const [portada, sinopsis, recorridoIntro, primeraPersona, cierre, recorrido] =
    await Promise.all([
      cargarEntrada<DocumentalSeccion>("documental", "portada"),
      cargarEntrada<DocumentalSeccion>("documental", "sinopsis"),
      cargarEntrada<DocumentalSeccion>("documental", "recorrido"),
      cargarEntrada<DocumentalSeccion>("documental", "primera-persona"),
      cargarEntrada<DocumentalSeccion>("documental", "cierre"),
      cargarLista<RecorridoItem>("recorrido"),
    ]);

  const seoTitulo = portada.seoTitulo ?? "Emprender a Tiempo — Serie documental";
  const seoDescripcion = portada.seoDescripcion ?? "";

  return {
    contenido: { portada, sinopsis, recorridoIntro, primeraPersona, cierre, recorrido },
    title: `${seoTitulo} · Persigue Tu Esencia`,
    metadata: {
      title: seoTitulo,
      description: seoDescripcion,
      canonical: "https://persiguetuesencia.com/emprender-a-tiempo/",
      robots: "index, follow",
      openGraph: {
        type: "website",
        title: seoTitulo,
        description:
          "Un viaje por las raíces del emprendimiento auténtico en Colombia. Diez emprendedores, cinco regiones, una esencia.",
        url: "https://persiguetuesencia.com/emprender-a-tiempo/",
        image: "https://persiguetuesencia.com/images/emprender-poster.jpg",
        siteName: "persiguetuesencia.com",
        locale: "es_CO",
      },
      twitter: {
        card: "summary_large_image",
        title: seoTitulo,
        description: seoDescripcion,
        image: "https://persiguetuesencia.com/images/emprender-poster.jpg",
      },
    },
  };
};
