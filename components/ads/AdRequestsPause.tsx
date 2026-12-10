'use client';

import { useEffect } from 'react';

// Garantiza que una ruta de lib/ad-free-paths.ts quede sin AdSense también
// cuando se llega navegando desde otra página del sitio. En una carga
// directa el layout ya omite adsbygoogle.js; en navegación del lado del
// cliente la biblioteca viene cargada de la página anterior y sus anuncios
// a nivel de página (barra fija, viñeta) siguen vivos, y no hay forma
// limpia de descargarla. Así que, si el script está presente, se recarga la
// página una sola vez: el servidor la entrega sin el loader.
//
// La marca en sessionStorage evita un bucle si por alguna razón el servidor
// volviera a entregar el script (por ejemplo, si el middleware fallara).
//
// Al salir de la página (navegación del lado del cliente) vuelve a poner el
// loader, para que el resto del sitio no se quede sin AdSense hasta la
// siguiente carga completa.
const KEY_PREFIX = 'pb-ad-free-reload:';
const LOADER_SELECTOR = 'script[src*="adsbygoogle.js"]';

function restoreLoader(clientId: string) {
  if (document.querySelector(LOADER_SELECTOR)) return;
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  document.head.appendChild(script);
}

export function AdRequestsPause({ clientId }: { clientId: string | null }) {
  useEffect(() => {
    const key = KEY_PREFIX + window.location.pathname;
    const hasLoader = !!document.querySelector(LOADER_SELECTOR);
    try {
      if (!hasLoader) {
        window.sessionStorage.removeItem(key);
        return () => {
          if (clientId) restoreLoader(clientId);
        };
      }
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, '1');
    } catch {
      // Sin sessionStorage no hay guarda contra el bucle: mejor no recargar.
      return;
    }
    window.location.replace(window.location.href);
  }, [clientId]);
  return null;
}
