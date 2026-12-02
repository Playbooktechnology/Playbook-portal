// Reporte «El Playbook del negocio del fútbol femenil en México»
// (Playbook Intelligence × ISAC, diciembre 2026).
//
// Todas las fechas del reporte viven aquí, en un solo archivo. Las que
// controlan qué se ve se evalúan en el navegador (o en cada request, porque
// el segmento (public) es force-dynamic), nunca en el build: así un bloque
// se apaga solo a su hora sin necesidad de un nuevo despliegue.

export const REPORTE_FEMENIL_PATH = '/reportes/futbol-femenil';
export const REPORTE_FEMENIL_PDF = '/reportes/playbook-negocio-futbol-femenil-mexico-2026.pdf';
export const REPORTE_FEMENIL_COVER = '/assets/img/portada-reporte-femenil.jpg';
export const REPORTE_FEMENIL_TITLE = 'El Playbook del negocio del fútbol femenil en México';

/** Lanzamiento: 2 de diciembre de 2026, 8:30 hora de Ciudad de México (14:30 UTC). */
export const REPORTE_FEMENIL_LAUNCH = '2026-12-02T08:30:00-06:00';

export function isBeforeLaunch(now: number = Date.now()): boolean {
  return now < Date.parse(REPORTE_FEMENIL_LAUNCH);
}
