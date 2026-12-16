import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublicArticles } from '@/lib/data/articles';
import { getHiloById } from '@/lib/hilos';
import { NewsRow } from '@/components/article/NewsRow';
import { ArticleNewsletterCta } from '@/components/article/ArticleNewsletterCta';
import { SITE_URL } from '@/lib/site-url';

// /hilo/<id> — la página de cada hilo de El Radar (Fase 4, docs/radar.md).
// Deliberadamente no /tema/<id>: /tema ya existe y es la taxonomía fija por
// querystring (?scope=/sport=/vertical=), una cosa distinta.
//
// Un hilo puede existir en data/hilos.json con `activo: false` (se dejó de
// seguir) y su página sigue resolviendo igual — "indescubrible, no
// inalcanzable", el mismo principio que un hub no listado
// (lib/hubs/types.ts): deja de aparecer en El Radar y en el índice de
// /temas-en-seguimiento, pero una nota vieja que enlaza aquí no debe
// romperse. Solo un id que nunca existió da 404.

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const hilo = getHiloById(id);
  if (!hilo) return { title: 'Tema no encontrado', robots: { index: false, follow: false } };
  return {
    title: hilo.nombre,
    description: hilo.descripcion || `Todo lo que Playbook ha publicado sobre ${hilo.nombre}.`,
    alternates: { canonical: `${SITE_URL}/hilo/${encodeURIComponent(hilo.id)}` },
    robots: { index: hilo.activo, follow: true },
  };
}

export default async function HiloPage({ params }: Props) {
  const { id } = await params;
  const hilo = getHiloById(id);
  if (!hilo) notFound();

  const articulos = (await getPublicArticles())
    .filter(a => a.hilo === hilo.id)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

  return (
    <main className="container news-section archive-page" id="hilo-main">
      <header className="section-head">
        <span className="eyebrow">El Radar</span>
        <h1>{hilo.nombre}</h1>
        {hilo.descripcion && <p className="author-role">{hilo.descripcion}</p>}
      </header>

      {articulos.length ? (
        <div className="news-list">
          {articulos.map(a => (
            <NewsRow key={a.id} article={a} heading="h3" />
          ))}
        </div>
      ) : (
        <p className="empty-state">Todavía no hay notas en este hilo.</p>
      )}

      <ArticleNewsletterCta />
    </main>
  );
}
