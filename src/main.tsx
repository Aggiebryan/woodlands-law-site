import '@fontsource/libre-caslon-display/400.css';
import '@fontsource/libre-caslon-text/400.css';
import '@fontsource/libre-caslon-text/400-italic.css';
import '@fontsource-variable/instrument-sans';
import './index.css';
import './redesign.css';

const rootEl = document.getElementById('root')!;

if (rootEl.innerHTML.trim()) {
  // Pre-rendered HTML exists — hydrate for SPA behavior
  import('./entry-client');
} else {
  // Dev mode or no pre-rendered content — full client render
  import('react-dom/client').then(({ createRoot }) => {
    import('./App').then(({ default: App }) => {
      createRoot(rootEl).render(<App />);
    });
  });
}
