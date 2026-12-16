import { NextResponse } from 'next/server';
import { getDeclaredCifras, getPublicArticles } from '@/lib/data/articles';
import { getHiloById, getHilosActivos } from '@/lib/hilos';
import { radarEstaEnRespaldo } from '@/lib/radar';
import { CIFRA_MAX_AGE_DAYS, selectDailyFigure } from '@/lib/daily-figure';
import { ageInDays, mexicoDay } from '@/lib/freshness';
import { articlePath } from '@/lib/article-url';
import { SITE_URL } from '@/lib/site-url';

// Freshness de los módulos automáticos del home, para la alerta diaria de
// GitHub Actions (.github/workflows/alerta-frescura.yml). Creado
// 2026-11-11 para El Marcador (congelado siete semanas sin que nadie se
// diera cuenta); desde El Radar (Fase 5, 2026-12-16) ya no vigila El
// Marcador — está retirado, ver /marcador — y en su lugar vigila si El
// Radar lleva varios días seguidos en modo respaldo.
//
// Público y sin autenticación a propósito: todo esto ya está en el home, y
// así la Action no necesita un secreto de base de datos. Las decisiones
// salen de las mismas funciones con las que pinta el rail
// (lib/radar.ts, lib/daily-figure.ts), así la alerta revisa lo que el
// lector realmente ve.
export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date();
  try {
    const [articles, declared] = await Promise.all([getPublicArticles(), getDeclaredCifras()]);
    const today = mexicoDay(now);

    const radarArticulos = articles.map(a => ({
      id: a.id,
      title: a.title,
      date: a.date,
      hilo: a.hilo && getHiloById(a.hilo) ? a.hilo : null,
    }));

    // `ultima`: la cifra más reciente que el rail podría mostrar a
    // cualquier edad, para que la alerta diga cuál fue aunque el bloque
    // esté oculto.
    const shown = selectDailyFigure(articles, declared, now);
    const last = shown ?? selectDailyFigure(articles, declared, now, Infinity);
    const figureAge = last ? ageInDays(last.date, now) : null;

    return NextResponse.json(
      {
        generadoEn: now.toISOString(),
        hoy: today,
        radar: {
          enRespaldo: radarEstaEnRespaldo(radarArticulos, getHilosActivos(), today),
        },
        cifra: {
          umbralDias: CIFRA_MAX_AGE_DAYS,
          desactualizado: !shown,
          visibleEnPortada: !!shown,
          diasDesdeUltima: figureAge,
          ultima: last && { fecha: last.date, cifra: last.figure, nota: last.title, url: `${SITE_URL}${articlePath(last.id)}` },
        },
      },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (err) {
    console.error('[salud/portada] could not compute freshness:', err);
    return NextResponse.json({ generadoEn: now.toISOString(), error: 'No se pudo calcular la frescura.' }, { status: 500 });
  }
}
