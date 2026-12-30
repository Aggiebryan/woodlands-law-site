import { handleApi, publishedPosts, type Env } from './blog';
import { isEditor } from './auth';
import { handleEventsApi, publishedEvents } from './events';
import { handleNewsletter } from './newsletter';
import { handleIntake } from './intake';
import { render } from '../src/entry-server';
import routes from '../content/routes.json';
import { buildSitemap } from '../scripts/sitemap.js';
import template from '../dist/template.html';
const htmlResponse = (html: string, status = 200) => new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    try {
      const legacyPath = url.pathname.replace(/\/$/, "");
      const redirects: Record<string, string> = { "/team/gwendolyn-simpson": "/team/gwendolyn-rees/", "/service/civil-litigation": "/practice-areas/civil-litigation/" };
      if (redirects[legacyPath]) return Response.redirect(new URL(redirects[legacyPath] + url.search, url.origin).toString(), 301);
      if (url.pathname === '/api/blog/events' || url.pathname === '/api/blog/admin/events') return await handleEventsApi(request, env);
      const newsletter = await handleNewsletter(request, env);
      if (newsletter) return newsletter;
      const intake = await handleIntake(request, env);
      if (intake) return intake;
      if (url.pathname.startsWith('/api/blog/')) return await handleApi(request, env);
      if (url.pathname === '/sitemap.xml') return new Response(buildSitemap(routes, await publishedPosts(env), await publishedEvents(env)), { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
      if (url.pathname.startsWith('/admin')) {
        if (!await isEditor(request, env)) return htmlResponse('<h1>Blog editor sign-in</h1><p>Sign in through Cloudflare Access with your @woodlands.law email address.</p><p>If sign-in is not available yet, the private editor is awaiting activation.</p>', 403);
        // Cloudflare Access can return people to its own wildcard path (/admin/*) after sign-in.
        if (url.pathname.replace(/\/$/, '') !== '/admin/blog') return Response.redirect(new URL('/admin/blog', url.origin).toString(), 302);
      }
      const path = url.pathname.replace(/\/$/, '');
      if (path === '/blog' || path.startsWith('/blog/') || path.startsWith('/wp/') || path === '/news-events' || path === '/admin/blog' || path === '/events' || path.startsWith('/events/')) {
        const posts = await publishedPosts(env);
        const events = await publishedEvents(env);
        const slug = /^\/(?:blog|wp)\/(?!category\/)(.+)$/.exec(path)?.[1];
        const article = slug ? posts.find(p => p.slug === slug) : null;
        const eventSlug = /^\/events\/(.+)$/.exec(path)?.[1];
        const exists = (!slug || !!article) && (!eventSlug || events.some(event => event.slug === eventSlug));
        const initialPosts = slug ? article ? [article, ...posts.filter(p => p.id !== article.id && p.categories.some(id => article.categories.includes(id))).slice(0, 3)] : [] : posts;
        const { html, head } = render(path + url.search, initialPosts, events);
        const data = JSON.stringify(initialPosts).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
        const eventData = JSON.stringify(events).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
        return htmlResponse(template.replace('<!--app-html-->', html).replace('<!--head-tags-->', () => head).replace('</head>', `<script>window.__BLOG_POSTS__=${data};window.__BLOG_EVENTS__=${eventData}</script></head>`), exists ? 200 : 404);
      }
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error('Blog request failed', error);
      return url.pathname.startsWith('/api/') ? Response.json({ error: 'Unable to load or save the blog. Please try again.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } }) : htmlResponse('<h1>We will be right back.</h1><p>Please call <a href="tel:+18326260116">(832) 626-0116</a>.</p>', 503);
    }
  }
};
