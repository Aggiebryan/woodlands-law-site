import { lazy, Suspense, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { blogText } from '@/lib/blog-text';
import { articleProse } from '@/lib/article-prose';
import { centralDate } from '@/lib/event-date';
import { initialCategories, type WordPressPost } from '@/services/wordPressService';
import EditorBar, { statusText, useUnsavedWarning, type Action, type Entry as Status } from './editor/EditorBar';
import PhotoField from './editor/PhotoField';
import { staffRequest, toSlug } from './editor/api';

// Loaded only when someone opens a document, so website visitors never download the editor.
const RichTextEditor = lazy(() => import('./editor/RichTextEditor'));
type Entry = Status & { post: WordPressPost };
const plainTitle = (entry: Entry): Entry => ({ ...entry, post: { ...entry.post, title: { rendered: blogText(entry.post.title.rendered) } } });
const opening = (html: string) => {
  const text = blogText(html.replace(/<\/(?:p|h[1-6]|li|div)>/gi, ' ')).replace(/\s+/g, ' ');
  return text.length <= 220 ? text : text.slice(0, 220).replace(/\s+\S*$/, '') + '…';
};

export default function ArticleEditor() {
  const [items, setItems] = useState<Entry[]>([]), [loaded, setLoaded] = useState(false), [loadError, setLoadError] = useState('');
  const [current, setCurrent] = useState<Entry | null>(null), [intro, setIntro] = useState(''), [opened, setOpened] = useState(0);
  const [search, setSearch] = useState(''), [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false), [uploading, setUploading] = useState(false), [dirty, setDirty] = useState(false), [preview, setPreview] = useState(false);
  const [pending, setPending] = useState<Entry | null>(null);
  const busy = saving || uploading;
  useUnsavedWarning(dirty);
  useEffect(() => { staffRequest('/api/blog/admin').then(data => { setItems(data); setLoaded(true); }).catch(error => setLoadError(error.message)); }, []);

  const choose = (entry: Entry, discard = false) => {
    if (busy) return;
    if (dirty && !discard) { setPending(entry); return; }
    setCurrent(plainTitle(structuredClone(entry))); setIntro(blogText(entry.post.excerpt.rendered)); setOpened(count => count + 1);
    setPending(null); setDirty(false); setPreview(false); setMessage('');
  };
  const update = (patch: Partial<WordPressPost>) => { setCurrent(entry => entry && { ...entry, post: { ...entry.post, ...patch } }); setDirty(true); setMessage(''); };
  const embed = (patch: WordPressPost['_embedded']) => setCurrent(entry => entry && { ...entry, post: { ...entry.post, _embedded: { ...entry.post._embedded, ...patch } } });
  const newArticle = () => choose({ post: { id: Date.now(), slug: '', date: centralDate() + 'T12:00:00', title: { rendered: '' }, excerpt: { rendered: '' }, content: { rendered: '' }, categories: [], _embedded: { author: [{ name: 'Woodlands Law' }] } }, revision: 0, published: false, hasDraft: true });

  const post = current?.post;
  const addressFixed = !!current?.revision || items.some(entry => entry.post.id === post?.id);
  const save = async (action: Action) => {
    if (!current || !post || busy) return;
    if (!post.title.rendered.trim()) { setMessage('Add a title first.'); return; }
    if (action === 'publish' && !blogText(post.content?.rendered || '') && !/<(img|iframe)/.test(post.content?.rendered || '')) { setMessage('Write something before publishing.'); return; }
    if (!addressFixed && items.some(entry => entry.post.slug === post.slug)) { setMessage('Another article already uses this web address. Change it under Details.'); return; }
    setSaving(true); setMessage('Saving…');
    try {
      const sent = action === 'publish' && !intro.trim() ? { ...post, excerpt: { rendered: opening(post.content?.rendered || '') } } : post;
      const data: Entry = await staffRequest('/api/blog/admin', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ post: sent, revision: current.revision, action }) });
      setCurrent(plainTitle(data)); setIntro(blogText(data.post.excerpt.rendered)); setDirty(false);
      setItems(all => [data, ...all.filter(entry => entry.post.slug !== data.post.slug)]);
      setMessage(action === 'publish' ? 'Published. Visitors can see it now.' : action === 'unpublish' ? 'Taken off the website and kept as a draft.' : data.published ? 'Draft saved. The website still shows the published version.' : 'Draft saved.');
    } catch (error) { setMessage((error as Error).message); } finally { setSaving(false); }
  };
  const photo = post?._embedded?.['wp:featuredmedia']?.[0];
  const words = search.trim().toLowerCase();
  const found = items.filter(entry => blogText(entry.post.title.rendered).toLowerCase().includes(words));

  return <div className="editor-layout">
    <aside className="editor-articles">
      <Button onClick={newArticle} disabled={!loaded || busy}><Plus />New article</Button>
      <label htmlFor="article-search">Find an article</label><Input id="article-search" value={search} onChange={event => setSearch(event.target.value)} />
      {!loaded && <p className="editor-help" role="status">{loadError || 'Loading articles…'}</p>}
      {loaded && !found.length && <p className="editor-help">No article has that in its title.</p>}
      <div className="article-list">{found.map(entry => <button key={entry.post.slug} aria-current={post?.slug === entry.post.slug} onClick={() => choose(entry)}><strong>{blogText(entry.post.title.rendered)}</strong><span>{statusText(entry)}</span></button>)}</div>
    </aside>
    <section className="editor-document" aria-label="Article">
      {pending && <div className="editor-confirm" role="alert"><p>This article has unsaved changes. Leave them behind?</p><Button size="sm" onClick={() => choose(pending, true)}>Discard changes</Button><Button size="sm" variant="outline" onClick={() => setPending(null)}>Keep writing</Button></div>}
      {!current || !post ? <div className="editor-empty"><h2>Choose an article, or start a new one</h2><p>Nothing appears on the website until you publish it.</p></div> : <>
        <EditorBar key={opened} noun="article" entry={current} message={message} dirty={dirty} busy={busy} preview={preview} liveUrl={'/blog/' + post.slug} onPreview={() => setPreview(!preview)} onSave={action => void save(action)} />
        <div hidden={preview}>
          <label htmlFor="post-title">Title</label><Input id="post-title" className="editor-title" maxLength={250} disabled={saving} value={post.title.rendered} onChange={event => update({ title: { rendered: event.target.value }, ...(addressFixed ? {} : { slug: toSlug(event.target.value) }) })} />
          <PhotoField id="post-image" label="Main photo" help="Appears at the top of the article and in the article list. Large photos are resized for you." photo={photo} onMessage={setMessage} onUploading={setUploading} onChange={media => { embed({ 'wp:featuredmedia': media ? [media] : [] }); setDirty(true); }} />
          <Suspense fallback={<p className="editor-help">Opening the editor…</p>}><RichTextEditor key={opened} id="post-body" label="Article text" placeholder="Write the article here" value={post.content?.rendered || ''} disabled={saving} onChange={html => update({ content: { rendered: html } })} onMessage={setMessage} onUploading={setUploading} /></Suspense>
          <fieldset className="editor-details" disabled={saving}><legend>Details</legend>
            <label htmlFor="post-excerpt">Short introduction</label><Textarea id="post-excerpt" value={intro} onChange={event => { setIntro(event.target.value); update({ excerpt: { rendered: event.target.value } }); }} /><p className="editor-help">Shown in the article list and in search results. If you leave it blank, the opening of the article is used when you publish.</p>
            <div className="field-row"><div><label htmlFor="post-date">Date shown</label><Input id="post-date" type="date" value={post.date.slice(0, 10)} onChange={event => update({ date: event.target.value ? event.target.value + 'T12:00:00' : '' })} /></div>
              <div><label htmlFor="post-author">Author</label><Input id="post-author" value={post._embedded?.author?.[0]?.name || ''} onChange={event => { embed({ author: [{ name: event.target.value }] }); setDirty(true); }} /></div></div>
            <div role="group" aria-labelledby="post-categories" className="editor-categories"><p id="post-categories">Categories</p>{Object.entries(initialCategories).map(([id, name]) => <label key={id}><Checkbox checked={post.categories.includes(Number(id))} onCheckedChange={checked => update({ categories: checked ? [...post.categories, Number(id)] : post.categories.filter(category => category !== Number(id)) })} />{name}</label>)}</div>
            <label htmlFor="post-slug">Web address</label><Input id="post-slug" disabled={addressFixed} value={post.slug} onChange={event => update({ slug: event.target.value })} /><p className="editor-help">woodlands.law/blog/{post.slug || 'your-article'}{addressFixed && '. This stays the same so that existing links keep working.'}</p>
          </fieldset>
        </div>
        {preview && <article className="editor-preview"><h1>{post.title.rendered || 'Untitled'}</h1>{photo && <img src={photo.source_url} alt={photo.alt_text || ''} />}<div className={articleProse} dangerouslySetInnerHTML={{ __html: post.content?.rendered || '' }} /></article>}
      </>}
    </section>
  </div>;
}
