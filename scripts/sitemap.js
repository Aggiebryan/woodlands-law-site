const origin = 'https://woodlands.law';
const xml = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Addresses match each page's canonical link, so crawlers never land on a redirect.
const withSlash = path => path === '/' ? path : path + '/';

export function buildSitemap(routes, posts, events) {
  const categories = [...new Set(posts.flatMap(post => post.categories))].sort((a, b) => a - b);
  const pages = [
    ...routes.map(path => ({ path: path === '/events' ? path : withSlash(path) })),
    ...posts.map(post => ({ path: '/wp/' + post.slug, date: post.date.slice(0, 10) })),
    ...categories.map(id => ({ path: '/wp/category/' + id })),
    ...events.map(event => ({ path: '/events/' + event.slug })),
  ];
  const urls = pages.map(({ path, date }) => `  <url><loc>${xml(origin + path)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
