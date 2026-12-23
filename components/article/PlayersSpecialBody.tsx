import { Bodoni_Moda } from 'next/font/google';
import { AdRequestsPause } from '@/components/ads/AdRequestsPause';
import { ArticleNewsletterCta } from '@/components/article/ArticleNewsletterCta';
import { getAdSenseConfig } from '@/lib/adsense';
import { playersSpecialBody } from '@/lib/players-special';

// preload: false: la serif solo la usa este especial.
const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-players',
  display: 'swap',
  preload: false,
});

// Cuerpo del especial «Fin de año entre Players» (lib/players-special.ts). La
// suscripción va al final, para que no parta una respuesta. data-theme="light": el especial es sobre
// fondo blanco también en modo oscuro (cabeceras y portadas vienen así).
export function PlayersSpecialBody({ html }: { html: string }) {
  const { intro, voices, closing } = playersSpecialBody(html);
  return (
    <>
      {/* Sin anuncios en esta página: ver lib/ad-free-paths.ts. */}
      <AdRequestsPause clientId={getAdSenseConfig().clientId} />
      <div className={`players-special ${bodoni.variable}`} data-theme="light">
        <div className="players-intro" dangerouslySetInnerHTML={{ __html: intro }} />
        {voices.map((v, i) => (
          <section key={i} className="players-voice" dangerouslySetInnerHTML={{ __html: v }} />
        ))}
        {closing && <div className="players-closing" dangerouslySetInnerHTML={{ __html: closing }} />}
      </div>
      <ArticleNewsletterCta />
    </>
  );
}
