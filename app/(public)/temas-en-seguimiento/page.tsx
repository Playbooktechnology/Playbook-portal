import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicArticles } from '@/lib/data/articles';
import { getHilosActivos, hiloPath } from '@/lib/hilos';
import { ageInDays, mexicoDay } from '@/lib/freshness';
import { SITE_URL } from '@/lib/site-url';

// /temas-en-seguimiento — el índice de El Radar (Fase 4, docs/radar.md):
// todos los hilos activos, ordenados por actividad reciente. El que lleva
// más de 30 días sin una nota nueva pasa al bloque "Temas anteriores" en
// vez de desaparecer — un hilo no se borra solo porque la noticia se
// enfrió, igual que un acuerdo viejo del Marcador seguía en /marcador.
const SIN_NOTA_RECIENTE_DESPUES_DE_DIAS = 30;

export const metadata: Metadata = {
  title: 'Temas en seguimiento',
  description: 'Los hilos que Playbook está siguiendo: cada historia de negocio del deporte en curso, con todas sus notas.',
  alternates: { canonical: `${SITE_URL}/temas-en-seguimiento` },
  robots: { index: true, follow: true },
};

export default async function TemasEnSeguimientoPage() {
  const today = mexicoDay();
  const articulos = await getPublicArticles();
  const hilos = getHilosActivos().map(hilo => {
    const notas = articulos.filter(a => a.hilo === hilo.id);
    const ultima = notas.length ? notas.map(a => a.date).sort().at(-1)! : null;
    return { hilo, count: notas.length, ultima };
  });

  const vigentes = hilos
    .filter(h => h.ultima && ageInDays(h.ultima, new Date(`${today}T12:00:00Z`)) <= SIN_NOTA_RECIENTE_DESPUES_DE_DIAS)
    .sort((a, b) => (b.ultima ?? '').localeCompare(a.ultima ?? ''));
  const anteriores = hilos
    .filter(h => !vigentes.includes(h))
    .sort((a, b) => (b.ultima ?? '').localeCompare(a.ultima ?? ''));

  const Lista = ({ grupo }: { grupo: typeof hilos }) => (
    <ul className="hilos-index-list">
      {grupo.map(({ hilo, count }) => (
        <li key={hilo.id} className="hilos-index-item">
          <Link href={hiloPath(hilo.id)} className="hilos-index-link">
            <span className="hilos-index-name">{hilo.nombre}</span>
            <span className="hilos-index-count">{count} {count === 1 ? 'nota' : 'notas'}</span>
          </Link>
          {hilo.descripcion && <p className="hilos-index-desc">{hilo.descripcion}</p>}
        </li>
      ))}
    </ul>
  );

  return (
    <main className="container news-section archive-page" id="temas-seguimiento-main">
      <header className="section-head">
        <span className="eyebrow">El Radar</span>
        <h1>Temas en seguimiento</h1>
      </header>

      {vigentes.length ? (
        <Lista grupo={vigentes} />
      ) : (
        <p className="empty-state">Ningún hilo tiene actividad reciente ahora mismo.</p>
      )}

      {anteriores.length > 0 && (
        <section aria-labelledby="temas-anteriores-title" style={{ marginTop: 32 }}>
          <div className="section-head">
            <h2 id="temas-anteriores-title">Temas anteriores</h2>
          </div>
          <Lista grupo={anteriores} />
        </section>
      )}
    </main>
  );
}
