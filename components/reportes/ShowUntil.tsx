'use client';

import { useEffect, useState } from 'react';
import { isBefore } from '@/lib/reporte-femenil';

// Oculta a sus hijos cuando pasa `until`, comprobado en el navegador. El
// servidor ya deja de renderizarlos pasada la fecha (ver los llamadores);
// esto cubre una pestaña abierta o una respuesta en caché del lado del
// lector, sin depender de un nuevo despliegue.
export function ShowUntil({ until, children }: { until: string; children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const check = () => setVisible(isBefore(until));
    check();
    const id = window.setInterval(check, 60_000);
    return () => window.clearInterval(id);
  }, [until]);
  return visible ? <>{children}</> : null;
}
