import Link from 'next/link';

// ——— El Radar (corrección 2026-12-16, docs/radar.md). Reemplaza a
// MarcadorWidget en el mismo lugar del home (HomeSidebar.tsx). Puramente de
// presentación: toda la lógica de qué mostrar vive en RadarBoard.tsx + lib/
// radar.ts.
//
// Un solo modo visual ahora (antes había dos respaldos de "más leídas" /
// "más reciente" — retirados el 2026-12-16 a pedido de Memo: nunca deben
// volver a aparecer en este espacio). RadarBoard ya decide si el módulo se
// muestra; este componente solo pinta las filas que recibe.
//
// Sin fechas visibles (regla explícita del encargo): lo único que indica
// actualidad es la etiqueta "Nuevo" y el titular más reciente de cada
// hilo.
export type RadarItem = {
  key: string;
  href: string;
  /** El número grande: el conteo de notas en la ventana vigente. */
  numero: string;
  /** Siempre "notas". */
  numeroLabel: string;
  nombre: string;
  titular: string;
  nuevo: boolean;
  barPct: number;
  /** Qué paso de la cascada llenó esta fila (lib/radar.ts) — va al evento GA4 `radar_click`. */
  pasoCascada: 1 | 2 | 3 | 4;
};

export function RadarWidget({
  titulo,
  subtitulo,
  ventanaLabel,
  items,
  verTodosHref,
}: {
  titulo: string;
  subtitulo: string;
  ventanaLabel: string;
  items: RadarItem[];
  verTodosHref: string | null;
}) {
  if (!items.length) return null;

  return (
    <section className="side-module side-radar" aria-labelledby="side-radar-title">
      <div className="side-radar-head">
        <h2 className="side-title" id="side-radar-title">{titulo}</h2>
        {ventanaLabel && <span className="side-radar-win">{ventanaLabel}</span>}
      </div>
      <p className="side-radar-sub">{subtitulo}</p>
      <ul className="side-radar-items">
        {items.map((item, i) => (
          <li
            key={item.key}
            className={i === 0 ? 'side-radar-item side-radar-item--top' : 'side-radar-item'}
          >
            <Link
              className="side-radar-row"
              href={item.href}
              data-analytics="radar_click"
              data-radar-hilo={item.key}
              data-radar-posicion={i + 1}
              data-radar-paso-cascada={item.pasoCascada}
            >
              <span className="side-radar-num">
                {item.numero}
                {item.numeroLabel && <span className="side-radar-num-label">{item.numeroLabel}</span>}
              </span>
              <span className="side-radar-body">
                <span className="side-radar-name-row">
                  <span className="side-radar-name">{item.nombre}</span>
                  {item.nuevo && <span className="side-radar-new">Nuevo</span>}
                </span>
                <span className="side-radar-headline">
                  <span className="side-radar-last">Lo último: </span>
                  {item.titular}
                </span>
                <span className="side-radar-bar" aria-hidden="true">
                  <span className="side-radar-bar-fill" style={{ width: `${item.barPct}%` }} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {verTodosHref && (
        <Link
          className="side-radar-cta"
          href={verTodosHref}
          data-analytics="radar_click_ver_todos"
        >
          Ver todos los temas →
        </Link>
      )}
    </section>
  );
}
