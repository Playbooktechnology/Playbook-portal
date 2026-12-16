import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicArticles } from '@/lib/data/articles';
import { getHilosActivos, hiloPath, asignarHilo } from '@/lib/hilos';
import { detectarHilosAutomaticos } from '@/lib/radar';
import { ageInDays, mexicoDay } from '@/lib/freshness';
import { SITE_URL } from '@/lib/site-url';

// /radar — el índice de El Radar (corrección 2026-12-16, docs/radar.md;
// antes /temas-en-seguimiento): todos los hilos con notas, ordenados por
// actividad reciente. El que lleva más de 30 días sin una nota nueva pasa
// al bloque "Temas anteriores" en vez de desaparecer.
//
// Los hilos semilla (data/hilos.json) cuentan TODA su historia (son
// categorías editoriales permanentes). Los hilos automáticos (lib/
// radar.ts) solo existen dentro de los últimos 60 días, como pide el
// encargo — son agrupaciones de vida corta, no tiene sentido buscarlas en
// todo el historial del sitio.
const SIN_NOTA_RECIENTE_DESPUES_DE_DIAS = 30;
const VENTANA_AUTOMATICOS_DIAS = 60;

export const metadata: Metadata = {
  title: 'El Radar',
  description: 'Los hilos que Playbook está siguiendo: cada historia de negocio del deporte en curso, con todas sus notas.',
  alternates: { canonical: `${SITE_URL}/radar` },
  robots: { index: true, follow: true },
};

type Fila = { id: string; nombre: string; descripcion: string; count: number; ultima: string | null };

export default async function RadarIndexPage() {
  const today = mexicoDay();
  const todas = await getPublicArticles();
  const hilosActivos = getHilosActivos();

  const semilla: Fila[] = hilosActivos.map(hilo => {
    const notas = todas.filter(a => asignarHilo(a, hilosActivos) === hilo.id);
    const ultima = notas.length ? notas.map(a => a.date).sort().at(-1)! : null;
    return { id: hilo.id, nombre: hilo.nombre, descripcion: hilo.descripcion, count: notas.length, ultima };
  });

  const corte = new Date(`${today}T12:00:00Z`);
  const recientes = todas.filter(a => {
    const age = ageInDays(a.date, corte);
    return age >= 0 && age < VENTANA_AUTOMATICOS_DIAS;
  });
  const sinSemilla = recientes.filter(a => !asignarHilo(a, hilosActivos));
  const { hilos: hilosAuto, asignacion } = detectarHilosAutomaticos(sinSemilla);
  const automaticos: Fila[] = [...hilosAuto.entries()].map(([key, nombre]) => {
    const notas = sinSemilla.filter(a => asignacion.get(a.id) === key);
    const ultima = notas.length ? notas.map(a => a.date).sort().at(-1)! : null;
    return { id: `auto-${key}`, nombre, descripcion: '', count: notas.length, ultima };
  });

  const todosLosHilos = [...semilla, ...automaticos];
  const vigentes = todosLosHilos
    .filter(h => h.ultima && ageInDays(h.ultima, corte) <= SIN_NOTA_RECIENTE_DESPUES_DE_DIAS)
    .sort((a, b) => (b.ultima ?? '').localeCompare(a.ultima ?? ''));
  const anteriores = todosLosHilos
    .filter(h => !vigentes.includes(h))
    .sort((a, b) => (b.ultima ?? '').localeCompare(a.ultima ?? ''));

  const Lista = ({ grupo }: { grupo: Fila[] }) => (
    <ul className="hilos-index-list">
      {grupo.map(h => (
        <li key={h.id} className="hilos-index-item">
          <Link href={hiloPath(h.id)} className="hilos-index-link">
            <span className="hilos-index-name">{h.nombre}</span>
            <span className="hilos-index-count">{h.count} {h.count === 1 ? 'nota' : 'notas'}</span>
          </Link>
          {h.descripcion && <p className="hilos-index-desc">{h.descripcion}</p>}
        </li>
      ))}
    </ul>
  );

  return (
    <main className="container news-section archive-page" id="radar-index-main">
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
