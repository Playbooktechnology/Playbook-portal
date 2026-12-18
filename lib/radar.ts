import { asignarHilo, fold, type ArticleForHilo, type Hilo } from './hilos';
import { ageInDays } from './freshness';

// Lógica pura de El Radar (corrección 2026-12-16, docs/radar.md).
//
// CAMBIO DE DISEÑO IMPORTANTE respecto a la primera versión (Fase 1-7,
// PR #190): la primera versión leía el campo `articles.hilo` YA ESCRITO en
// la base de datos, y dependía de un backfill manual (scripts/
// backfill-hilos.ts) para escribirlo. Ese backfill nunca se corrió contra
// producción — esta sesión nunca tuvo POSTGRES_URL — así que ninguna nota
// real tenía `hilo` puesto y el módulo vivía permanentemente en el
// respaldo de "más leídas". Esta versión ya NO depende de ningún backfill:
// `construirRadar()` calcula el hilo de cada nota EN VIVO, en cada
// render, con las mismas reglas de lib/hilos.ts (el campo manual
// `article.hilo`, si una nota lo trae, sigue ganando sobre las reglas).

export const RADAR_WINDOW_DAYS = 14;
export const RADAR_WINDOW_DAYS_AMPLIADA = 30;
export const RADAR_MIN_NOTAS = 3;
export const RADAR_MIN_NOTAS_RESPALDO = 2;
export const RADAR_MAX_HILOS = 4;
export const RADAR_MAX_HILOS_MOBIL = 3;
// Debajo de esto, el módulo entero se oculta (pedido explícito: "no se
// sustituye por nada" — nunca una lista de más leídas, nunca un mensaje de
// "sin actividad").
export const RADAR_MIN_FILAS = 3;
export const RADAR_MIN_APARICIONES_AUTOMATICO = 3;

export type RadarArticle = ArticleForHilo & { id: string; title: string; date: string };

/** Las notas de `articles` con fecha dentro de la ventana (CDMX), hoy incluido. */
function enVentana(date: string, today: string, windowDays: number): boolean {
  const age = ageInDays(date, new Date(`${today}T12:00:00Z`));
  return age >= 0 && age < windowDays;
}

function filtrarVentana(articulos: RadarArticle[], today: string, windowDays: number): RadarArticle[] {
  return articulos.filter(a => enVentana(a.date, today, windowDays));
}

function porMasRecienteYMasNotas(a: { count: number; ultimo: { date: string } }, b: { count: number; ultimo: { date: string } }): number {
  return b.count - a.count || b.ultimo.date.localeCompare(a.ultimo.date);
}

// ------------------------------------------------- Detección automática
// Paso 2b del encargo: sin editar data/hilos.json, agrupa notas por
// entidades repetidas en el título (nombres propios, siglas, expresiones
// de 2-4 palabras) para que el módulo siga encontrando hilos nuevos aunque
// nadie edite la lista de hilos semilla.
//
// HEURÍSTICA, no NLP real — documentado en docs/radar.md. Reconoce una
// corrida de palabras que empiezan con mayúscula (o un número/sigla),
// permitiendo conectores minúsculos en medio ("Las Vegas", "Liga MX",
// "Ligue 1"). Ignora la primera palabra del titular cuando es un
// interrogativo o artículo común (evita agrupar por "Cómo", "Qué", "El"...
// que solo están en mayúscula por ir al inicio de la oración). Puede fallar
// en ambos sentidos (no agrupar algo que un humano sí agruparía, o agrupar
// algo que no debería) — por diseño no rompe nada cuando falla: la nota
// simplemente no entra a ningún hilo automático, como si no tuviera hilo.
// Sin "y"/"en"/"a": encadenar por esos conectores unía nombres propios
// distintos escritos uno detrás del otro ("Las Vegas y Seattle" se volvía
// un solo candidato de 4 palabras en vez de dos candidatos de 2).
const CONECTORES = new Set(['de', 'del', 'la', 'las', 'el', 'los']);
const INICIO_IGNORADO = new Set([
  'cómo', 'qué', 'por', 'así', 'quién', 'dónde', 'cuándo', 'cuánto', 'cuál',
  'este', 'esta', 'esto', 'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas',
]);

function esMayusculaInicial(tok: string): boolean {
  return /^[A-ZÁÉÍÓÚÑ0-9]/.test(tok);
}

function limpiarToken(tok: string): string {
  return tok.replace(/^[«"'¿¡(]+/, '').replace(/[»"'?!.,;:)]+$/, '');
}

/** Candidatos a nombre de hilo automático dentro de un titular. Ver nota arriba. */
export function extraerCandidatos(title: string): string[] {
  const crudos = title.split(/\s+/).filter(Boolean);
  const candidatos: string[] = [];
  let actual: string[] = [];
  const cerrarActual = () => {
    if (actual.length) candidatos.push(actual.join(' '));
    actual = [];
  };
  for (let i = 0; i < crudos.length; i++) {
    const crudo = crudos[i];
    const tok = limpiarToken(crudo);
    if (!tok) {
      cerrarActual();
      continue;
    }
    // Puntuación de cierre de cláusula pegada a la palabra ("NBA:", "FIFA,"):
    // corta el candidato aquí, para no unir dos nombres de lados distintos
    // de los dos puntos o la coma.
    const rompeDespues = /[:;,.!?]$/.test(crudo);
    const esInicioIgnorado = i === 0 && INICIO_IGNORADO.has(tok.toLowerCase());
    const siguiente = i + 1 < crudos.length ? limpiarToken(crudos[i + 1]) : '';
    if (!esInicioIgnorado && esMayusculaInicial(tok)) {
      actual.push(tok);
      if (rompeDespues) cerrarActual();
    } else if (actual.length && CONECTORES.has(tok.toLowerCase()) && esMayusculaInicial(siguiente)) {
      actual.push(tok);
    } else {
      cerrarActual();
    }
  }
  cerrarActual();
  return candidatos
    .map(c => c.replace(/\s+(?:de|del|la|las|el|los)$/i, '').trim())
    .filter(c => c.split(' ').length >= 2 && c.split(' ').length <= 4);
}

/**
 * Agrupa las notas SIN hilo semilla por entidad repetida (3+ titulares).
 * Devuelve los nombres de los hilos automáticos encontrados (clave:
 * fold(nombre), igual que lib/hilos.ts) y a qué hilo quedó cada nota — cada
 * nota entra a lo más a un hilo automático: el candidato más frecuente
 * (y, en empate, el más largo) entre los que calificaron.
 */
export function detectarHilosAutomaticos(
  articulos: RadarArticle[],
  minApariciones: number = RADAR_MIN_APARICIONES_AUTOMATICO,
): { hilos: Map<string, string>; asignacion: Map<string, string> } {
  const porCandidato = new Map<string, { nombre: string; ids: Set<string> }>();
  const candidatosPorArticulo = new Map<string, string[]>();

  for (const a of articulos) {
    const vistos = new Set<string>();
    const keys: string[] = [];
    const brutos = extraerCandidatos(a.title);
    // Además del candidato completo, se ofrece su prefijo de 2 palabras
    // como candidato aparte: "Super Bowl LXI" y "Super Bowl" a secas
    // deben poder contarse como la misma historia aunque un titular lleve
    // el número/calificador y otro no.
    const conPrefijos = brutos.flatMap(c => {
      const palabras = c.split(' ');
      return palabras.length > 2 ? [c, palabras.slice(0, 2).join(' ')] : [c];
    });
    for (const candidato of conPrefijos) {
      const key = fold(candidato);
      if (vistos.has(key)) continue;
      vistos.add(key);
      keys.push(key);
      const entry = porCandidato.get(key);
      if (entry) entry.ids.add(a.id);
      else porCandidato.set(key, { nombre: candidato, ids: new Set([a.id]) });
    }
    candidatosPorArticulo.set(a.id, keys);
  }

  const calificados = new Map([...porCandidato.entries()].filter(([, v]) => v.ids.size >= minApariciones));

  const asignacion = new Map<string, string>();
  for (const a of articulos) {
    const keys = (candidatosPorArticulo.get(a.id) ?? []).filter(k => calificados.has(k));
    if (!keys.length) continue;
    keys.sort((ka, kb) => {
      const va = calificados.get(ka)!;
      const vb = calificados.get(kb)!;
      if (vb.ids.size !== va.ids.size) return vb.ids.size - va.ids.size;
      const pa = va.nombre.split(' ').length;
      const pb = vb.nombre.split(' ').length;
      if (pb !== pa) return pb - pa;
      return va.nombre.localeCompare(vb.nombre);
    });
    asignacion.set(a.id, keys[0]);
  }

  // Recuento final: un candidato puede perder miembros que prefirieron otro
  // candidato más frecuente. Solo sobrevive como hilo automático si, ya
  // repartido, le siguen quedando suficientes notas.
  const conteoFinal = new Map<string, number>();
  for (const key of asignacion.values()) conteoFinal.set(key, (conteoFinal.get(key) ?? 0) + 1);

  const hilos = new Map<string, string>();
  for (const [key, count] of conteoFinal) {
    if (count >= minApariciones) hilos.set(key, calificados.get(key)!.nombre);
  }
  for (const [articleId, key] of [...asignacion.entries()]) {
    if (!hilos.has(key)) asignacion.delete(articleId);
  }

  return { hilos, asignacion };
}

// ----------------------------------------------------------- La cascada
export type RadarFila = {
  id: string;
  nombre: string;
  count: number;
  ultimo: { id: string; title: string; date: string };
  /** Qué paso de la cascada llenó esta fila (ver docs/radar.md): 1=3+ notas en 14 días, 2=2 notas en 14 días, 3=ventana ampliada a 30 días, 4=categoría. */
  pasoCascada: 1 | 2 | 3 | 4;
};

export type RadarResultado = {
  filas: RadarFila[];
  ventanaDias: typeof RADAR_WINDOW_DAYS | typeof RADAR_WINDOW_DAYS_AMPLIADA;
};

type Conteo = { id: string; nombre: string; count: number; ultimo: RadarArticle };

function calcularParaVentana(articulosTodos: RadarArticle[], hilosSemilla: Hilo[], today: string, windowDays: number) {
  const enLaVentana = filtrarVentana(articulosTodos, today, windowDays);
  const nombrePorId = new Map<string, string>();
  for (const h of hilosSemilla) nombrePorId.set(h.id, h.nombre);

  const asignacion = new Map<string, string>();
  const sinSemilla: RadarArticle[] = [];
  for (const a of enLaVentana) {
    const id = asignarHilo(a, hilosSemilla);
    if (id) asignacion.set(a.id, id);
    else sinSemilla.push(a);
  }

  const { hilos: hilosAuto, asignacion: asignacionAuto } = detectarHilosAutomaticos(sinSemilla);
  for (const [key, nombre] of hilosAuto) nombrePorId.set(`auto-${key}`, nombre);
  for (const [articleId, key] of asignacionAuto) asignacion.set(articleId, `auto-${key}`);

  const porHilo = new Map<string, RadarArticle[]>();
  for (const a of enLaVentana) {
    const hiloId = asignacion.get(a.id);
    if (!hiloId) continue;
    const lista = porHilo.get(hiloId) ?? [];
    lista.push(a);
    porHilo.set(hiloId, lista);
  }
  const conteos: Conteo[] = [];
  for (const [id, lista] of porHilo) {
    const nombre = nombrePorId.get(id);
    if (!nombre) continue;
    const ultimo = [...lista].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))[0];
    conteos.push({ id, nombre, count: lista.length, ultimo });
  }

  return { enLaVentana, asignacion, conteos };
}

/**
 * La cascada completa del encargo (docs/radar.md): 1) hilos con 3+ notas en
 * 14 días; 2) si faltan filas, hilos con 2 notas en 14 días; 3) si siguen
 * faltando, se repite todo con una ventana de 30 días (interpretación: no
 * se mezclan ventanas distintas en el mismo módulo, para que "Nuevo" y la
 * etiqueta de la ventana signifiquen lo mismo en todas las filas — si esto
 * no es lo que se quería, es un punto a confirmar); 4) si siguen faltando,
 * categorías (tagsVertical) sobre las notas de 30 días que ningún hilo
 * capturó; 5) con menos de RADAR_MIN_FILAS en total, el módulo se oculta
 * (`null`) — nunca "más leídas", nunca un mensaje de "sin actividad".
 */
export function construirRadar(articulosTodos: RadarArticle[], hilosSemilla: Hilo[], today: string): RadarResultado | null {
  const d14 = calcularParaVentana(articulosTodos, hilosSemilla, today, RADAR_WINDOW_DAYS);
  const fuertes14 = d14.conteos.filter(c => c.count >= RADAR_MIN_NOTAS).sort(porMasRecienteYMasNotas);
  let filas: RadarFila[] = fuertes14.slice(0, RADAR_MAX_HILOS).map(c => ({ ...c, pasoCascada: 1 }));

  if (filas.length < RADAR_MAX_HILOS) {
    const yaElegidos = new Set(filas.map(f => f.id));
    const debiles14 = d14.conteos
      .filter(c => c.count === RADAR_MIN_NOTAS_RESPALDO && !yaElegidos.has(c.id))
      .sort(porMasRecienteYMasNotas);
    for (const c of debiles14) {
      if (filas.length >= RADAR_MAX_HILOS) break;
      filas.push({ ...c, pasoCascada: 2 });
    }
  }

  let ventanaDias: RadarResultado['ventanaDias'] = RADAR_WINDOW_DAYS;

  if (filas.length < RADAR_MIN_FILAS) {
    filas = [];
    ventanaDias = RADAR_WINDOW_DAYS_AMPLIADA;
    const d30 = calcularParaVentana(articulosTodos, hilosSemilla, today, RADAR_WINDOW_DAYS_AMPLIADA);
    const fuertes30 = d30.conteos.filter(c => c.count >= RADAR_MIN_NOTAS).sort(porMasRecienteYMasNotas);
    for (const c of fuertes30) {
      if (filas.length >= RADAR_MAX_HILOS) break;
      filas.push({ ...c, pasoCascada: 3 });
    }
    if (filas.length < RADAR_MAX_HILOS) {
      const yaElegidos = new Set(filas.map(f => f.id));
      const debiles30 = d30.conteos
        .filter(c => c.count === RADAR_MIN_NOTAS_RESPALDO && !yaElegidos.has(c.id))
        .sort(porMasRecienteYMasNotas);
      for (const c of debiles30) {
        if (filas.length >= RADAR_MAX_HILOS) break;
        filas.push({ ...c, pasoCascada: 3 });
      }
    }

    if (filas.length < RADAR_MIN_FILAS) {
      const yaAsignadas = d30.asignacion;
      const sinHilo = d30.enLaVentana.filter(a => !yaAsignadas.has(a.id));
      const porCategoria = new Map<string, RadarArticle[]>();
      for (const a of sinHilo) {
        for (const v of a.tagsVertical ?? []) {
          const lista = porCategoria.get(v) ?? [];
          lista.push(a);
          porCategoria.set(v, lista);
        }
      }
      const yaElegidos = new Set(filas.map(f => f.id));
      const categorias = [...porCategoria.entries()]
        .map(([nombre, lista]) => ({
          id: `categoria-${fold(nombre).replace(/[^a-z0-9]+/g, '-')}`,
          nombre,
          count: lista.length,
          ultimo: [...lista].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))[0],
        }))
        .filter(c => !yaElegidos.has(c.id))
        .sort(porMasRecienteYMasNotas);
      for (const c of categorias) {
        if (filas.length >= RADAR_MAX_HILOS) break;
        filas.push({ ...c, pasoCascada: 4 });
      }
    }
  }

  if (filas.length < RADAR_MIN_FILAS) return null;
  return { filas, ventanaDias };
}

/**
 * "Nuevo" (fondo verde): el hilo tiene una nota de hoy, hora de México. El
 * dato de la nota es solo una fecha (YYYY-MM-DD, sin hora), así que "las
 * últimas 24 horas" del encargo se interpreta como "hoy en CDMX" — la
 * misma granularidad que usa el resto del sitio para "hoy"; no hay forma
 * más fina sin cambiar el esquema.
 */
export function esNuevo(ultimoFecha: string, today: string): boolean {
  return ageInDays(ultimoFecha, new Date(`${today}T12:00:00Z`)) === 0;
}

/** Ancho de la barra de intensidad, relativo a la fila con más notas (100%). Nunca 0 para no desaparecer visualmente. */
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
 * Si El Radar se está mostrando hoy en su forma ideal (3+ notas por hilo en
 * 14 días) o ya tuvo que degradar (ventana ampliada, categorías, u
 * oculto). Usado por /api/salud/portada para la alerta diaria.
 */
export function radarEstaEnRespaldo(articulos: RadarArticle[], hilosSemilla: Hilo[], today: string): boolean {
  const resultado = construirRadar(articulos, hilosSemilla, today);
  return !resultado || resultado.ventanaDias !== RADAR_WINDOW_DAYS;
}
