import { isEditor } from './auth';
import { boundedBody, type Env } from './blog';

type Subscriber = { email: string; subscribed_at: string; unsubscribed_at: string | null };
type NewsletterEnv = Env & { NEWSLETTER_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> } };
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
// The first character must be a letter, number, or underscore, so an address can never be read as a spreadsheet formula.
const validEmail = (email: string) => email.length <= 254 && /^[a-z0-9_][a-z0-9.!#$%&'*+/=?^_`{|}~-]{0,63}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(email);
const normalize = (value: unknown) => String(value ?? '').trim().toLowerCase();
const sameSite = (request: Request) => request.headers.get('Origin') === new URL(request.url).origin && request.headers.get('Sec-Fetch-Site') !== 'cross-site';

async function subscribe(request: Request, env: NewsletterEnv) {
  // Browsers submit the plain form if the page has not finished loading its script.
  const asPage = !!request.headers.get('Accept')?.includes('text/html');
  const reply = (message: string, status = 200) => asPage
    ? new Response(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Newsletter | Woodlands Law</title><p>${message}</p><p><a href="/news-events">Return to News &amp; Events</a></p></html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } })
    : json(status === 200 ? { message } : { error: message }, status);
  if (request.method !== 'POST') return reply('Method not allowed.', 405);
  if (!sameSite(request)) return reply('Please sign up from the Woodlands Law website.', 403);
  if (!request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')) return reply('Invalid request.', 415);
  const bytes = await boundedBody(request, 2000);
  if (!bytes) return reply('Invalid request.', 413);
  const form = new URLSearchParams(new TextDecoder().decode(bytes));
  // The same answer goes to new, existing, and automated sign-ups, so this never reveals who is on the list.
  const thanks = 'Thank you. You are on the newsletter list.';
  if (form.get('company')) return reply(thanks);
  const email = normalize(form.get('email'));
  if (!validEmail(email)) return reply('Enter a valid email address.', 400);
  const visitor = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (env.NEWSLETTER_LIMIT && !(await env.NEWSLETTER_LIMIT.limit({ key: visitor })).success) return reply('Too many sign-ups at once. Please try again in a minute.', 429);
  const unavailable = 'We could not save your email address. Please try again later or call (832) 626-0116.';
  if (!env.DB) return reply(unavailable, 503);
  try {
    await env.DB.prepare('INSERT INTO newsletter_subscribers (email, subscribed_at) VALUES (?, ?) ON CONFLICT(email) DO UPDATE SET subscribed_at = excluded.subscribed_at, unsubscribed_at = NULL WHERE unsubscribed_at IS NOT NULL').bind(email, new Date().toISOString()).run();
  } catch (error) {
    console.error('Newsletter sign-up failed', (error as Error).message);
    return reply(unavailable, 503);
  }
  return reply(thanks);
}

async function admin(request: Request, env: NewsletterEnv, path: string) {
  if (!await isEditor(request, env)) return json({ error: 'Sign in with your @woodlands.law email address.' }, 403);
  if (!env.DB) return json({ error: 'Newsletter storage is awaiting activation.' }, 503);
  if (request.method === 'GET') {
    const subscribers = (await env.DB.prepare('SELECT email, subscribed_at, unsubscribed_at FROM newsletter_subscribers ORDER BY subscribed_at DESC, email').all<Subscriber>()).results;
    if (path === '/api/blog/admin/newsletter') return json(subscribers);
    const rows = subscribers.filter(person => !person.unsubscribed_at).map(person => `"${person.email}","${person.subscribed_at}"`);
    return new Response(['Email,Signed up (UTC)', ...rows, ''].join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="newsletter-subscribers-${new Date().toISOString().slice(0, 10)}.csv"`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  }
  if (path !== '/api/blog/admin/newsletter' || request.method !== 'PUT') return json({ error: 'Method not allowed' }, 405);
  if (!sameSite(request)) return json({ error: 'This request must come from the editor.' }, 403);
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json({ error: 'Expected JSON' }, 415);
  const bytes = await boundedBody(request, 2000);
  if (!bytes) return json({ error: 'Request is too large' }, 413);
  let input: { email?: unknown; subscribed?: unknown };
  try { input = JSON.parse(new TextDecoder().decode(bytes)); } catch { return json({ error: 'Invalid request' }, 400); }
  if (typeof input?.subscribed !== 'boolean') return json({ error: 'Invalid request' }, 400);
  // Removed addresses are kept and marked, so the firm has a record of who asked not to be emailed.
  const result = await env.DB.prepare('UPDATE newsletter_subscribers SET unsubscribed_at = ? WHERE email = ?').bind(input.subscribed ? null : new Date().toISOString(), normalize(input.email)).run();
  return result.meta.changes === 1 ? json({ ok: true }) : json({ error: 'That address is not on the list. Reload the page.' }, 404);
}

export async function handleNewsletter(request: Request, env: NewsletterEnv): Promise<Response | null> {
  const path = new URL(request.url).pathname;
  if (path === '/api/newsletter/subscribe') return subscribe(request, env);
  if (path === '/api/blog/admin/newsletter' || path === '/api/blog/admin/newsletter/export') return admin(request, env, path);
  return null;
}
