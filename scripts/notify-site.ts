// Tells the live site that articles changed, so it drops its cached article
// list instead of waiting for the hourly refresh (see app/api/revalidate).
//
// Called by scripts/publish-newsletter.ts and scripts/update-article.ts after
// a real (non --dry-run) write. Never throws: the row is already in Postgres
// by the time this runs, so a failed notification only delays when it shows
// up on listings (up to LIST_REVALIDATE_SECONDS in lib/data/articles.ts); the
// article's own page and an update to it resolve within 5 minutes anyway.
//
// Env:
//   PLAYBOOK_SECRET    the same secret the Make.com webhook sends. When it is
//                      absent the header carries a placeholder, which an
//                      egress proxy holding the real secret for the site's
//                      host can replace; otherwise the site answers 401 and
//                      this prints how long the change may take to appear.
//   PLAYBOOK_SITE_URL  defaults to https://www.playbook.la

const DEFAULT_SITE_URL = 'https://www.playbook.la';

export async function notifySite(reason: string): Promise<boolean> {
  const base = (process.env.PLAYBOOK_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
  const secret = process.env.PLAYBOOK_SECRET || 'placeholder';
  try {
    const res = await fetch(`${base}/api/revalidate`, {
      method: 'POST',
      headers: { 'x-playbook-secret': secret },
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) {
      console.log(`[notify-site] cache cleared on ${base} (${reason})`);
      return true;
    }
    console.warn(
      `[notify-site] ${base} answered HTTP ${res.status}; listings will show this change within the hour. ` +
        'Set PLAYBOOK_SECRET to make it immediate.',
    );
  } catch (err) {
    console.warn(`[notify-site] could not reach ${base}: ${(err as Error).message}; listings will catch up within the hour.`);
  }
  return false;
}
