import Link from 'next/link';

// ——— El Radar v1 (Fase 3, docs/radar.md). Reemplaza a MarcadorWidget en
// el mismo lugar del home (HomeSidebar.tsx). Puramente de presentación:
// toda la lógica de qué mostrar vive en RadarBoard.tsx + lib/radar.ts.
//
// Tres modos, misma maqueta en los tres (encargo original: "Respaldo 2 ...
// con la misma maqueta"):
//   hilos            — el módulo normal: hasta 4 hilos con su conteo.
//   respaldo-leidas  — "Lo más leído del mes" (sin hilos activos; usa
//                       lecturas reales para ordenar y para el alto de la
//                       barra, pero NUNCA las imprime como cifra — mismo
//                       criterio editorial que MostReadSection.tsx).
//   respaldo-reciente— ni hilos ni analítica: las notas más recientes de
//                       La Lana del Deporte. Aquí la barra no mide nada
//                       real (no hay métrica), por eso siempre al 100%.
//
// Sin fechas visibles en ningún modo (regla explícita del encargo): lo
// único que indica actualidad es la etiqueta "Nuevo" (solo en modo
// `hilos`) y, en los dos respaldos, el propio título "Lo más leído
// del mes" / "Lo último de Playbook".
export type RadarItem = {
  key: string;
  href: string;
  /** El número grande: el conteo de notas (modo hilos) o el lugar 01-04 (respaldos). */
  numero: string;
  /** "notas" en modo hilos; vacío en los respaldos (no hay nada que contar). */
  numeroLabel: string;
  /** Nombre del hilo; vacío en los respaldos, donde no hay una historia con nombre propio, solo la nota. */
  nombre: string;
  titular: string;
  nuevo: boolean;
  barPct: number;
};

export function RadarWidget({
  modo,
  titulo,
  subtitulo,
  ventanaLabel,
  items,
  verTodosHref,
}: {
  modo: 'hilos' | 'respaldo-leidas' | 'respaldo-reciente';
  titulo: string;
  subtitulo: string;
  ventanaLabel: string;
  items: RadarItem[];
  verTodosHref: string | null;
}) {
  if (!items.length) return null;

  return (
    <section className="side-module side-radar" aria-labelledby="side-radar-title" data-radar-modo={modo}>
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
              data-radar-modo={modo}
            >
              <span className="side-radar-num">
                {item.numero}
                {item.numeroLabel && <span className="side-radar-num-label">{item.numeroLabel}</span>}
              </span>
              <span className="side-radar-body">
                {item.nombre && (
                  <span className="side-radar-name-row">
                    <span className="side-radar-name">{item.nombre}</span>
                    {item.nuevo && <span className="side-radar-new">Nuevo</span>}
                  </span>
                )}
                <span className="side-radar-headline">
                  {item.nombre && <span className="side-radar-last">Lo último: </span>}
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
          data-radar-modo={modo}
        >
          Ver todos los temas →
        </Link>
      )}
    </section>
  );
}
