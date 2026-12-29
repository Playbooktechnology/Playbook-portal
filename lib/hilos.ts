import { z } from 'zod';
import hilosRaw from '../data/hilos.json';

// El Radar (Fase 2, docs/radar-hilos-propuesta.md): la fuente de verdad de
// los hilos vive aquí, en el repo (data/hilos.json), no en la base de
// datos — igual que data/marcador.json. Un hilo es una historia en curso,
// no una sección de navegación: por eso NO hay un hilo para la LFA (ya
// tiene su propio hub, lib/hubs/lfa.ts) ni para ninguna otra liga aliada.
//
// Cada nota tiene un campo opcional `articles.hilo` (lib/db/schema.ts).
// Prioridad de asignación, ejecutada por asignarHilo() abajo:
//   1. Si la nota trae `hilo` y ese id existe y está activo, manda ese.
//   2. Si no, se asigna por las reglas del hilo con más coincidencias.
//   3. Si no coincide con ninguno (o hay un empate de cero), queda sin
//      hilo — no pasa nada, simplemente no aparece en El Radar.
// Una nota pertenece a un solo hilo. En caso de empate entre dos hilos con
// el mismo número de coincidencias, gana el que aparece primero en
// data/hilos.json — es una decisión de Fase 2 sin instrucción explícita en
// la propuesta original; queda documentada aquí para que se pueda revisar.

export const hiloSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'minúsculas y guiones, sin espacios'),
    nombre: z.string().trim().min(1, 'no puede ir vacío'),
    descripcion: z.string(),
    reglas: z
      .object({
        etiquetas: z.array(z.string()),
        palabras_titulo: z.array(z.string().min(1)),
      })
      .strict(),
    exclusiones: z
      .object({
        palabras_titulo: z.array(z.string().min(1)),
      })
      .strict()
      .default({ palabras_titulo: [] }),
    activo: z.boolean(),
  })
  .strict();

export type Hilo = z.infer<typeof hiloSchema>;

/** Valida data/hilos.json entero: cada hilo, ids únicos. Nunca rompe el build por sí solo (ver validateHiloField). */
export function validateHilos(data: unknown): { hilos: Hilo[]; errores: string[] } {
  const errores: string[] = [];
  if (!Array.isArray(data)) return { hilos: [], errores: ['data/hilos.json debe ser un arreglo de hilos ([ … ])'] };
  const hilos: Hilo[] = [];
  data.forEach((raw, i) => {
    const label = `hilo ${i + 1}${raw && typeof raw === 'object' && 'id' in raw ? ` (${String((raw as { id: unknown }).id)})` : ''}`;
    const parsed = hiloSchema.safeParse(raw);
    if (parsed.success) hilos.push(parsed.data);
    else for (const e of parsed.error.issues) errores.push(`${label} · ${e.path.join('.') || '(hilo)'}: ${e.message}`);
  });
  const seen = new Set<string>();
  for (const h of hilos) {
    if (seen.has(h.id)) errores.push(`id de hilo repetido: ${h.id}`);
    seen.add(h.id);
  }
  return { hilos, errores };
}

const { hilos: HILOS, errores: HILOS_ERRORES } = validateHilos(hilosRaw);
if (HILOS_ERRORES.length) {
  throw new Error(`data/hilos.json no es válido:\n${HILOS_ERRORES.map(e => `  - ${e}`).join('\n')}`);
}

/** Todos los hilos activos, en el orden de data/hilos.json (ese orden decide el desempate). */
export function getHilosActivos(): Hilo[] {
  return HILOS.filter(h => h.activo);
}

export function getHiloById(id: string): Hilo | null {
  return HILOS.find(h => h.id === id) ?? null;
}

// Exportado para lib/radar.ts (detección de hilos automáticos): misma
// normalización de acentos/mayúsculas que usa matchScore, para que un
// hilo semilla y un hilo automático comparen nombres de la misma forma.
export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

function titleMatchesKeyword(title: string, keyword: string): boolean {
  return fold(title).includes(fold(keyword));
}

export type ArticleForHilo = {
  title: string;
  tagsScope?: readonly string[] | null;
  tagsSport?: readonly string[] | null;
  tagsVertical?: readonly string[] | null;
  tagsProperty?: readonly string[] | null;
  hilo?: string | null;
};

/** Cuántas reglas de este hilo coinciden con la nota (palabras del título + etiquetas). 0 = no coincide. */
export function matchScore(article: ArticleForHilo, hilo: Hilo): number {
  if (hilo.exclusiones.palabras_titulo.some(kw => titleMatchesKeyword(article.title, kw))) return 0;
  const tags = [
    ...(article.tagsScope ?? []),
    ...(article.tagsSport ?? []),
    ...(article.tagsVertical ?? []),
    ...(article.tagsProperty ?? []),
  ];
  const tituloHits = hilo.reglas.palabras_titulo.filter(kw => titleMatchesKeyword(article.title, kw)).length;
  const etiquetaHits = hilo.reglas.etiquetas.filter(tag => tags.includes(tag)).length;
  return tituloHits + etiquetaHits;
}

/**
 * El hilo de esta nota, o null si no le toca ninguno. Prioridad: el campo
 * `hilo` manual (si existe y sigue activo) gana sobre las reglas.
 */
export function asignarHilo(article: ArticleForHilo, hilosActivos: Hilo[] = getHilosActivos()): string | null {
  if (article.hilo) {
    const manual = hilosActivos.find(h => h.id === article.hilo);
    if (manual) return manual.id;
    // El campo trae un id que ya no existe o está inactivo: se ignora, no
    // rompe nada (ver validateArticleHilo para la advertencia de build).
  }
  let best: Hilo | null = null;
  let bestScore = 0;
  for (const h of hilosActivos) {
    const score = matchScore(article, h);
    if (score > bestScore) {
      best = h;
      bestScore = score;
    }
  }
  return best?.id ?? null;
}

/**
 * Para la validación en build (Fase 2, punto 5): una nota con `hilo`
 * apuntando a un id que no existe en data/hilos.json. Advertencia, nunca
 * rompe el build — a diferencia de validateMarcador, que sí bloquea.
 */
export function validateArticleHilo(article: Pick<ArticleForHilo, 'hilo'>): string | null {
  if (!article.hilo) return null;
  return getHiloById(article.hilo) ? null : `hilo desconocido: "${article.hilo}"`;
}

// /radar/<id> (corrección 2026-12-16, a pedido de Memo — antes /hilo/<id>).
// Deliberadamente NO /tema/<id>: /tema ya existe y es la página de la
// taxonomía fija por querystring (?scope=/sport=/vertical=, ver
// app/(public)/tema/page.tsx) — una ruta por id con el mismo nombre
// confundiría SEO y navegación entre dos cosas distintas. Cubre tanto un
// hilo semilla (id de data/hilos.json) como uno automático (id con
// prefijo `auto-`, ver lib/radar.ts) — la página /radar/[id] distingue uno
// de otro por ese prefijo.
export function hiloPath(id: string): string {
  return `/radar/${encodeURIComponent(id)}`;
}

// Antes /temas-en-seguimiento (corrección 2026-12-16, a pedido de Memo).
export const TEMAS_EN_SEGUIMIENTO_PATH = '/radar';
