import { html } from "@elurjs/core";
import type { PageProps } from "@elurjs/kit";
import type { load } from "./page.data.ts";
import Hero from "./components/Hero.ts";
import Ticker from "./components/Ticker.ts";
import SplitSection from "./components/SplitSection.ts";
import SobreMi from "./components/SobreMi.ts";
import Historias from "./components/Historias.ts";
import Proximamente from "./components/Proximamente.ts";
import Emprendedores from "./components/Emprendedores.ts";
import Faq from "./components/Faq.ts";
import CtaBanner from "./components/CtaBanner.ts";
import Testimonios from "./components/Testimonios.ts";
import Contacto from "./components/Contacto.ts";

export default function HomePage({ data }: PageProps<typeof load>) {
  const c = data.contenido;

  return html`
    <main>
      ${Hero({ seccion: c.hero })}
      ${Ticker({ seccion: c.ticker })}
      ${c.splits.map((split) => SplitSection({ seccion: split }))}
      ${SobreMi({ seccion: c.sobreMi })}
      ${Historias({ seccion: c.historiasIntro, historias: c.historias })}
      ${Proximamente({ seccion: c.proximamente })}
      ${Emprendedores({ seccion: c.emprendedoresIntro, economias: c.economias })}
      ${Faq({ seccion: c.faqIntro, faq: c.faq })}
      ${CtaBanner({ seccion: c.ctaBanner })}
      ${Testimonios({ seccion: c.testimoniosIntro, testimonios: c.testimonios })}
      ${Contacto({ seccion: c.contacto })}
    </main>
  `;
}
