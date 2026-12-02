import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_URL } from '@/lib/site-url';
import { OG_DEFAULTS } from '@/lib/og-image';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import {
  REPORTE_FEMENIL_COVER,
  REPORTE_FEMENIL_PATH,
  REPORTE_FEMENIL_TITLE,
  isBeforeLaunch,
} from '@/lib/reporte-femenil';

// /reportes/futbol-femenil — página de descarga del reporte con ISAC (ITAM).
// El reporte se entrega por el correo de bienvenida de Substack: el
// formulario es el mismo NewsletterForm del resto del sitio, no un
// formulario propio. Fuera del sitemap a propósito.

const DESCRIPTION = 'Quién es el fan, qué lo mueve y dónde hay espacio para las marcas.';

// generateMetadata y no `metadata`: el noindex depende de la hora del
// request (el segmento (public) es force-dynamic), así que se levanta solo
// al llegar el lanzamiento, sin redesplegar.
export function generateMetadata(): Metadata {
  const image = {
    url: REPORTE_FEMENIL_COVER,
    width: 1920,
    height: 1080,
    alt: `Portada del reporte ${REPORTE_FEMENIL_TITLE}`,
  };
  return {
    title: REPORTE_FEMENIL_TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${SITE_URL}${REPORTE_FEMENIL_PATH}` },
    robots: isBeforeLaunch() ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      ...OG_DEFAULTS,
      type: 'website',
      url: `${SITE_URL}${REPORTE_FEMENIL_PATH}`,
      title: REPORTE_FEMENIL_TITLE,
      description: DESCRIPTION,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: REPORTE_FEMENIL_TITLE,
      description: DESCRIPTION,
      images: [image.url],
    },
  };
}

const AUDIENCES = [
  {
    title: 'Si diriges marketing en una marca',
    body: 'En qué clubes ya hay una empresa de tu categoría y en cuáles no, quién lidera cada sector y qué se puede comprar aparte del paquete del varonil.',
  },
  {
    title: 'Si vendes patrocinios en un club o en la Liga',
    body: 'Qué clubes ya venden el uniforme femenil por separado, a qué marcas, y qué sectores todavía no tienen patrocinador en tu equipo.',
  },
  {
    title: 'Si armas propuestas en una agencia',
    body: 'El mapa de marcas de cada club y cuatro perfiles de público con su lectura comercial, para sustentar tu siguiente recomendación.',
  },
];

const QUESTIONS = [
  '¿En cuántos clubes ya hay una marca de tu categoría, y en cuáles no hay ninguna?',
  '¿Qué clubes ya venden el uniforme femenil aparte del varonil, y a qué marcas?',
  '¿Qué pesa más en el fan frente a un patrocinador: seguir al equipo o seguir a la jugadora?',
  '¿Quién es el no fan que sí vale la pena buscar, y cuál no?',
  '¿Qué sectores patrocinan fútbol femenil en Brasil y casi no aparecen en México?',
  '¿En qué red responde mejor el fan a las marcas?',
];

const CONTENTS = [
  {
    title: 'El mapa comercial',
    items: [
      'Los patrocinadores de los 18 clubes de la Liga Femenil BBVA, sector por sector.',
      'El uniforme femenil comparado con el varonil, posición por posición.',
      'Brasil como referencia.',
    ],
  },
  {
    title: 'El público',
    items: [
      'Quién es el fan, cómo consume y qué lo mueve.',
      'El no fan: cuándo vale la pena invertir.',
      'Cómo responde el fan a los patrocinadores.',
      'Cuatro perfiles de público con su lectura comercial.',
    ],
  },
  {
    title: 'Qué puede hacer cada parte',
    items: ['Recomendaciones separadas para clubes, marcas, agencias y la Liga.'],
  },
  {
    title: 'Anexos y metodología',
    items: [
      'Las marcas registradas de cada club.',
      'El uniforme femenil y el varonil, club por club.',
      'Brasileirão Feminino A1.',
      'Cómo se construyó cada cifra.',
    ],
  },
];

const CONTACT_EMAIL = 'hola@playbook.la';

export default function ReporteFutbolFemenilPage() {
  return (
    <main className="rf-page" id="reporte-futbol-femenil">
      <header className="rf-hero">
        <div className="container rf-hero-grid">
          <div className="rf-hero-copy">
            <nav className="rf-crumbs" aria-label="Migas de pan">
              <span>Reportes</span>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Fútbol femenil</span>
            </nav>
            <p className="rf-kicker">PLAYBOOK INTELLIGENCE × ISAC (ITAM) · DICIEMBRE 2026</p>
            <h1 className="rf-title">{REPORTE_FEMENIL_TITLE}</h1>
            <p className="rf-lede">
              Quién es el fan, qué lo mueve y dónde hay espacio para las marcas. Una guía comercial de la
              Liga Femenil BBVA para marcas, clubes, agencias y la Liga.
            </p>

            <div className="rf-formbox" id="recibir-reporte">
              <NewsletterForm
                placement="reporte"
                formClassName="rf-form"
                action="https://playbookmedia.substack.com/"
                emailId="rf-email"
                emailLabel="Deja tu correo y te llega el reporte"
                placeholder="nombre@empresa.com"
                showLabel
                buttonLabel="Recibir el reporte"
                successMessage="Te abrimos Substack para confirmar tu suscripción."
              />
              <p className="rf-note">
                Te abrimos Substack para confirmar tu suscripción a Playbook. El reporte llega en el correo
                de bienvenida.
              </p>
              <hr className="rf-sep" />
              <p className="rf-note">¿Ya estás suscrito? Lo tienes en el correo del miércoles 2 de diciembre.</p>
              <p className="rf-spec">PDF · 46 páginas · incluye metodología y anexos club por club</p>
            </div>
          </div>

          <div className="rf-hero-cover">
            <Image
              src={REPORTE_FEMENIL_COVER}
              alt={`Portada del reporte ${REPORTE_FEMENIL_TITLE}`}
              width={1920}
              height={1080}
              priority
              sizes="(max-width: 860px) 100vw, 560px"
            />
          </div>
        </div>
      </header>

      <section className="rf-audience" aria-labelledby="rf-audience-title">
        <div className="container">
          <h2 className="rf-h2" id="rf-audience-title">Para quién es</h2>
          <p className="rf-sub">Lo hicimos pensando en quien prepara, recomienda o decide un patrocinio.</p>
          <div className="rf-cards rf-cards-3">
            {AUDIENCES.map(a => (
              <article className="rf-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rf-questions container" aria-labelledby="rf-questions-title">
        <h2 className="rf-h2" id="rf-questions-title">Preguntas que responde</h2>
        <ul className="rf-qlist">
          {QUESTIONS.map(q => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </section>

      <section className="rf-contents container" aria-labelledby="rf-contents-title">
        <h2 className="rf-h2" id="rf-contents-title">Qué incluye</h2>
        <div className="rf-cards rf-cards-4">
          {CONTENTS.map(c => (
            <article className="rf-card rf-card-outline" key={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.items.map(i => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="rf-band" aria-labelledby="rf-band-title">
        <div className="container rf-band-inner">
          <div>
            <h2 className="rf-band-title" id="rf-band-title">¿Armas un patrocinio para 2027?</h2>
            <p>Empieza por el mapa. Deja tu correo y te llega.</p>
          </div>
          <a className="btn" href="#recibir-reporte">Recibir el reporte</a>
        </div>
      </section>

      <section className="rf-foot container" aria-label="Sobre el reporte">
        <div>
          <h2>Cómo citar este reporte</h2>
          <p>
            Playbook Intelligence e ISAC (2026). <em>{REPORTE_FEMENIL_TITLE}</em>.
            playbook.la/reportes/futbol-femenil
          </p>
        </div>
        <div>
          <h2>¿Quieres una lectura para tu marca o tu club?</h2>
          <p>
            Escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div>
          <h2>Más reportes</h2>
          <p>Aquí vivirán los siguientes reportes de Playbook Intelligence.</p>
        </div>
      </section>
    </main>
  );
}
