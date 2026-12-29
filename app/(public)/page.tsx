import type { Metadata } from 'next';
import { getArticlesBySource, getDeclaredCifras, getPublicArticles } from '@/lib/data/articles';
import { getSiteContent } from '@/lib/data/site-content';
import { getChannelFeed } from '@/lib/data/youtube';
import { NewsGrid } from '@/components/home/NewsGrid';
import { HomeChoreography } from '@/components/home/HomeChoreography';
import { SiteMotion } from '@/components/SiteMotion';
import { MostReadSection } from '@/components/home/MostReadSection';
import { StillMattersSection } from '@/components/home/StillMattersSection';
import { HomeSidebar } from '@/components/home/HomeSidebar';
import { ReporteFemenilHomeBand } from '@/components/reportes/ReporteFemenilPromos';
import { TopicDirectory } from '@/components/home/TopicDirectory';
import { TopicsBar } from '@/components/home/TopicsBar';
import { LanaExpedientesSection } from '@/components/sections/LanaExpedientesSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { MidCta } from '@/components/sections/MidCta';
import { VideoSection } from '@/components/sections/VideoSection';
import { InfinitasSection } from '@/components/sections/InfinitasSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { AdSlot } from '@/components/ads/AdSlot';
import { DEFAULT_OG_IMAGE, OG_DEFAULTS } from '@/lib/og-image';

// Fase 7 homepage order (decided in the homepage/ads brief, then tuned
// with user feedback — see HANDOFF.md's session entries):
//   1. Compact news package: hero + 5-row list + sidebar in one
//      three-column band (inline-feed ad after the sixth story, rail ad
//      + Más leídas + newsletter module in the sidebar). Kept
//      deliberately short — the 1+5 count is a compromise with the
//      sales side; don't grow it. Below it, "Lo que sigue importando"
//      (2026-08-05 design brief): up to 4 starred stories the rotation
//      no longer shows — a second window for still-relevant news, NOT a
//      growth of the 1+5 (different query, collapses when empty).
//   — leaderboard-home ad between the news package and Análisis —
//   2. La Lana del Deporte · El Expediente (replaced Análisis/Opinión 2026-10-27)
//   3. Newsletter band — MidCta only (the CMS-editable one)
//   4. Topic directory (archive entry point)
//   5. Productos editoriales
//   — inline-mid-editorial ad between Productos and Video —
//   6. Lo último en video — the three newest long videos from the YouTube
//      channel's feed (A3, 2026-10-27), player on click; hides when the
//      newest is older than lib/freshness.ts allows (see VideoSection)
//   7. Infinitas three-column grid (vertical-sponsor ad inside the section)
//   8. Playbook en números + testimonios, compressed into one proof band
//   9. Acerca de Playbook
// The homepage was the only public route with no canonical at all — every
// other one declares `alternates.canonical` (/archivo, /articulo, /tema,
// /autor, /terminos, /privacidad). It matters most here: three hostnames
// serve this exact page today (playbook.la, www.playbook.la and the
// project's playbook-portal-phi.vercel.app deployment URL), and with no
// canonical it's the search engine, not us, that picks which one gets
// indexed. `openGraph.url` is set for the same reason on the social side.
// Both are relative — metadataBase in app/layout.tsx resolves them against
// the real production origin (lib/site-url.ts).
export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { ...OG_DEFAULTS, type: 'website', url: '/', images: [DEFAULT_OG_IMAGE] },
};

export default async function HomePage() {
  // The channel feed is fetched alongside the rest, not after it: it is cached
  // for an hour and never throws (a backup copy, or null to hide the band), so it
  // costs the homepage nothing on a warm cache and at most its 4s timeout on a
  // cold one with YouTube down.
  const [articles, content, channelFeed, lanaFiles, declaredCifras] = await Promise.all([
    getPublicArticles(),
    getSiteContent(),
    getChannelFeed(),
    getArticlesBySource('la-lana'),
    getDeclaredCifras(),
  ]);

  return (
    <>
      {/* Reporte femenil (dic. 2026): arriba de «Último en Playbook». Se
          apaga sola; la fecha vive en lib/reporte-femenil.ts. */}
      <ReporteFemenilHomeBand />
      <main className="container news-section" id="noticias">
        {/* "Lo que sigue importando" moved out of a full-width band below
            this package and INTO the left column, under the hero
            (2026-10-01 — see StillMattersSection for why). It is mounted
            HERE and nowhere else: mounting it twice would put the same four
            stories on screen twice. Passed as a server-rendered node for the
            same reason `sidebar` is — NewsGrid is a client component. */}
        <NewsGrid
          articles={articles}
          sidebar={<HomeSidebar />}
          stillMatters={<StillMattersSection articles={articles} />}
          topicsBar={<TopicsBar />}
          showAuthorsGlobal={content.siteSettings.mostrarAutorGlobal}
        />
        <MostReadSection />
      </main>

      <AdSlot slot="leaderboard-home" />
      {/* La Lana del Deporte · El Expediente: the three latest files from
          the same source /la-lana reads (getArticlesBySource is a filter
          over the cached getAllArticles pool, no extra query). Took the
          "Artículos de opinión" slot, which only ever showed its CMS
          fallback (see that component). */}
      <LanaExpedientesSection
        articles={lanaFiles}
        cmsCards={content.opinionSection.cards}
        declaredCifras={declaredCifras}
        whenStale={<MostReadSection days={30} excludeWeekly anchorId="mas-leidas-mes" standalone />}
      />
      <MidCta data={content.midCta} />
      <TopicDirectory />
      <ProductsSection data={content.productsSection} />
      <AdSlot slot="inline-mid-editorial" />
      <VideoSection data={content.videoSection} feed={channelFeed} />
      <InfinitasSection data={content.infinitasSection} articles={articles} />
      <div className="proof-band">
        <StatsSection data={content.statsSection} />
        <TestimonialsSection data={content.testimonialsSection} />
      </div>
      <AboutSection data={content.aboutSection} />
      {/* Homepage-only motion (La Portada, 2026-08-05): green accents that
          sweep along the section rules on scroll, then fade back out.
          Mounted here, not in the layout, so no other route ships it. */}
      <HomeChoreography />
      {/* The Lectura motion vocabulary shared with the article page and the
          four hubs (lib/motion-kit.ts). On this page it only has the hero
          photo to work with — the stats, the cifra del día and the section
          rules already move under their own components, and SiteMotion's
          selectors exclude every one of them on purpose. */}
      <SiteMotion />
    </>
  );
}
