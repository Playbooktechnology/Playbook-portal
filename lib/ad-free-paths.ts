// Rutas donde no se carga AdSense (ni anuncios automáticos ni unidades).
//
// Sin imports a propósito: lo lee middleware.ts, que importa por ruta
// relativa (ver su encabezado).
//
// Cómo funciona: el middleware marca la petición con AD_FREE_HEADER cuando
// la ruta está aquí, y app/layout.tsx omite el loader adsbygoogle.js para
// esa petición. Eso cubre la carga directa de la página. Para quien llega
// navegando desde otra página del sitio (el script ya está cargado), la
// propia página monta AdRequestsPause, que pausa las peticiones de anuncios
// mientras está en pantalla.
//
// La vía oficial equivalente es "Exclusiones de página" en el panel de
// AdSense; esta lista existe porque ese panel no es parte del repo.
//
// - /reportes/futbol-femenil (2026-12-09, a pedido del editor): los anuncios
//   automáticos metían un bloque «Ver más» encima del encabezado y enlaces
//   en el texto, empujando el formulario del reporte.
export const AD_FREE_PATHS: ReadonlySet<string> = new Set(['/reportes/futbol-femenil']);

export const AD_FREE_HEADER = 'x-pb-ad-free';
