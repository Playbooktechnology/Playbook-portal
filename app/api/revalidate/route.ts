// Cache-bust hook for writes that happen outside the CMS.
//
// The admin CMS and the Make.com webhook already call revalidateTag on every
// write, so their changes reach the site at once. The publish scripts
// (scripts/publish-newsletter.ts, scripts/update-article.ts) write straight to
// Postgres and had no way to do that, which is the only reason the article
// list cache in lib/data/articles.ts refreshed every 60 seconds: a minute was
// the delay a script publish could tolerate. That refresh re-sent the whole
// list (~1.4 MB at ~700 rows) from Neon up to 1,440 times a day and exhausted
// the free plan's network-transfer allowance in about three days (Dec 2026).
// The scripts now POST here after a successful write, so the list can keep
// its cache for an hour.
//
// Auth: the same x-playbook-secret / PLAYBOOK_SECRET pair as
// app/api/update-articles, with the same failed-attempt rate limit. The
// route only invalidates a cache tag, it reads and writes nothing.

import { timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { ARTICLES_CACHE_TAG } from '@/lib/data/articles';
import { checkRateLimit } from '@/lib/rate-limit';

const AUTH_FAIL_LIMIT = 10;
const AUTH_FAIL_WINDOW_SECONDS = 10 * 60;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function constantTimeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-playbook-secret') || '';
  const valid = !!process.env.PLAYBOOK_SECRET && constantTimeEqual(secret, process.env.PLAYBOOK_SECRET);
  if (!valid) {
    const limit = checkRateLimit(`revalidate-auth-fail:${getClientIp(req)}`, AUTH_FAIL_LIMIT, AUTH_FAIL_WINDOW_SECONDS);
    if (!limit.allowed) {
      return NextResponse.json({ error: 'Too many failed attempts' }, { status: 429 });
    }
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  revalidateTag(ARTICLES_CACHE_TAG);
  return NextResponse.json({ revalidated: ARTICLES_CACHE_TAG });
}
