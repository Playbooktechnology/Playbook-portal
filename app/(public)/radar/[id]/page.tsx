import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublicArticles } from '@/lib/data/articles';
import { getHiloById, getHilosActivos, asignarHilo } from '@/lib/hilos';
import { detectarHilosAutomaticos } from '@/lib/radar';
import { NewsRow } from '@/components/article/NewsRow';
import { ArticleNewsletterCta } from '@/components/article/ArticleNewsletterCta';
import { SITE_URL } from '@/lib/site-url';

// /radar/<id> — la página de cada hilo de El Radar (corrección 2026-12-16,
// docs/radar.md; antes /hilo/<id>). Deliberadamente no /tema/<id>: /tema ya
// existe y es la taxonomía fija por querystring (?scope=/sport=/vertical=),
// una cosa distinta.
//
// El hilo de cada nota se calcula EN VIVO (lib/hilos.ts's asignarHilo), no
// se lee de un campo ya escrito en la base de datos — ver la nota en
// lib/radar.ts sobre por qué se cambió ese diseño. Un id puede ser:
//   - el id de un hilo semilla (data/hilos.json), activo o no — un hilo
//     con `activo:false` sigue resolviendo (no inalcanzable, solo deja de
//     aparecer en El Radar y en /radar), solo un id que nunca existió da
//     404.
//   - un id automático (`auto-<entidad>`, ver lib/radar.ts): no tiene una
//     entrada fija en data/hilos.json, así que se recalcula sobre TODAS
//     las notas públicas cada vez que se visita esta página. Por su
//     naturaleza puede dejar de existir de un día a otro si la entidad
//     deja de repetirse — en ese caso la página no da 404 (el id seguía
//     siendo válido como concepto), muestra el estado vacío.

type Props = { params: Promise<{ id: string }> };

async function resolverHilo(id: string) {
  const semilla = getHiloById(id);
  if (semilla) return { nombre: semilla.nombre, descripcion: semilla.descripcion, activo: semilla.activo, esAutomatico: false };
  if (!id.startsWith('auto-')) return null;

  const articulos = await getPublicArticles();
  const hilosActivos = getHilosActivos();
  const sinSemilla = articulos.filter(a => !asignarHilo(a, hilosActivos));
  const { hilos } = detectarHilosAutomaticos(sinSemilla);
  const key = id.slice('auto-'.length);
  const nombre = hilos.get(key);
  if (!nombre) return null;
  return { nombre, descripcion: '', activo: true, esAutomatico: true };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const hilo = await resolverHilo(id);
  if (!hilo) return { title: 'Tema no encontrado', robots: { index: false, follow: false } };
  return {
    title: hilo.nombre,
    description: hilo.descripcion || `Todo lo que Playbook ha publicado sobre ${hilo.nombre}.`,
    alternates: { canonical: `${SITE_URL}/radar/${encodeURIComponent(id)}` },
    // Un hilo automático nunca se indexa: es una agrupación de vida corta,
    // no una página pensada para durar en resultados de búsqueda.
    robots: { index: hilo.activo && !hilo.esAutomatico, follow: true },
  };
}

export default async function RadarHiloPage({ params }: Props) {
  const { id } = await params;
  const hilo = await resolverHilo(id);
  if (!hilo) notFound();

  const hilosActivos = getHilosActivos();
  const todas = await getPublicArticles();
  let articulos;
  if (hilo.esAutomatico) {
    const sinSemilla = todas.filter(a => !asignarHilo(a, hilosActivos));
    const { asignacion } = detectarHilosAutomaticos(sinSemilla);
    const key = id.slice('auto-'.length);
    articulos = sinSemilla.filter(a => asignacion.get(a.id) === key);
  } else {
    articulos = todas.filter(a => asignarHilo(a, hilosActivos) === id);
  }
  articulos = articulos.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

  return (
    <main className="container news-section archive-page" id="radar-hilo-main">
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
