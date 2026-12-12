// Cloudflare Pages only. Never build or deploy the production Worker here.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'vite';

if (process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== '2027-redesign') {
  throw new Error('Only 2027-redesign can deploy to the staging project.');
}

const output = 'dist/client';
const staging = {
  name: 'woodlands-staging',
  enforce: 'pre',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      return html.replace(/<!-- Google Tag Manager[\s\S]*?<!-- End Google Tag Manager[^>]*-->/g, '')
        .replace('</head>', '<meta name="robots" content="noindex,nofollow,noarchive"></head>');
    },
  },
  transform(source, id) {
    if (id.endsWith('/src/services/wordPressService.ts')) {
      // Use the very same static snapshots on the server and in the browser.
      return source.replace(/if\s*\(typeof window === 'undefined'\) return initial/g, 'return initial');
    }
    if (!id.includes('/src/') || !id.endsWith('.tsx')) return;
    return source
      .replace(/import .* from ["']@calcom\/embed-react["'];?/g,
        'const Cal = () => null; const getCalApi = async () => () => {};')
      .replace(/https:\/\/n8n\.twlf\.(?:app|dev)\/[^"'\s]+/g, '/disabled')
      .replace('<Route path="/admin/blog" element={<BlogEditorPage />} />', '')
      .replace(/(<form\b[^>]*>)/g,
        '$1<p role="note" className="col-span-full mb-4 font-semibold">Preview only. Submissions and appointment booking are disabled.</p><fieldset disabled style={{display:"contents"}}>')
      .replaceAll('</form>', '</fieldset></form>');
  },
};

await build({ plugins: [staging], build: { outDir: output } });
await build({ plugins: [staging], build: { ssr: 'src/entry-server.tsx', outDir: 'dist/server' } });
execFileSync(process.execPath, ['scripts/prerender.js'], { stdio: 'inherit' });

writeFileSync(output + '/_headers', [
  '/*',
  '  X-Robots-Tag: noindex, nofollow, noarchive',
  "  Content-Security-Policy: connect-src 'self'; form-action 'none'; frame-src https://www.google.com; base-uri 'self'",
  '',
].join('\n'));
writeFileSync(output + '/robots.txt', 'User-agent: *\nDisallow: /\n');
const schedule = readFileSync(output + '/schedule/index.html', 'utf8');
if (!schedule.includes('Preview only.') || !schedule.includes('noindex') || schedule.includes('googletagmanager.com')) {
  throw new Error('Staging protections missing.');
}
