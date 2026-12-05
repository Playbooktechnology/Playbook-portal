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

// Fechas de salida de la promoción (rama reporte-femenil-home). Cada bloque
// deja de verse en este instante, hora de Ciudad de México. Se comprueban en
// el servidor en cada request y otra vez en el navegador (ShowUntil), así
// que no hace falta redesplegar para apagarlos.

/** Barra superior en todo el sitio: visible hasta el 20 de diciembre de 2026 inclusive. */
export const REPORTE_FEMENIL_TOPBAR_UNTIL = '2026-12-21T00:00:00-06:00';

/** Franja en la homepage: visible hasta el 16 de diciembre de 2026 inclusive. */
export const REPORTE_FEMENIL_HOME_BAND_UNTIL = '2026-12-17T00:00:00-06:00';

// La tarjeta de la columna lateral y la entrada del menú no tienen fecha de salida.

export function isBefore(until: string, now: number = Date.now()): boolean {
  return now < Date.parse(until);
}
