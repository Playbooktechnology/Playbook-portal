import { getPublicArticles } from '@/lib/data/articles';
import { getHilosActivos, hiloPath, TEMAS_EN_SEGUIMIENTO_PATH } from '@/lib/hilos';
import { construirRadar, esNuevo, barraPct, RADAR_MAX_HILOS, RADAR_WINDOW_DAYS_AMPLIADA } from '@/lib/radar';
import { mexicoDay } from '@/lib/freshness';
import { RadarWidget, type RadarItem } from './RadarWidget';

// ——— El Radar (corrección 2026-12-16, docs/radar.md — sustituye a "El
// Marcador de Negocios"). Server component: arma los hasta 4 items con
// lib/radar.ts's construirRadar() y el widget de abajo solo pinta. Misma
// posición en HomeSidebar.tsx que ocupaba <DealsBoard /> antes.
//
// Cascada (ver docs/radar.md para el detalle): hilos (semilla o
// automáticos) con 3+ notas en 14 días → si faltan filas, con 2 → si aun
// así faltan, se repite todo con una ventana de 30 días → si aun así
// faltan, categorías de tagsVertical → con menos de 3 filas en total, el
// módulo se oculta por completo. Nunca "más leídas", nunca un mensaje de
// "sin actividad" — eso quedó retirado el 2026-12-16 a pedido de Memo.
//
// Cada fila enlaza a la página de su hilo (/radar/<id>) o, si la llenó el
// paso de categorías, a /tema?vertical=<categoría>.
export async function RadarBoard() {
  const today = mexicoDay();
  const articulos = await getPublicArticles();
  const hilosSemilla = getHilosActivos();

  const resultado = construirRadar(articulos, hilosSemilla, today);
  if (!resultado) return null;

  const maxCount = Math.max(...resultado.filas.map(f => f.count));
  const items: RadarItem[] = resultado.filas.map(f => ({
    key: f.id,
    href: f.pasoCascada === 4 ? `/tema?vertical=${encodeURIComponent(f.nombre)}` : hiloPath(f.id),
    numero: String(f.count),
    numeroLabel: 'notas',
    nombre: f.nombre,
    titular: f.ultimo.title,
    nuevo: esNuevo(f.ultimo.date, today),
    barPct: barraPct(f.count, maxCount),
    pasoCascada: f.pasoCascada,
  }));

  const ventanaLabel = resultado.ventanaDias === RADAR_WINDOW_DAYS_AMPLIADA ? 'Últimos 30 días' : 'Últimos 14 días';

  return (
    <RadarWidget
      titulo="El Radar"
      subtitulo="Lo que Playbook está siguiendo"
      ventanaLabel={ventanaLabel}
      items={items.slice(0, RADAR_MAX_HILOS)}
      verTodosHref={TEMAS_EN_SEGUIMIENTO_PATH}
    />
  );
}
