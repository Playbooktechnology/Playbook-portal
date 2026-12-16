// El Radar (Fase 7, docs/radar.md): verificación de la lógica pura contra
// datos sintéticos y un reloj simulado, mismo patrón que
// scripts/test-frescura.ts. No depende de la base de datos — por eso puede
// correr en cualquier sesión, incluidas las que no tienen POSTGRES_URL.
//
//   npm run test:radar
import assert from 'node:assert/strict';
import {
  RADAR_MAX_HILOS,
  barraPct,
  contarHilos,
  esNuevo,
  necesitaRespaldo,
  radarEstaEnRespaldo,
  seleccionarHilos,
  truncarTitular,
  type RadarArticle,
} from '../lib/radar';
import { asignarHilo, matchScore, type Hilo } from '../lib/hilos';

let failed = 0;
function check(name: string, fn: () => void) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (err) {
    failed++;
    console.log(`FAIL ${name}\n     ${(err as Error).message}`);
  }
}

function hilo(id: string, over: Partial<Hilo> = {}): Hilo {
  return {
    id,
    nombre: id,
    descripcion: '',
    reglas: { etiquetas: [], palabras_titulo: [id] },
    exclusiones: { palabras_titulo: [] },
    activo: true,
    ...over,
  };
}
function nota(id: string, date: string, hiloId: string | null, title = id): RadarArticle {
  return { id, title, date, hilo: hiloId };
}

const HOY = '2026-12-16';

// ——— 4 hilos con conteos correctos, orden por conteo y luego por nota más reciente
const hilos4 = [hilo('a'), hilo('b'), hilo('c'), hilo('d'), hilo('e')];
const articulos4: RadarArticle[] = [
  // a: 5 notas en ventana (gana por conteo)
  ...['2026-12-16', '2026-12-15', '2026-12-10', '2026-12-05', '2026-12-03'].map((d, i) => nota(`a${i}`, d, 'a')),
  // b: 4 notas, la última más vieja que la de c → desempate por fecha cuando empaten en conteo con otro de 4
  ...['2026-12-10', '2026-12-08', '2026-12-04', '2026-12-03'].map((d, i) => nota(`b${i}`, d, 'b')),
  // c: también 4 notas, pero la última es más reciente que la de b → c va antes de b
  ...['2026-12-14', '2026-12-08', '2026-12-04', '2026-12-03'].map((d, i) => nota(`c${i}`, d, 'c')),
  // d: 3 notas, justo el mínimo para entrar sin respaldo
  ...['2026-12-12', '2026-12-11', '2026-12-10'].map((d, i) => nota(`d${i}`, d, 'd')),
  // e: 3 notas pero fuera de la ventana de 14 días (no debería contar)
  ...['2026-11-01', '2026-11-02', '2026-11-03'].map((d, i) => nota(`e${i}`, d, 'e')),
];
check('contarHilos: ignora notas fuera de la ventana de 14 días', () => {
  const conteos = contarHilos(articulos4, hilos4, HOY);
  assert.equal(conteos.find(c => c.hilo.id === 'e'), undefined);
});
check('contarHilos: cuenta bien y ubica la nota más reciente de cada hilo', () => {
  const conteos = contarHilos(articulos4, hilos4, HOY);
  const porId = Object.fromEntries(conteos.map(c => [c.hilo.id, c]));
  assert.equal(porId.a.count, 5);
  assert.equal(porId.a.ultimo.date, '2026-12-16');
  assert.equal(porId.d.count, 3);
});
check('seleccionarHilos: con 4+ hilos de 3+ notas, entran los 4 con más actividad, orden conteo y luego recencia', () => {
  const seleccion = seleccionarHilos(contarHilos(articulos4, hilos4, HOY), RADAR_MAX_HILOS);
  assert.deepEqual(seleccion.map(s => s.hilo.id), ['a', 'c', 'b', 'd']);
  assert.equal(necesitaRespaldo(seleccion), false);
});

// ——— Solo 2 hilos con 3+, se completa con hilos de 2 notas
const hilos2fuertes = [hilo('f'), hilo('g'), hilo('h'), hilo('i')];
const articulosMixtos: RadarArticle[] = [
  ...['2026-12-16', '2026-12-15', '2026-12-14'].map((d, i) => nota(`f${i}`, d, 'f')),
  ...['2026-12-10', '2026-12-09', '2026-12-08'].map((d, i) => nota(`g${i}`, d, 'g')),
  ...['2026-12-12', '2026-12-11'].map((d, i) => nota(`h${i}`, d, 'h')), // 2 notas
  ...['2026-12-13', '2026-12-05'].map((d, i) => nota(`i${i}`, d, 'i')), // 2 notas, más reciente que h
  ...['2026-12-01'].map((d, i) => nota(`j${i}`, d, 'j')), // 1 nota: nunca debe entrar
];
check('seleccionarHilos: con solo 2 hilos de 3+, se completa con hilos de 2 (nunca de 1)', () => {
  const seleccion = seleccionarHilos(contarHilos(articulosMixtos, hilos2fuertes, HOY), RADAR_MAX_HILOS);
  assert.deepEqual(seleccion.map(s => s.hilo.id), ['f', 'g', 'i', 'h']);
  assert.ok(!seleccion.some(s => s.hilo.id === 'j'), 'un hilo de 1 nota nunca entra, ni de respaldo');
  assert.equal(necesitaRespaldo(seleccion), false);
});
check('necesitaRespaldo: con menos de 2 hilos con actividad, se activa el respaldo 2', () => {
  const soloUno = contarHilos(articulosMixtos.filter(a => a.hilo === 'f'), hilos2fuertes, HOY);
  assert.equal(necesitaRespaldo(seleccionarHilos(soloUno)), true);
  assert.equal(necesitaRespaldo(seleccionarHilos([])), true);
});
check('radarEstaEnRespaldo: combina las dos reglas anteriores para /api/salud/portada', () => {
  assert.equal(radarEstaEnRespaldo(articulos4, hilos4, HOY), false);
  assert.equal(radarEstaEnRespaldo(articulosMixtos.filter(a => a.hilo === 'f'), hilos2fuertes, HOY), true);
});

// ——— Override manual gana sobre las reglas automáticas
const reglaFutbol = hilo('futbol-x', { reglas: { etiquetas: [], palabras_titulo: ['Fútbol X'] } });
const reglaOtro = hilo('otro-tema', { reglas: { etiquetas: [], palabras_titulo: ['nada que ver'] } });
check('asignarHilo: el campo manual gana aunque las reglas apunten a otro hilo', () => {
  const nota = { title: 'Fútbol X anuncia nuevo patrocinador', hilo: 'otro-tema' };
  assert.equal(matchScore(nota, reglaFutbol), 1, 'las reglas automáticas sí matchearían futbol-x');
  assert.equal(asignarHilo(nota, [reglaFutbol, reglaOtro]), 'otro-tema', 'pero gana el campo manual');
});
check('asignarHilo: si el campo manual apunta a un hilo inexistente o inactivo, se ignora y deciden las reglas', () => {
  const nota = { title: 'Fútbol X anuncia nuevo patrocinador', hilo: 'hilo-que-no-existe' };
  assert.equal(asignarHilo(nota, [reglaFutbol, reglaOtro]), 'futbol-x');
});
check('asignarHilo: sin campo manual y sin ningún match, la nota queda sin hilo', () => {
  assert.equal(asignarHilo({ title: 'Algo que no coincide con nada' }, [reglaFutbol, reglaOtro]), null);
});

// ——— "Nuevo" en hora de México, no UTC
check('esNuevo: una nota de hoy en CDMX es "Nuevo"', () => {
  assert.equal(esNuevo('2026-12-16', '2026-12-16'), true);
});
check('esNuevo: una nota de ayer no es "Nuevo", aunque sea "hace unas horas" en UTC', () => {
  assert.equal(esNuevo('2026-12-15', '2026-12-16'), false);
});

// ——— Truncado de titular sin cortar a media palabra
check('truncarTitular: un titular corto no se toca', () => {
  assert.equal(truncarTitular('Un titular corto'), 'Un titular corto');
});
check('truncarTitular: un titular largo se corta en un espacio, nunca a media palabra', () => {
  const largo = 'Esta es una nota con un titular deliberadamente largo para probar que el corte respeta los espacios y no parte palabras por la mitad';
  const corto = truncarTitular(largo, 90);
  assert.ok(corto.length <= 91, `quedó en ${corto.length} caracteres`);
  assert.ok(corto.endsWith('…'));
  const prefijo = corto.slice(0, -1); // sin el "…"
  assert.ok(largo.startsWith(prefijo), 'el corte es un prefijo real del titular original');
  assert.ok(!prefijo.endsWith(' '), 'no deja un espacio colgando antes de la elipsis');
});

// ——— Ancho de barra relativo, nunca invisible
check('barraPct: el hilo con más notas siempre llega a 100%', () => {
  assert.equal(barraPct(5, 5), 100);
});
check('barraPct: nunca baja de 8% aunque la proporción sea mínima, para no desaparecer visualmente', () => {
  assert.equal(barraPct(1, 100), 8);
});

if (failed) {
  console.log(`\n${failed} failing`);
  process.exit(1);
}
console.log('\nall passing');
