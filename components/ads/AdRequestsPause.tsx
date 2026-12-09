'use client';

import { useEffect } from 'react';

type AdsByGoogle = unknown[] & { pauseAdRequests?: number };

// Pausa las peticiones de AdSense mientras la página está montada y las
// reanuda al salir. Cubre la navegación del lado del cliente hacia una ruta
// de lib/ad-free-paths.ts: ahí adsbygoogle.js ya se cargó en la página
// anterior, así que omitirlo en el layout no basta. `pauseAdRequests` es la
// bandera documentada por Google para retener peticiones de anuncios.
export function AdRequestsPause() {
  useEffect(() => {
    const w = window as unknown as { adsbygoogle?: AdsByGoogle };
    const ads = (w.adsbygoogle = w.adsbygoogle || ([] as AdsByGoogle));
    ads.pauseAdRequests = 1;
    return () => {
      ads.pauseAdRequests = 0;
    };
  }, []);
  return null;
}
