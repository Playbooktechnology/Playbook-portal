import { Bodoni_Moda } from 'next/font/google';
import { AdSlot } from '@/components/ads/AdSlot';
import { ArticleNewsletterCta } from '@/components/article/ArticleNewsletterCta';
import { playersSpecialBody } from '@/lib/players-special';

// preload: false: la serif solo la usa este especial.
const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-players',
  display: 'swap',
  preload: false,
});

// Cuerpo del especial «Fin de año entre Players» (lib/players-special.ts). El
// anuncio va entre participantes y la suscripción al final, para que ninguno
// de los dos parta una respuesta. data-theme="light": el especial es sobre
// fondo blanco también en modo oscuro (cabeceras y portadas vienen así).
export function PlayersSpecialBody({ html }: { html: string }) {
  const { intro, voices, closing, answers } = playersSpecialBody(html);
  return (
    <>
      <div className={`players-special${answers ? ' players-special--answers' : ''} ${bodoni.variable}`} data-theme="light">
        <div className="players-intro" dangerouslySetInnerHTML={{ __html: intro }} />
        {voices.slice(0, 2).map((v, i) => (
          <section key={i} className="players-voice" dangerouslySetInnerHTML={{ __html: v }} />
        ))}
        {voices.length > 2 && <AdSlot slot="inline-article" />}
        {voices.slice(2).map((v, i) => (
          <section key={i + 2} className="players-voice" dangerouslySetInnerHTML={{ __html: v }} />
        ))}
        {closing && <div className="players-closing" dangerouslySetInnerHTML={{ __html: closing }} />}
      </div>
      <ArticleNewsletterCta />
    </>
  );
}
