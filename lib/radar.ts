import type { Hilo } from './hilos';
import { ageInDays } from './freshness';

// Pure logic for El Radar (Fase 3, docs/radar-hilos-propuesta.md), el
// módulo del home que sustituye a "El Marcador de Negocios". Mismo patrón
// que lib/marcador.ts: todas las reglas viven aquí, sin JSX, para que se
// puedan probar contra una fecha simulada
// (scripts/test-frescura.ts-style) sin tocar el componente.
//
// A diferencia del backfill (lib/hilos.ts's asignarHilo), el módulo NUNCA
// recalcula el hilo de una nota por palabras clave: lee el campo
// `articles.hilo` ya escrito (a mano o por el backfill) y listo. Si ese
// campo cambia de significado, este archivo no se entera y no debería.

export const RADAR_WINDOW_DAYS = 14;
export const RADAR_MIN_NOTAS = 3;
export const RADAR_MIN_NOTAS_RESPALDO = 2;
export const RADAR_MAX_HILOS = 4;
export const RADAR_MAX_HILOS_MOBIL = 3;

export type RadarArticle = { id: string; title: string; date: string; hilo: string | null };

export type HiloConteo = {
  hilo: Hilo;
  count: number;
  ultimo: { id: string; title: string; date: string };
};

/** Las notas de `articles` con fecha dentro de la ventana de 14 días (CDMX), hoy incluido. */
function enVentana(date: string, today: string, windowDays: number): boolean {
  const age = ageInDays(date, new Date(`${today}T12:00:00Z`));
  return age >= 0 && age < windowDays;
}

/** Cuántas notas de la ventana tiene cada hilo activo, y cuál es su más reciente. Hilos sin ninguna no aparecen. */
export function contarHilos(
  articulos: RadarArticle[],
  hilosActivos: Hilo[],
  today: string,
  windowDays: number = RADAR_WINDOW_DAYS,
): HiloConteo[] {
  const porHilo = new Map<string, RadarArticle[]>();
  for (const a of articulos) {
    if (!a.hilo || !enVentana(a.date, today, windowDays)) continue;
    const lista = porHilo.get(a.hilo) ?? [];
    lista.push(a);
    porHilo.set(a.hilo, lista);
  }
  const resultado: HiloConteo[] = [];
  for (const hilo of hilosActivos) {
    const lista = porHilo.get(hilo.id);
    if (!lista || !lista.length) continue;
    const ultimo = [...lista].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))[0];
    resultado.push({ hilo, count: lista.length, ultimo });
  }
  return resultado;
}

function porActividad(a: HiloConteo, b: HiloConteo): number {
  return b.count - a.count || b.ultimo.date.localeCompare(a.ultimo.date);
}

/**
 * Los hilos que El Radar mostraría hoy, en orden. Regla: entra con 3+
 * notas en la ventana; si no hay 4 así, se completa con hilos de 2 (nunca
 * de 1). `null` significa que ni siquiera el respaldo 1 tiene con qué
 * llenar el módulo — ahí entra el respaldo 2 (fuera de este archivo, ver
 * components/home/RadarWidget.tsx).
 */
export function seleccionarHilos(conteos: HiloConteo[], max: number = RADAR_MAX_HILOS): HiloConteo[] {
  const fuertes = conteos.filter(c => c.count >= RADAR_MIN_NOTAS).sort(porActividad);
  let seleccion = fuertes.slice(0, max);
  if (seleccion.length < max) {
    const yaElegidos = new Set(seleccion.map(c => c.hilo.id));
    const debiles = conteos
      .filter(c => c.count === RADAR_MIN_NOTAS_RESPALDO && !yaElegidos.has(c.hilo.id))
      .sort(porActividad);
    seleccion = [...seleccion, ...debiles].slice(0, max);
  }
  return seleccion;
}

/** El respaldo 2 entra cuando ni el respaldo 1 junta 2 hilos con actividad real. */
export function necesitaRespaldo(seleccion: HiloConteo[]): boolean {
  return seleccion.length < 2;
}

/**
 * "Nuevo" (fondo verde): el hilo tiene una nota de hoy, hora de México. El
 * dato de la nota es solo una fecha (YYYY-MM-DD, sin hora), así que "las
 * últimas 24 horas" del encargo se interpreta como "hoy en CDMX" — la
 * misma granularidad que usa el resto del sitio (marcador, la cifra del
 * día) para "hoy"; no hay forma más fina sin cambiar el esquema.
 */
export function esNuevo(ultimoFecha: string, today: string): boolean {
  return ageInDays(ultimoFecha, new Date(`${today}T12:00:00Z`)) === 0;
}

/** Ancho de la barra de intensidad, relativo al hilo con más notas (100%). Nunca 0 para no desaparecer visualmente. */
export function barraPct(count: number, maxCount: number): number {
  if (maxCount <= 0) return 0;
  return Math.max(8, Math.round((count / maxCount) * 100));
}

/** Trunca un titular a ~2 líneas visuales sin cortar a media palabra (el CSS hace el resto con line-clamp; esto es el respaldo sin CSS, p. ej. meta tags). */
export function truncarTitular(title: string, maxChars = 90): string {
  if (title.length <= maxChars) return title;
  const corte = title.slice(0, maxChars).lastIndexOf(' ');
  return `${title.slice(0, corte > 40 ? corte : maxChars)}…`;
}

/**
 * Si El Radar se está mostrando hoy con sus propios hilos o ya cayó a
 * algún respaldo. Usado por /api/salud/portada (Fase 5): no distingue
 * entre los dos respaldos — eso depende de si hay analítica disponible, y
 * a la alerta diaria solo le importa si el módulo dejó de alimentarse
 * solo de hilos.
 */
export function radarEstaEnRespaldo(articulos: RadarArticle[], hilosActivos: Hilo[], today: string): boolean {
  const conteos = contarHilos(articulos, hilosActivos, today);
  const seleccion = seleccionarHilos(conteos, RADAR_MAX_HILOS);
  return necesitaRespaldo(seleccion);
}
