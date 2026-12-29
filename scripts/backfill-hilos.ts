// Backfill de hilos (El Radar) para las notas de los últimos 60 días,
// docs/radar-hilos-propuesta.md, Fase 2, punto 4.
//
// WHAT THIS SCRIPT DOES NOT DO: no inventa reglas nuevas. Lee
// data/hilos.json y usa exactamente lib/hilos.ts's asignarHilo() — la misma
// función que usa El Radar en producción — así que lo que este script
// asigna es, por definición, lo que el módulo habría mostrado si la nota ya
// hubiera tenido el campo. Una nota con `hilo` ya puesto a mano no se toca
// (asignarHilo respeta esa prioridad); esto solo llena las que están en
// null.
//
// "Caso dudoso" aquí = hay un empate entre dos o más hilos (el mismo número
// de palabras clave coincide en más de uno) — justo los casos donde una
// regla de título se presta a confusión. Un solo acierto de una palabra
// clave bien elegida (p. ej. "Mundial Femenil 2027") NO es dudoso por sí
// solo: la mayoría de los hilos se definieron deliberadamente con una
// frase distintiva, así que exigir 2+ aciertos marcaría como dudosa casi
// toda nota (visto en el preview de la Fase 1: con ese criterio, 50 de 60
// asignaciones se habrían marcado dudosas sin que ninguna lo fuera
// realmente). Si hay más de 10 empates, el script
// se niega a aplicar y solo imprime la tabla para que alguien la revise
// (punto 4 del prompt original); con --apply-sin-revision se puede forzar.
//
// Uso:
//   POSTGRES_URL=... npx tsx scripts/backfill-hilos.ts --dry-run
//   POSTGRES_URL=... npx tsx scripts/backfill-hilos.ts --apply
//   POSTGRES_URL=... npx tsx scripts/backfill-hilos.ts --apply --apply-sin-revision
//
// Rollback: `update articles set hilo = null where hilo is not null;`
// (o acotarlo con `and date >= '<WINDOW_START>'` si algo ya se fijó a mano
// después y no se quiere tocar).

import { gte, eq } from 'drizzle-orm';
import { db } from '../lib/db/client';
import { articles } from '../lib/db/schema';
import { getHilosActivos, matchScore, asignarHilo } from '../lib/hilos';

const WINDOW_DAYS = 60;
const TODAY = process.env.BACKFILL_TODAY || new Date().toISOString().slice(0, 10);
const DUDOSOS_MAX = 10;

function windowStart(today: string, days: number): string {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

async function main() {
  const apply = process.argv.includes('--apply');
  const forzarDudosos = process.argv.includes('--apply-sin-revision');
  if (!apply && !process.argv.includes('--dry-run')) {
    console.error('Refusing to run: pass --dry-run or --apply explicitly.');
    process.exit(1);
  }

  const from = windowStart(TODAY, WINDOW_DAYS);
  const hilos = getHilosActivos();

  const rows = await db
    .select({
      id: articles.id,
      title: articles.title,
      date: articles.date,
      hilo: articles.hilo,
      tagsScope: articles.tagsScope,
      tagsSport: articles.tagsSport,
      tagsVertical: articles.tagsVertical,
      tagsProperty: articles.tagsProperty,
    })
    .from(articles)
    .where(gte(articles.date, from));

  type Resultado = {
    id: string;
    title: string;
    date: string;
    hiloActual: string | null;
    hiloPropuesto: string | null;
    score: number;
    empatadoCon: string[];
    dudoso: boolean;
  };

  const resultados: Resultado[] = rows.map(row => {
    const scores = hilos.map(h => ({ hilo: h, score: matchScore(row, h) }));
    const max = Math.max(0, ...scores.map(s => s.score));
    const ganadores = scores.filter(s => s.score === max && max > 0).map(s => s.hilo.id);
    const hiloPropuesto = row.hilo ? asignarHilo(row, hilos) : max > 0 ? ganadores[0] : null;
    return {
      id: row.id,
      title: row.title,
      date: row.date,
      hiloActual: row.hilo,
      hiloPropuesto,
      score: max,
      empatadoCon: ganadores,
      dudoso: !row.hilo && max > 0 && ganadores.length > 1,
    };
  });

  const yaAsignadas = resultados.filter(r => r.hiloActual);
  const porAsignar = resultados.filter(r => !r.hiloActual && r.hiloPropuesto);
  const dudosos = porAsignar.filter(r => r.dudoso);
  const sinHilo = resultados.filter(r => !r.hiloActual && !r.hiloPropuesto);

  console.log(`\nVENTANA  ${from} .. ${TODAY}  |  ${rows.length} notas`);
  console.log(`  ya tenían hilo (sin tocar) : ${yaAsignadas.length}`);
  console.log(`  se les asignaría un hilo   : ${porAsignar.length}`);
  console.log(`    de esos, dudosos         : ${dudosos.length}`);
  console.log(`  se quedan sin hilo         : ${sinHilo.length}`);

  console.log(`\nPOR HILO`);
  for (const h of hilos) {
    const n = porAsignar.filter(r => r.hiloPropuesto === h.id).length;
    if (n) console.log(`  ${h.id.padEnd(24)} ${String(n).padStart(3)}  ${h.nombre}`);
  }

  if (dudosos.length) {
    console.log(`\nCASOS DUDOSOS (empate entre hilos) — revisar antes de aplicar`);
    for (const d of dudosos.sort((a, b) => a.date.localeCompare(b.date))) {
      const empate = d.empatadoCon.length > 1 ? ` [empate: ${d.empatadoCon.join(', ')}]` : '';
      console.log(`  ${d.date}  ${d.hiloPropuesto}${empate}\n        ${d.title}`);
    }
  }

  if (!apply) {
    console.log('\n(--dry-run: no se escribió nada.)');
    process.exit(0);
  }

  if (dudosos.length > DUDOSOS_MAX && !forzarDudosos) {
    console.error(
      `\nHay ${dudosos.length} casos dudosos (más de ${DUDOSOS_MAX}). Por el punto 4 del prompt original, ` +
        'me detengo aquí: revisa la tabla de arriba antes de aplicar. Si ya la revisaste y quieres ' +
        'aplicar tal cual, vuelve a correr con --apply-sin-revision.',
    );
    process.exit(1);
  }

  for (const r of porAsignar) {
    await db.update(articles).set({ hilo: r.hiloPropuesto }).where(eq(articles.id, r.id));
  }
  console.log(`\n✓ ${porAsignar.length} notas actualizadas.`);
  process.exit(0);
}

main().catch(err => {
  console.error('backfill-hilos failed:', err);
  process.exit(1);
});
