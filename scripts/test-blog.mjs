import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { generateKeyPair, exportJWK, SignJWT } from 'jose';
import worker from '../dist/worker/index.js';
import { transform } from 'esbuild';

// All storage and signing keys are isolated here. No production credentials or posts are changed.
const database = new DatabaseSync(':memory:');
for (const file of fs.readdirSync('migrations').filter(file => file.endsWith('.sql')).sort()) database.exec(fs.readFileSync('migrations/' + file, 'utf8'));
const env = { ACCESS_TEAM_DOMAIN: 'blog-test.cloudflareaccess.com', ACCESS_AUD: 'test-editor-audience', ASSETS: { fetch: async () => new Response('static page') }, DB: { prepare(sql) { const statement = database.prepare(sql); let values = []; return { bind(...args) { values = args.map(v => v instanceof ArrayBuffer ? new Uint8Array(v) : v); return this; }, async all() { return { results: statement.all(...values) }; }, async first() { return statement.get(...values) ?? null; }, async run() { return { meta: statement.run(...values) }; } }; } } };
const { publicKey, privateKey } = await generateKeyPair('RS256', { extractable: true });
const jwk = await exportJWK(publicKey); jwk.kid = 'isolated-test-key'; jwk.alg = 'RS256';
globalThis.fetch = async url => { assert.equal(String(url), 'https://blog-test.cloudflareaccess.com/cdn-cgi/access/certs'); return Response.json({ keys: [jwk] }); };
async function token(email = 'bryan@woodlands.law', audience = env.ACCESS_AUD, expires = '1h') { return new SignJWT({ email }).setProtectedHeader({ alg: 'RS256', kid: jwk.kid }).setIssuer('https://' + env.ACCESS_TEAM_DOMAIN).setAudience(audience).setIssuedAt().setExpirationTime(expires).sign(privateKey); }
const identity = await token();
function call(path, { method = 'GET', body, jwt = identity, origin = 'https://test.invalid', type = 'application/json' } = {}) { return worker.fetch(new Request('https://test.invalid' + path, { method, headers: { Origin: origin, 'Content-Type': type, ...(jwt ? { 'cf-access-jwt-assertion': jwt } : {}) }, ...(body !== undefined ? { body: typeof body === 'string' || body instanceof Uint8Array ? body : JSON.stringify(body) } : {}) }), env); }
const posts = JSON.parse(fs.readFileSync('content/posts.json'));
assert.equal(posts.length, 83);
for (const post of posts) { const url = post._embedded?.['wp:featuredmedia']?.[0]?.source_url; if (url?.startsWith('/blog-media/')) assert.ok(fs.existsSync('public' + url), url); }
assert.equal((await call('/api/blog/posts', { jwt: null })).status, 200);
assert.equal((await (await call('/api/blog/posts', { jwt: null })).json()).length, 83);
for (const jwt of [null, 'forged', await token('outsider@example.com'), await token('bryan@woodlands.law.evil'), await token('bryan@woodlands.law', 'wrong-audience'), await token('bryan@woodlands.law', env.ACCESS_AUD, '-1h')]) assert.equal((await call('/api/blog/admin', { jwt })).status, 403);
assert.equal((await call('/admin/blog', { jwt: null })).status, 403);
for (const path of ['/admin', '/admin/', '/admin/*']) { assert.equal((await call(path, { jwt: null })).status, 403); const landed = await call(path); assert.equal(landed.status, 302); assert.equal(landed.headers.get('Location'), 'https://test.invalid/admin/blog'); }
assert.equal((await call('/api/blog/admin', { jwt: await token('staff@woodlands.law') })).status, 200);
assert.equal((await call('/api/blog/admin', { jwt: await token('BRYAN@WOODLANDS.LAW') })).status, 200);
let response = await call('/wp/' + posts[0].slug); assert.equal(response.status, 200); assert.ok((await response.text()).includes(posts[0].title.rendered));
assert.equal((await call('/blog/missing-article')).status, 404);
assert.equal(await (await call('/')).text(), 'static page');
assert.equal((await worker.fetch(new Request('https://test.invalid/api/blog/admin', { headers: { 'cf-access-authenticated-user-email': 'bryan@woodlands.law' } }), env)).status, 403);

const post = { id: 99999, slug: 'isolated-editor-test', date: '2026-10-02T12:00:00', title: { rendered: 'Isolated editor test' }, excerpt: { rendered: '<p>A test.</p>' }, content: { rendered: '<h2>Heading</h2><p>Body</p><script>alert(1)</script><img src="x" onerror="alert(2)"><a href="javascript:alert(3)">bad link</a>' }, categories: [2], _embedded: { author: [{ name: 'Test author' }] } };
const save = (action, revision, p = post, options = {}) => call('/api/blog/admin', { method: 'PUT', body: { post: p, action, revision }, ...options });
assert.equal((await save('draft', 0, post, { jwt: null })).status, 403);
assert.equal((await save('draft', 0, post, { origin: 'https://evil.invalid' })).status, 403);
response = await save('draft', 0); assert.equal(response.status, 200); const draft = await response.json();
assert.ok(!/script|onerror|javascript:/i.test(draft.post.content.rendered));
assert.ok(!(await (await call('/api/blog/posts')).json()).some(p => p.slug === post.slug));
assert.equal((await call('/blog/' + post.slug)).status, 404);
response = await save('publish', 1); assert.equal(response.status, 200);
assert.ok((await (await call('/api/blog/posts')).json()).some(p => p.slug === post.slug));
response = await call('/blog/' + post.slug); assert.equal(response.status, 200); assert.ok((await response.text()).includes('Isolated editor test'));
const changed = { ...post, title: { rendered: 'Draft replacement title' } };
assert.equal((await save('draft', 2, changed)).status, 200);
assert.equal((await (await call('/api/blog/posts')).json()).find(p => p.slug === post.slug).title.rendered, post.title.rendered);
assert.equal((await save('publish', 2, changed)).status, 409);
assert.equal((await save('unpublish', 3, changed)).status, 200);
assert.equal((await call('/blog/' + post.slug)).status, 404);
const seed = posts[0];
assert.equal((await save('draft', 0, { ...seed, title: { rendered: 'Changed imported title' } })).status, 200);
assert.equal((await (await call('/api/blog/posts')).json()).find(p => p.slug === seed.slug).title.rendered, seed.title.rendered);
assert.equal((await save('unpublish', 1, seed)).status, 200);
assert.ok(!(await (await call('/api/blog/posts')).json()).some(p => p.slug === seed.slug));
assert.equal((await save('publish', 2, seed)).status, 200);
// Formatting from the editor survives saving. Styles that the editor does not offer do not.
const styled = { ...post, slug: 'isolated-format-test', content: { rendered: '<h2 style="text-align: center">Title</h2><p><span style="font-size: 24px; color: rgb(140, 28, 43); background-color: #fff1a8; font-family: &quot;Times New Roman&quot;, serif">Big</span> <u>under</u> <s>gone</s> <strong>bold</strong></p><p style="position:fixed;background-image:url(https://evil.invalid/x);font-size:900px">x</p><img src="/api/blog/media/a" alt="Desk" class="photo photo-small photo-left"><table><tbody><tr><td colspan="2"><p>Cell</p></td></tr></tbody></table><iframe src="https://www.youtube.com/embed/abcdefghijk"></iframe><iframe src="https://evil.invalid/"></iframe>' } };
const formatted = (await (await save('draft', 0, styled)).json()).post.content.rendered;
for (const kept of ['text-align:center', 'font-size:24px', 'color:rgb(140, 28, 43)', 'background-color:#fff1a8', 'Times New Roman', '<u>', '<s>', '<strong>', 'photo-left', 'colspan="2"', 'youtube.com/embed/abcdefghijk']) assert.ok(formatted.includes(kept), kept + ' in ' + formatted);
for (const dropped of ['position', 'background-image', '900px', 'evil.invalid']) assert.ok(!formatted.includes(dropped), dropped);
const png = new Uint8Array(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jewoAAAAASUVORK5CYII=', 'base64'));
response = await call('/api/blog/admin/media', { method: 'POST', type: 'image/png', body: png }); assert.equal(response.status, 201); const image = await response.json();
response = await call(image.url, { jwt: null }); assert.equal(response.status, 200); assert.equal(response.headers.get('content-type'), 'image/png'); assert.deepEqual(new Uint8Array(await response.arrayBuffer()), png);
assert.equal((await call('/api/blog/admin/media', { method: 'POST', type: 'image/svg+xml', body: '<svg/>' })).status, 415);
assert.equal((await call('/api/blog/admin/media', { method: 'POST', type: 'image/png', body: 'fake image' })).status, 400);
assert.equal((await call('/api/blog/admin/media', { method: 'POST', type: 'image/png', body: new Uint8Array(1000001) })).status, 413);
// Events share sign-in and image storage, but retain independent draft/public versions.
const seeds = JSON.parse(fs.readFileSync('content/events.json'));
assert.equal((await (await call('/api/blog/events', { jwt: null })).json()).length, seeds.length);
for (const jwt of [null, 'forged', await token('outsider@example.com'), await token('bryan@woodlands.law', 'wrong-audience')]) assert.equal((await call('/api/blog/admin/events', { jwt })).status, 403);
const event = { id: 99888, slug: 'isolated-event-test', date: '2026-10-02T12:00:00', event_date: '2099-10-15', event_time: '18:30', event_end_time: '20:00', title: { rendered: 'Isolated community event' }, excerpt: { rendered: '' }, content: { rendered: '<p>A community workshop description.</p><p>A second paragraph.</p><script>bad()</script>' }, _embedded: { 'wp:featuredmedia': [{ source_url: image.url, alt_text: 'Event photo' }] } };
const saveEvent = (action, revision, value = event, options = {}) => call('/api/blog/admin/events', { method: 'PUT', body: { event: value, action, revision }, ...options });
assert.equal((await saveEvent('publish', 0, event, { origin: 'https://evil.invalid' })).status, 403);
assert.equal((await saveEvent('publish', 0, event, { jwt: null })).status, 403);
for (const patch of [{ event_date: '2026-02-30' }, { event_time: '25:30' }, { event_end_time: '17:00' }, { registration_link: 'javascript:alert(1)' }, { _embedded: { 'wp:featuredmedia': [{ source_url: 'javascript:alert(1)' }] } }]) assert.equal((await saveEvent('publish', 0, { ...event, ...patch })).status, 400);
assert.equal((await saveEvent('publish', 0, { ...event, content: { rendered: '<p> </p>' } })).status, 400);
response = await saveEvent('draft', 0); assert.equal(response.status, 200); const eventDraft = await response.json();
assert.ok(!eventDraft.event.content.rendered.includes('<script>'));
assert.ok(!(await (await call('/api/blog/events', { jwt: null })).json()).some(e => e.slug === event.slug));
assert.equal((await call('/events/' + event.slug, { jwt: null })).status, 404);
assert.equal((await saveEvent('publish', 1)).status, 200);
const publicEvent = (await (await call('/api/blog/events', { jwt: null })).json()).find(e => e.slug === event.slug);
assert.equal(publicEvent.event_date, '2099-10-15'); assert.equal(publicEvent.event_time, '18:30'); assert.equal(publicEvent._embedded['wp:featuredmedia'][0].source_url, image.url);
assert.ok(publicEvent.excerpt.rendered.includes('description.\n\nA second paragraph.'));
for (const route of ['/news-events', '/events', '/events/' + event.slug]) {
 response = await call(route, { jwt: null }); assert.equal(response.status, 200); const html = await response.text();
 assert.ok(html.includes(event.title.rendered), route); assert.ok(html.includes('October 15, 2099'), route); assert.ok(html.includes('6:30 PM'), route); assert.ok(html.includes('Central Time'), route); assert.ok(html.includes('community workshop description'), route); assert.ok(html.includes(image.url), route);
}
const updatedEvent = { ...event, title: { rendered: 'Private revised event title' } };
assert.equal((await saveEvent('draft', 2, updatedEvent)).status, 200);
assert.equal((await (await call('/api/blog/events', { jwt: null })).json()).find(e => e.slug === event.slug).title.rendered, event.title.rendered);
assert.equal((await saveEvent('publish', 2, updatedEvent)).status, 409);
assert.equal((await saveEvent('unpublish', 3, updatedEvent)).status, 200);
assert.equal((await call('/events/' + event.slug, { jwt: null })).status, 404);
assert.ok(!(await (await call('/api/blog/events', { jwt: null })).json()).some(e => e.slug === event.slug));
assert.equal((await (await call('/api/blog/admin/events')).json()).find(e => e.event.slug === event.slug).event.title.rendered, updatedEvent.title.rendered);
assert.equal((await saveEvent('draft', 0, { ...seeds[0], title: { rendered: 'Archived event draft' } })).status, 200);
assert.equal((await (await call('/api/blog/events', { jwt: null })).json()).find(e => e.slug === seeds[0].slug).title.rendered, seeds[0].title.rendered);
assert.equal((await saveEvent('unpublish', 1, seeds[0])).status, 200);
assert.ok(!(await (await call('/api/blog/events', { jwt: null })).json()).some(e => e.slug === seeds[0].slug));
// Events can last several days, and the start time can be left open.
const longEvent = { ...event, slug: 'isolated-long-event', event_end_date: '2099-10-17', event_time: '18:30', event_end_time: '09:00' };
assert.equal((await saveEvent('publish', 0, { ...longEvent, event_end_date: '2099-10-14' })).status, 400);
assert.equal((await saveEvent('publish', 0, { ...longEvent, event_end_date: '2099-02-30' })).status, 400);
assert.equal((await saveEvent('publish', 0, { ...longEvent, event_time: '' })).status, 400);
assert.equal((await saveEvent('publish', 0, longEvent)).status, 200);
assert.ok((await (await call('/events/' + longEvent.slug, { jwt: null })).text()).includes('October 15 to 17, 2099'));
assert.equal((await saveEvent('publish', 1, { ...longEvent, event_time: '', event_end_time: '' })).status, 200);
assert.ok((await (await call('/events/' + longEvent.slug, { jwt: null })).text()).includes('Time TBA'));
const dateModule = await transform(fs.readFileSync('src/lib/event-date.ts', 'utf8'), { loader: 'ts', format: 'esm' });
const dates = await import('data:text/javascript;base64,' + Buffer.from(dateModule.code).toString('base64'));
assert.equal(dates.centralDate(new Date('2026-10-03T02:00:00Z')), '2026-10-02');
assert.equal(dates.centralDate(new Date('2026-01-03T02:00:00Z')), '2026-01-02');
assert.equal(dates.isPastEvent({ ...event, event_date: '2026-10-02' }, '2026-10-02'), false);
assert.equal(dates.formatEventDate({ ...event, event_date: '2026-10-02' }), 'October 2, 2026');
assert.equal(dates.isPastEvent({ ...event, event_date: '2026-10-01', event_end_date: '2026-10-02' }, '2026-10-02'), false);
assert.equal(dates.formatEventDate({ ...event, event_date: '2026-10-30', event_end_date: '2026-11-02' }), 'October 30 to November 2, 2026');
assert.equal(dates.formatEventDate({ ...event, event_date: '2026-12-31', event_end_date: '2027-01-01' }), 'December 31, 2026 to January 1, 2027');
const datedEvents = [{ ...event, slug: 'later', event_date: '2026-10-04' }, { ...event, slug: 'past', event_date: '2026-10-01' }, { ...event, slug: 'today', event_date: '2026-10-02' }];
assert.deepEqual(dates.selectEvents(datedEvents, true, '2026-10-02').map(e => e.slug), ['today', 'later']);
assert.deepEqual(dates.selectEvents(datedEvents, false, '2026-10-02').map(e => e.slug), ['past']);
// Newsletter: anyone can sign up, only verified firm staff can read or change the list.
const join = (email, { company = '', origin = 'https://test.invalid', accept = 'application/json', bindings = env } = {}) => worker.fetch(new Request('https://test.invalid/api/newsletter/subscribe', { method: 'POST', headers: { Origin: origin, Accept: accept }, body: new URLSearchParams({ email, company }) }), bindings);
const subscribers = async () => (await call('/api/blog/admin/newsletter')).json();
assert.deepEqual(await subscribers(), []);
response = await join(' Reader@Example.com '); assert.equal(response.status, 200); const firstReply = await response.text();
assert.equal(await (await join('reader@example.com')).text(), firstReply);
assert.equal(await (await join('bot@example.com', { company: 'Spam Inc' })).text(), firstReply);
assert.deepEqual((await subscribers()).map(s => s.email), ['reader@example.com']);
for (const bad of ['', 'nope', 'a@b', '=cmd@example.com', 'a"b@example.com', 'a@example.com\nb@example.com', 'x'.repeat(250) + '@example.com']) assert.equal((await join(bad)).status, 400, bad);
assert.equal((await join('other@example.com', { origin: 'https://evil.invalid' })).status, 403);
assert.equal((await join('x'.repeat(3000))).status, 413);
assert.equal((await join('other@example.com', { bindings: { ...env, NEWSLETTER_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429);
assert.equal((await join('other@example.com', { bindings: { ...env, DB: undefined } })).status, 503);
assert.ok((await join('second@example.com', { accept: 'text/html' })).headers.get('Content-Type').startsWith('text/html'));
for (const jwt of [null, 'forged', await token('outsider@example.com'), await token('bryan@woodlands.law', 'wrong-audience')]) for (const [path, method] of [['/api/blog/admin/newsletter', 'GET'], ['/api/blog/admin/newsletter/export', 'GET'], ['/api/blog/admin/newsletter', 'PUT']]) { response = await call(path, { method, jwt, ...(method === 'PUT' ? { body: { email: 'reader@example.com', subscribed: false } } : {}) }); assert.equal(response.status, 403); assert.ok(!(await response.text()).includes('reader@')); }
for (const path of ['/api/newsletter/subscribe', '/api/newsletter', '/api/newsletter/export', '/api/blog/newsletter', '/api/blog/admin/newsletter/', '/api/blog/admin/newsletter/all', '//api/blog/admin/newsletter', '/API/blog/admin/newsletter']) { response = await call(path, { jwt: null }); assert.ok(!(await response.text()).includes('reader@'), path); }
// With Cloudflare Access not configured, even a signed-in address is refused.
assert.equal((await worker.fetch(new Request('https://test.invalid/api/blog/admin/newsletter', { headers: { 'cf-access-jwt-assertion': identity } }), { ...env, ACCESS_AUD: '' })).status, 403);
const setSubscribed = (email, subscribed, options = {}) => call('/api/blog/admin/newsletter', { method: 'PUT', body: { email, subscribed }, ...options });
assert.equal((await setSubscribed('reader@example.com', false, { origin: 'https://evil.invalid' })).status, 403);
assert.equal((await setSubscribed('missing@example.com', false)).status, 404);
assert.equal((await setSubscribed('reader@example.com', false)).status, 200);
response = await call('/api/blog/admin/newsletter/export'); assert.ok(response.headers.get('Content-Disposition').includes('.csv'));
const csv = await response.text(); assert.ok(csv.includes('"second@example.com"')); assert.ok(!csv.includes('reader@'));
assert.ok((await subscribers()).find(s => s.email === 'reader@example.com').unsubscribed_at);
assert.equal((await join('reader@example.com')).status, 200);
assert.equal((await subscribers()).find(s => s.email === 'reader@example.com').unsubscribed_at, null);
// Search engines: the live sitemap follows publishing, every post is linked, and each profile and article describes itself.
const sitemap = async () => (await call('/sitemap.xml', { jwt: null })).text();
const live = await (await call('/api/blog/posts', { jwt: null })).json();
let map = await sitemap();
for (const { slug } of live) assert.ok(map.includes('<loc>https://woodlands.law/wp/' + slug + '</loc>'), slug);
assert.ok(map.includes('<loc>https://woodlands.law/our-team/</loc>')); assert.ok(!map.includes(post.slug)); assert.ok(!map.includes('/admin'));
const found = { ...post, slug: 'isolated-sitemap-test' };
await save('draft', 0, found); assert.ok(!(await sitemap()).includes(found.slug));
await save('publish', 1, found); assert.ok((await sitemap()).includes(found.slug));
await save('unpublish', 2, found); assert.ok(!(await sitemap()).includes(found.slug));
const linked = new Set();
for (let page = 1, seen = 1; page <= seen; page++) {
 const html = await (await call('/news-events?page=' + page, { jwt: null })).text();
 for (const [, slug] of html.matchAll(/href="\/wp\/([a-z0-9-]+)"/g)) linked.add(slug);
 for (const [, next] of html.matchAll(/href="[^"]*\?page=(\d+)"/g)) seen = Math.max(seen, Number(next));
 if (page === 2) assert.ok(html.includes('rel="canonical" href="https://woodlands.law/news-events/?page=2"'));
}
assert.deepEqual(live.map(p => p.slug).filter(slug => !linked.has(slug)), []);
// Link previews: every social tag appears once and describes the page being shared, never the homepage.
const social = html => { const tags = [...html.matchAll(/<meta[^>]*(?:property|name)="((?:og|twitter):[^"]+)" content="([^"]*)"/g)].map(m => [m[1], m[2]]); assert.equal(new Set(tags.map(([name]) => name)).size, tags.length, 'repeated social tag'); return Object.fromEntries(tags); };
for (const { slug, _embedded } of live) {
 const html = await (await call('/wp/' + slug, { jwt: null })).text(); const tags = social(html); const photo = _embedded?.['wp:featuredmedia']?.[0]?.source_url;
 assert.equal(tags['og:type'], 'article', slug); assert.equal(tags['og:url'], 'https://woodlands.law/wp/' + slug); assert.ok(html.includes('>' + tags['og:title'] + ' | Woodlands Law Blog</title>'), slug); assert.ok(tags['og:description'], slug);
 assert.equal(tags['og:image'], new URL(photo || '/2027/waterway-twilight.webp', 'https://woodlands.law').href);
 assert.ok(html.includes('sharer.php?u=' + encodeURIComponent('https://woodlands.law/wp/' + slug)), slug);
}
for (const path of ['/news-events', '/events', '/events/' + longEvent.slug, '/wp/missing-article']) assert.ok(social(await (await call(path, { jwt: null })).text())['og:title'], path);
assert.ok(social(await (await call('/events/' + longEvent.slug, { jwt: null })).text())['og:image'].endsWith(image.url));
for (const page of ['index.html', 'about/index.html', 'practice-areas/insurance-litigation/index.html']) { const html = fs.readFileSync('dist/client/' + page, 'utf8'); assert.ok(html.includes('>' + social(html)['og:title'] + '</title>'), page); }
const schema = html => [...html.matchAll(/<script[^>]*ld\+json[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
const article = schema(await (await call('/wp/' + live[1].slug, { jwt: null })).text()).find(s => s['@type'] === 'BlogPosting');
assert.equal(article.datePublished, live[1].date.slice(0, 10)); assert.equal(article.author.name, live[1]._embedded.author[0].name);
const profile = schema(fs.readFileSync('dist/client/team/bryan-holman/index.html', 'utf8')).find(s => s['@type'] === 'Person');
assert.deepEqual(profile.alumniOf.map(s => s.name), ['South Texas College of Law', 'Texas A&M University', 'Blinn College']);
assert.equal(article.author['@id']?.endsWith('/#person'), true);
console.log('PASS: 83 recovered posts and media; verified domain-wide JWT sign-in; rejected forged, expired, wrong-audience and outsider tokens; private article and event drafts; publishing and unpublishing; event photos, descriptions and SSR routes; valid Central dates and times; safe HTML; concurrent-edit protection; image persistence; legacy routes; newsletter sign-ups saved, staff-only list, removal and download.');
