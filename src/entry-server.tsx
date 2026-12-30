import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppShell from './AppShell';
import { origin, description as defaultDescription } from './components/StructuredData';
import { BlogDataProvider, EventDataProvider } from './components/blog/BlogDataContext';
import { initialPosts, initialEvents, type WordPressPost, type WordPressEvent } from './services/wordPressService';

// Social crawlers use the first tag they find, so each social tag appears once and describes this page.
function headTags({ title, meta, link, script }: HelmetServerState) {
  const [titleTag, metaTags, linkTags] = [title.toString(), meta.toString(), link.toString()];
  const social = {
    'og:title': /<title[^>]*>([^<]*)/.exec(titleTag)?.[1] || 'Woodlands Law',
    'og:description': /name="description" content="([^"]*)"/.exec(metaTags)?.[1] || defaultDescription,
    'og:type': 'website',
    'og:url': /rel="canonical" href="([^"]*)"/.exec(linkTags)?.[1],
    'og:site_name': 'Woodlands Law',
    'og:locale': 'en_US',
    'og:image': origin + '/2027/waterway-twilight.webp',
  };
  // X reads the og: tags for everything except the card style.
  const missing = Object.entries(social)
    .filter(([name, content]) => content && !metaTags.includes(`property="${name}"`))
    .map(([name, content]) => `<meta property="${name}" content="${content}"/>`);
  return [titleTag, metaTags, ...missing, '<meta name="twitter:card" content="summary_large_image"/>', linkTags, script.toString()].filter(Boolean).join('\n    ');
}

export function render(url: string, posts: WordPressPost[] = initialPosts, events: WordPressEvent[] = initialEvents) {
  const helmetContext = {} as { helmet: HelmetServerState };
  const queryClient = new QueryClient();

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <BlogDataProvider posts={posts}><EventDataProvider events={events}><AppShell /></EventDataProvider></BlogDataProvider>
        </StaticRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;

  return { html, head: headTags(helmet) };
}
