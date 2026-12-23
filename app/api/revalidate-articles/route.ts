// Lets a write path that runs OUTSIDE Next (a standalone script, not a
// server action or a Route Handler) bust the articles cache the moment it
// publishes — revalidateTag only works inside a Next.js server runtime, so
// scripts/publish-newsletter.ts (the shared write-side for the
// publish-newsletter and publish-sourced-article skills, and the daily
// Infinitas-sync task) calls this endpoint over HTTPS right after a
// successful insert instead.
//
// Same auth as the Make.com webhook (app/api/update-articles/route.ts):
// reuses PLAYBOOK_SECRET so there's no new secret to provision.
//
// Needed because 2026-12-23 raised ARTICLES_CACHE_TAG's revalidate window
// to 1 hour (lib/data/articles.ts) to fit Neon's Free plan — the admin CMS
// already calls revalidateTag directly (lib/actions/admin.ts, same
// process), but a script has no such access, and without this a script-
// published article would sit out of the homepage/archive/sitemap for up
// to that hour.
import { timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { ARTICLES_CACHE_TAG } from '@/lib/data/articles';

function constantTimeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-playbook-secret') || '';
  const validSecret = !!process.env.PLAYBOOK_SECRET && constantTimeEqual(secret, process.env.PLAYBOOK_SECRET);
  if (!validSecret) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  revalidateTag(ARTICLES_CACHE_TAG);
  return NextResponse.json({ revalidated: true, tag: ARTICLES_CACHE_TAG });
}
