import { getPublicArticles } from '@/lib/data/articles';
import { getMostReadArticles } from '@/lib/most-read';
import { getArticlesBySource } from '@/lib/data/articles';
import { todayInMexico } from '@/lib/deals';
import { getHiloById, getHilosActivos, hiloPath, validateArticleHilo, TEMAS_EN_SEGUIMIENTO_PATH } from '@/lib/hilos';
import { contarHilos, seleccionarHilos, necesitaRespaldo, esNuevo, barraPct, RADAR_MAX_HILOS } from '@/lib/radar';
import { articlePath } from '@/lib/article-url';
import { RadarWidget, type RadarItem } from './RadarWidget';

// ——— El Radar (sustituye a "El Marcador de Negocios", docs/radar.md).
// Server component: arma los hasta 4 items y decide el modo, el widget de
// abajo solo pinta. Misma posición en HomeSidebar.tsx que ocupaba
// <DealsBoard /> antes.

// Flag temporal (2026-12-16, pedido de Memo): oculta el respaldo 2a ("Lo
// más leído del mes") mientras pide correcciones sobre él. No toca ningún
// otro módulo ni el respaldo de hilos. Mientras está en `false`, si el
// módulo necesita respaldo cae directo al respaldo 2b (La Lana del
// Deporte). Para restaurarlo, poner esto en `true` — es el único cambio
// que hace falta.
const RESPALDO_LEIDAS_ACTIVO = false;

export async function RadarBoard() {
  const today = todayInMexico();
  const articulos = await getPublicArticles();

  // Advertencia en consola, nunca rompe nada (Fase 2, punto 5): una nota
  // con un `hilo` que ya no existe en data/hilos.json se trata como si no
  // tuviera hilo.
  for (const a of articulos) {
    const problema = validateArticleHilo(a);
    if (problema) console.warn(`[radar] ${a.id}: ${problema}`);
  }

  const hilosActivos = getHilosActivos();
  const conteos = contarHilos(
    articulos.map(a => ({ id: a.id, title: a.title, date: a.date, hilo: a.hilo && getHiloById(a.hilo) ? a.hilo : null })),
    hilosActivos,
    today,
  );
  const seleccion = seleccionarHilos(conteos, RADAR_MAX_HILOS);

  if (!necesitaRespaldo(seleccion)) {
    const maxCount = seleccion[0]?.count ?? 0;
    const items: RadarItem[] = seleccion.map(c => ({
      key: c.hilo.id,
      href: hiloPath(c.hilo.id),
      numero: String(c.count),
      numeroLabel: 'notas',
      nombre: c.hilo.nombre,
      titular: c.ultimo.title,
      nuevo: esNuevo(c.ultimo.date, today),
      barPct: barraPct(c.count, maxCount),
    }));
    return (
      <RadarWidget
        modo="hilos"
        titulo="El Radar"
        subtitulo="Lo que Playbook está siguiendo"
        ventanaLabel="Últimos 14 días"
        items={items}
        verTodosHref={TEMAS_EN_SEGUIMIENTO_PATH}
      />
    );
  }

  // Respaldo 2a: las 4 notas más leídas de los últimos 30 días (GA4, o el
  // log de lecturas propio si GA4 no está configurado — lib/most-read.ts
  // ya hace esa degradación). Por directiva editorial (MostReadSection.tsx)
  // nunca se publican las lecturas reales: la barra es relativa y el
  // "número grande" es el lugar (01-04), no la cifra.
  const masLeidas = RESPALDO_LEIDAS_ACTIVO ? await getMostReadArticles({ days: 30, limit: RADAR_MAX_HILOS }) : null;
  if (masLeidas && masLeidas.length >= 2) {
    const maxCount = Math.max(...masLeidas.map(m => m.count));
    const items: RadarItem[] = masLeidas.map((m, i) => ({
      key: m.article.id,
      href: articlePath(m.article.id),
      numero: String(i + 1).padStart(2, '0'),
      numeroLabel: '',
      nombre: '',
      titular: m.article.title,
      nuevo: false,
      barPct: barraPct(m.count, maxCount),
    }));
    return (
      <RadarWidget
        modo="respaldo-leidas"
        titulo="Lo más leído del mes"
        subtitulo="Lo que más está leyendo Playbook"
        ventanaLabel="Últimos 30 días"
        items={items}
        verTodosHref={null}
      />
    );
  }

  // Respaldo 2b: sin analítica de ningún tipo (sitio nuevo, GA4 caído y sin
  // log propio). Las 4 notas más recientes de La Lana del Deporte, para
  // que el módulo nunca se vea vacío ni muestre un error.
  const lana = (await getArticlesBySource('la-lana'))
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, RADAR_MAX_HILOS);
  const items: RadarItem[] = lana.map((a, i) => ({
    key: a.id,
    href: articlePath(a.id),
    numero: String(i + 1).padStart(2, '0'),
    numeroLabel: '',
    nombre: '',
    titular: a.title,
    nuevo: false,
    barPct: 100,
  }));
  if (!items.length) return null;
  return (
    <RadarWidget
      modo="respaldo-reciente"
      titulo="La Lana del Deporte"
      subtitulo="Lo último de Playbook"
      ventanaLabel=""
      items={items}
      verTodosHref={null}
    />
  );
}
