import '../blog-editor.css';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import ArticleEditor from '@/components/blog/ArticleEditor';
import EventEditor from '@/components/blog/EventEditor';
import NewsletterAdmin from '@/components/blog/NewsletterAdmin';

const sections = ['Articles', 'Events', 'Newsletter'] as const;

const BlogEditorPage = () => {
  const [section, setSection] = useState<typeof sections[number]>('Articles');
  return <div className="blog-editor-page">
    <Helmet><title>Website editor | Woodlands Law</title><meta name="robots" content="noindex,nofollow" /></Helmet>
    <header className="editor-heading">
      <h1>Website editor</h1>
      <nav className="editor-tabs" aria-label="Editor sections">{sections.map(name => <button key={name} type="button" aria-pressed={section === name} onClick={() => setSection(name)}>{name}</button>)}</nav>
      <a href="/cdn-cgi/access/logout?returnTo=https%3A%2F%2Fwoodlands.law%2Fadmin%2Fblog">Sign out</a>
    </header>
    {/* Articles and events stay open in the background, so switching tabs never loses unsaved work. */}
    <div hidden={section !== 'Articles'}><ArticleEditor /></div>
    <div hidden={section !== 'Events'}><EventEditor /></div>
    {section === 'Newsletter' && <NewsletterAdmin />}
  </div>;
};
export default BlogEditorPage;
