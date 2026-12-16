// Validates data/hilos.json (El Radar) against lib/hilos.ts. Runs before
// every build; a bad hilo fails the deploy with one line per problem,
// naming el hilo y el campo. No valida las notas publicadas — eso pasa en
// tiempo de render (lib/hilos.ts's validateArticleHilo), porque esta base
// de hilos no tiene acceso a la base de datos y una nota con un hilo
// desconocido es, por diseño, una advertencia, no un error que detenga el
// build (docs/radar-hilos-propuesta.md, Fase 2, punto 5).
//
//   npx tsx scripts/validate-hilos.ts [ruta]   (default: data/hilos.json)
import { readFileSync } from 'node:fs';
import { validateHilos } from '../lib/hilos';

const path = process.argv[2] ?? 'data/hilos.json';

let data: unknown;
try {
  data = JSON.parse(readFileSync(path, 'utf8'));
} catch (err) {
  console.error(`\n✗ El Radar: no se pudo leer ${path}\n  ${(err as Error).message}\n`);
  process.exit(1);
}

const { hilos, errores } = validateHilos(data);
if (errores.length) {
  console.error(`\n✗ El Radar: ${errores.length} ${errores.length === 1 ? 'problema' : 'problemas'} en ${path}\n`);
  for (const e of errores) console.error(`  - ${e}`);
  console.error('\nCorrige el archivo y vuelve a intentar. El formato está en lib/hilos.ts.\n');
  process.exit(1);
}
console.log(`✓ El Radar: ${hilos.length} hilos válidos en ${path} (${hilos.filter(h => h.activo).length} activos)`);
