// El Radar (corrección 2026-12-16, docs/radar.md): verificación de la
// lógica pura contra datos sintéticos y un reloj simulado, mismo patrón
// que scripts/test-frescura.ts. No depende de la base de datos.
//
//   npm run test:radar
import assert from 'node:assert/strict';
import {
  RADAR_WINDOW_DAYS_AMPLIADA,
  barraPct,
  construirRadar,
  detectarHilosAutomaticos,
  esNuevo,
  extraerCandidatos,
  radarEstaEnRespaldo,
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

// Ids de varias letras a propósito: un id de una sola letra como keyword
// coincidiría por substring con cualquier palabra que la contenga (p. ej.
// "a" dentro de "tema"), lo que rompería el matching antes de llegar a
// probar nada de la cascada.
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
function nota(id: string, date: string, title = id, over: Partial<RadarArticle> = {}): RadarArticle {
  return { id, title, date, hilo: null, ...over };
}

const HOY = '2026-12-16';

// ——— 4 hilos con conteos correctos, orden por conteo y luego por nota más reciente
const hilos4 = [hilo('alfa'), hilo('beta'), hilo('gama'), hilo('delta'), hilo('epsilon')];
const articulos4: RadarArticle[] = [
  ...['2026-12-16', '2026-12-15', '2026-12-10', '2026-12-05', '2026-12-03'].map((d, i) => nota(`alfa${i}`, d, 'cobertura de alfa')),
  ...['2026-12-10', '2026-12-08', '2026-12-04', '2026-12-03'].map((d, i) => nota(`beta${i}`, d, 'cobertura de beta')),
  ...['2026-12-14', '2026-12-08', '2026-12-04', '2026-12-03'].map((d, i) => nota(`gama${i}`, d, 'cobertura de gama')),
  ...['2026-12-12', '2026-12-11', '2026-12-10'].map((d, i) => nota(`delta${i}`, d, 'cobertura de delta')),
  ...['2026-11-01', '2026-11-02', '2026-11-03'].map((d, i) => nota(`epsilon${i}`, d, 'cobertura de epsilon')), // fuera de la ventana de 14 días
];
check('construirRadar: 4 hilos con 3+ notas en 14 días, orden por conteo y luego recencia, paso 1', () => {
  const r = construirRadar(articulos4, hilos4, HOY)!;
  assert.ok(r);
  assert.equal(r.ventanaDias, 14);
  assert.deepEqual(r.filas.map(f => f.id), ['alfa', 'gama', 'beta', 'delta']);
  assert.ok(r.filas.every(f => f.pasoCascada === 1));
  assert.equal(r.filas.find(f => f.id === 'alfa')!.count, 5);
});
check('radarEstaEnRespaldo: en paso 1 puro, no está en respaldo', () => {
  assert.equal(radarEstaEnRespaldo(articulos4, hilos4, HOY), false);
});

// ——— Solo 2 hilos con 3+, se completa con hilos de 2 notas (paso 2)
// Palabras elegidas para que ninguna sea substring de otra (p. ej. "eta" lo
// era de "zeta"/"theta" en un intento anterior, y rompía el matching).
const hilosMixtos = [hilo('rayo'), hilo('trueno'), hilo('niebla'), hilo('bruma'), hilo('cometa')];
const articulosMixtos: RadarArticle[] = [
  ...['2026-12-16', '2026-12-15', '2026-12-14'].map((d, i) => nota(`rayo${i}`, d, 'cobertura de rayo')),
  ...['2026-12-10', '2026-12-09', '2026-12-08'].map((d, i) => nota(`trueno${i}`, d, 'cobertura de trueno')),
  ...['2026-12-12', '2026-12-11'].map((d, i) => nota(`niebla${i}`, d, 'cobertura de niebla')), // 2 notas
  ...['2026-12-13', '2026-12-05'].map((d, i) => nota(`bruma${i}`, d, 'cobertura de bruma')), // 2 notas, más reciente que niebla
  ...['2026-12-01'].map((d, i) => nota(`cometa${i}`, d, 'cobertura de cometa')), // 1 nota: nunca debe entrar
];
check('construirRadar: con solo 2 hilos de 3+, se completa con hilos de 2 (nunca de 1), paso 2', () => {
  const r = construirRadar(articulosMixtos, hilosMixtos, HOY)!;
  assert.deepEqual(r.filas.map(f => f.id), ['rayo', 'trueno', 'bruma', 'niebla']);
  assert.ok(!r.filas.some(f => f.id === 'cometa'), 'un hilo de 1 nota nunca entra');
  assert.deepEqual(r.filas.map(f => f.pasoCascada), [1, 1, 2, 2]);
});

// ——— Menos de 3 filas en 14 días → se repite todo con ventana de 30 días (paso 3)
const hilosPaso3 = [hilo('lambda'), hilo('sigma'), hilo('omega')];
const articulosPaso3: RadarArticle[] = [
  ...['2026-11-25', '2026-11-20', '2026-11-18'].map((d, i) => nota(`lambda${i}`, d, 'cobertura de lambda')), // 16-28 días atrás: fuera de 14d, dentro de 30d
  ...['2026-11-22', '2026-11-17'].map((d, i) => nota(`sigma${i}`, d, 'cobertura de sigma')), // 2 notas dentro de 30d
  ...['2026-11-19', '2026-11-18'].map((d, i) => nota(`omega${i}`, d, 'cobertura de omega')), // 2 notas dentro de 30d, para llegar a 3 filas en total
];
check('construirRadar: sin nada en 14 días, amplía la ventana a 30 días (paso 3)', () => {
  const r = construirRadar(articulosPaso3, hilosPaso3, HOY)!;
  assert.ok(r);
  assert.equal(r.ventanaDias, RADAR_WINDOW_DAYS_AMPLIADA);
  assert.deepEqual(r.filas.map(f => f.id).sort(), ['lambda', 'omega', 'sigma']);
  assert.ok(r.filas.every(f => f.pasoCascada === 3));
});

// ——— Categorías (paso 4) cuando ni siquiera la ventana de 30 días junta 3 hilos
const hilosPaso4 = [hilo('rho')];
const articulosPaso4: RadarArticle[] = [
  ...['2026-11-20', '2026-11-18'].map((d, i) => nota(`rho${i}`, d, 'cobertura de rho')), // 2 notas con hilo semilla, dentro de 30d
  nota('v1', '2026-11-25', 'nota de patrocinios 1', { tagsVertical: ['Patrocinios'] }),
  nota('v2', '2026-11-22', 'nota de patrocinios 2', { tagsVertical: ['Patrocinios'] }),
  nota('v3', '2026-11-17', 'nota de patrocinios 3', { tagsVertical: ['Patrocinios'] }),
  nota('v4', '2026-11-19', 'nota de finanzas 1', { tagsVertical: ['Finanzas y Negocio'] }),
];
check('construirRadar: cuando ni 30 días junta 3 hilos, completa con categorías (paso 4)', () => {
  const r = construirRadar(articulosPaso4, hilosPaso4, HOY)!;
  assert.ok(r);
  const categoria = r.filas.find(f => f.pasoCascada === 4);
  assert.ok(categoria, 'debe haber al menos una fila de categoría');
  assert.equal(categoria!.nombre, 'Patrocinios');
  assert.equal(categoria!.count, 3);
});

// ——— Menos de 3 filas en total, incluso con categorías → el módulo se oculta
check('construirRadar: con menos de 3 filas en total, el módulo se oculta (null)', () => {
  assert.equal(construirRadar([], [hilo('omicron')], HOY), null);
  const pocas = [nota('x1', '2026-12-10', 'cobertura de omicron')];
  assert.equal(construirRadar(pocas, [hilo('omicron')], HOY), null);
});
check('radarEstaEnRespaldo: oculto o con ventana ampliada cuenta como respaldo', () => {
  assert.equal(radarEstaEnRespaldo([], [hilo('omicron')], HOY), true);
  assert.equal(radarEstaEnRespaldo(articulosPaso3, hilosPaso3, HOY), true);
});

// ——— Detección automática de hilos (sin editar data/hilos.json)
check('extraerCandidatos: reconoce nombres propios de 2-4 palabras, ignora el arranque de la oración', () => {
  assert.deepEqual(extraerCandidatos('Cómo Disney convierte el Super Bowl en un negocio de doce meses'), ['Super Bowl']);
  assert.deepEqual(extraerCandidatos('Expansión de la NBA: Las Vegas y Seattle dejarían unos US$18,000 millones'), ['Las Vegas']);
});
check('detectarHilosAutomaticos: agrupa 3+ titulares que comparten una entidad, sin que esté en data/hilos.json', () => {
  const sinHilo: RadarArticle[] = [
    nota('n1', '2026-12-15', 'El Super Bowl LXI ya tiene estudio en la playa'),
    nota('n2', '2026-12-10', 'Disney construye un estudio para el Super Bowl'),
    nota('n3', '2026-12-05', 'Cuánto cuesta anunciarse en el Super Bowl este año'),
    nota('n4', '2026-12-01', 'Una nota que no tiene nada que ver'),
  ];
  const { hilos, asignacion } = detectarHilosAutomaticos(sinHilo);
  assert.ok([...hilos.values()].includes('Super Bowl'));
  assert.equal(asignacion.get('n1'), asignacion.get('n2'));
  assert.equal(asignacion.get('n2'), asignacion.get('n3'));
  assert.equal(asignacion.get('n4'), undefined);
});
check('detectarHilosAutomaticos: menos de 3 apariciones no forma un hilo', () => {
  const sinHilo: RadarArticle[] = [
    nota('p1', '2026-12-15', 'Algo sobre Microsoft Gaming'),
    nota('p2', '2026-12-10', 'Otra cosa de Microsoft Gaming'),
  ];
  const { hilos } = detectarHilosAutomaticos(sinHilo);
  assert.equal(hilos.size, 0);
});

// ——— El campo manual gana sobre las reglas automáticas (lib/hilos.ts, sin cambios)
const reglaFutbol = hilo('futbol-x', { reglas: { etiquetas: [], palabras_titulo: ['Fútbol X'] } });
const reglaOtro = hilo('otro-tema', { reglas: { etiquetas: [], palabras_titulo: ['nada que ver'] } });
check('asignarHilo: el campo manual gana aunque las reglas apunten a otro hilo', () => {
  const n = { title: 'Fútbol X anuncia nuevo patrocinador', hilo: 'otro-tema' };
  assert.equal(matchScore(n, reglaFutbol), 1, 'las reglas automáticas sí matchearían futbol-x');
  assert.equal(asignarHilo(n, [reglaFutbol, reglaOtro]), 'otro-tema', 'pero gana el campo manual');
});
check('asignarHilo: si el campo manual apunta a un hilo inexistente o inactivo, se ignora y deciden las reglas', () => {
  const n = { title: 'Fútbol X anuncia nuevo patrocinador', hilo: 'hilo-que-no-existe' };
  assert.equal(asignarHilo(n, [reglaFutbol, reglaOtro]), 'futbol-x');
});

// ——— "Nuevo" en hora de México, no UTC
check('esNuevo: una nota de hoy en CDMX es "Nuevo"', () => {
  assert.equal(esNuevo('2026-12-16', '2026-12-16'), true);
});
check('esNuevo: una nota de ayer no es "Nuevo"', () => {
  assert.equal(esNuevo('2026-12-15', '2026-12-16'), false);
});

// ——— Truncado de titular sin cortar a media palabra
check('truncarTitular: un titular corto no se toca', () => {
  assert.equal(truncarTitular('Un titular corto'), 'Un titular corto');
});
check('truncarTitular: un titular largo se corta en un espacio, nunca a media palabra', () => {
  const largo = 'Esta es una nota con un titular deliberadamente largo para probar que el corte respeta los espacios y no parte palabras por la mitad';
  const corto = truncarTitular(largo, 90);
  assert.ok(corto.length <= 91);
  assert.ok(corto.endsWith('…'));
  const prefijo = corto.slice(0, -1);
  assert.ok(largo.startsWith(prefijo), 'el corte es un prefijo real del titular original');
  assert.ok(!prefijo.endsWith(' '), 'no deja un espacio colgando antes de la elipsis');
});

// ——— Ancho de barra relativo, nunca invisible
check('barraPct: el hilo con más notas siempre llega a 100%', () => {
  assert.equal(barraPct(5, 5), 100);
});
check('barraPct: nunca baja de 8% aunque la proporción sea mínima', () => {
  assert.equal(barraPct(1, 100), 8);
});

if (failed) {
  console.log(`\n${failed} failing`);
  process.exit(1);
}
console.log('\nall passing');
