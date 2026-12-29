import { lazy, Suspense, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { articleProse } from '@/lib/article-prose';
import { blogText } from '@/lib/blog-text';
import { centralDate, eventDay, formatEventDate, formatEventTime } from '@/lib/event-date';
import type { WordPressEvent } from '@/services/wordPressService';
import EditorBar, { statusText, useUnsavedWarning, type Action, type Entry as Status } from './editor/EditorBar';
import PhotoField from './editor/PhotoField';
import { staffRequest, toSlug } from './editor/api';

// Loaded only when someone opens a document, so website visitors never download the editor.
const RichTextEditor = lazy(() => import('./editor/RichTextEditor'));
type Entry = Status & { event: WordPressEvent };
const plainTitle = (entry: Entry): Entry => ({ ...entry, event: { ...entry.event, title: { rendered: blogText(entry.event.title.rendered) }, event_location: blogText(entry.event.event_location || '') } });

export default function EventEditor() {
  const [items, setItems] = useState<Entry[]>([]), [loaded, setLoaded] = useState(false), [loadError, setLoadError] = useState('');
  const [current, setCurrent] = useState<Entry | null>(null), [opened, setOpened] = useState(0);
  const [search, setSearch] = useState(''), [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false), [uploading, setUploading] = useState(false), [dirty, setDirty] = useState(false), [preview, setPreview] = useState(false);
  const [pending, setPending] = useState<Entry | null>(null);
  const busy = saving || uploading;
  useUnsavedWarning(dirty);
  useEffect(() => { staffRequest('/api/blog/admin/events').then(data => { setItems(data); setLoaded(true); }).catch(error => setLoadError(error.message)); }, []);

  const choose = (entry: Entry, discard = false) => {
    if (busy) return;
    if (dirty && !discard) { setPending(entry); return; }
    setCurrent(plainTitle(structuredClone(entry))); setOpened(count => count + 1);
    setPending(null); setDirty(false); setPreview(false); setMessage('');
  };
  const update = (patch: Partial<WordPressEvent>) => { setCurrent(entry => entry && { ...entry, event: { ...entry.event, ...patch } }); setDirty(true); setMessage(''); };
  const newEvent = () => choose({ event: { id: Date.now(), slug: '', date: new Date().toISOString(), title: { rendered: '' }, excerpt: { rendered: '' }, content: { rendered: '' }, event_date: centralDate(), event_time: '18:00', _embedded: {} }, revision: 0, published: false, hasDraft: true });

  const event = current?.event;
  const addressFixed = !!current?.revision || items.some(entry => entry.event.id === event?.id);
  const save = async (action: Action) => {
    if (!current || !event || busy) return;
    if (!event.title.rendered.trim()) { setMessage('Add a title first.'); return; }
    if (!addressFixed && items.some(entry => entry.event.slug === event.slug)) { setMessage('Another event already uses this web address. Change it under Details.'); return; }
    setSaving(true); setMessage('Saving…');
    try {
      const data: Entry = await staffRequest('/api/blog/admin/events', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event, revision: current.revision, action }) });
      setCurrent(plainTitle(data)); setDirty(false);
      setItems(all => [data, ...all.filter(entry => entry.event.slug !== data.event.slug)]);
      setMessage(action === 'publish' ? 'Published. Visitors can see it now.' : action === 'unpublish' ? 'Taken off the website and kept as a draft.' : data.published ? 'Draft saved. The website still shows the published version.' : 'Draft saved.');
    } catch (error) { setMessage((error as Error).message); } finally { setSaving(false); }
  };
  const photo = event?._embedded?.['wp:featuredmedia']?.[0];
  const words = search.trim().toLowerCase();
  const found = items.filter(entry => blogText(entry.event.title.rendered).toLowerCase().includes(words));

  return <div className="editor-layout">
    <aside className="editor-articles">
      <Button onClick={newEvent} disabled={!loaded || busy}><Plus />New event</Button>
      <label htmlFor="event-search">Find an event</label><Input id="event-search" value={search} onChange={change => setSearch(change.target.value)} />
      {!loaded && <p className="editor-help" role="status">{loadError || 'Loading events…'}</p>}
      {loaded && !found.length && <p className="editor-help">{words ? 'No event has that in its title.' : 'No events yet.'}</p>}
      <div className="article-list">{found.map(entry => <button key={entry.event.slug} aria-current={event?.slug === entry.event.slug} onClick={() => choose(entry)}><strong>{blogText(entry.event.title.rendered)}</strong><span>{formatEventDate(entry.event)}</span><span>{statusText(entry)}</span></button>)}</div>
    </aside>
    <section className="editor-document" aria-label="Event">
      {pending && <div className="editor-confirm" role="alert"><p>This event has unsaved changes. Leave them behind?</p><Button size="sm" onClick={() => choose(pending, true)}>Discard changes</Button><Button size="sm" variant="outline" onClick={() => setPending(null)}>Keep editing</Button></div>}
      {!current || !event ? <div className="editor-empty"><h2>Choose an event, or add a new one</h2><p>Nothing appears on the website until you publish it.</p></div> : <>
        <EditorBar key={opened} noun="event" entry={current} message={message} dirty={dirty} busy={busy} preview={preview} liveUrl={'/events/' + event.slug} onPreview={() => setPreview(!preview)} onSave={action => void save(action)} />
        <div hidden={preview}>
          <fieldset className="editor-plain" disabled={saving}>
            <label htmlFor="event-title">Title</label><Input id="event-title" className="editor-title" maxLength={250} value={event.title.rendered} onChange={change => update({ title: { rendered: change.target.value }, ...(addressFixed ? {} : { slug: toSlug(change.target.value) }) })} />
            <div className="field-row">
              <div><label htmlFor="event-date">First day</label><Input id="event-date" type="date" value={eventDay(event)} onChange={change => update({ event_date: change.target.value })} /></div>
              <div><label htmlFor="event-end-date">Last day, if more than one</label><Input id="event-end-date" type="date" min={eventDay(event)} value={event.event_end_date || ''} onChange={change => update({ event_end_date: change.target.value })} /></div>
              <div><label htmlFor="event-time">Starts</label><Input id="event-time" type="time" value={event.event_time || ''} onChange={change => update({ event_time: change.target.value })} /></div>
              <div><label htmlFor="event-end-time">Ends, if known</label><Input id="event-end-time" type="time" value={event.event_end_time || ''} onChange={change => update({ event_end_time: change.target.value })} /></div>
            </div>
            <p className="editor-help">Times are Central Time. With no start time, the website says "Time TBA." The event moves to Past Events the day after it ends.</p>
          </fieldset>
          <PhotoField id="event-photo" label="Event photo" help="Appears with the event everywhere on the website. Large photos are resized for you." photo={photo} onMessage={setMessage} onUploading={setUploading} onChange={media => { setCurrent(entry => entry && { ...entry, event: { ...entry.event, _embedded: { ...entry.event._embedded, 'wp:featuredmedia': media ? [media] : [] } } }); setDirty(true); }} />
          <Suspense fallback={<p className="editor-help">Opening the editor…</p>}><RichTextEditor key={opened} id="event-body" label="Event description" placeholder="Describe the event here" value={event.content?.rendered || ''} disabled={saving} onChange={html => update({ content: { rendered: html } })} onMessage={setMessage} onUploading={setUploading} /></Suspense>
          <fieldset className="editor-details" disabled={saving}><legend>Details</legend>
            <label htmlFor="event-location">Location</label><Input id="event-location" value={event.event_location || ''} onChange={change => update({ event_location: change.target.value })} />
            <label htmlFor="event-registration">Registration link</label><Input id="event-registration" placeholder="https://" value={event.registration_link || ''} onChange={change => update({ registration_link: change.target.value })} /><p className="editor-help">If you leave it blank, the Register button opens the scheduling page.</p>
            <label htmlFor="event-slug">Web address</label><Input id="event-slug" disabled={addressFixed} value={event.slug} onChange={change => update({ slug: change.target.value })} /><p className="editor-help">woodlands.law/events/{event.slug || 'your-event'}{addressFixed && '. This stays the same so that existing links keep working.'}</p>
          </fieldset>
        </div>
        {preview && <article className="editor-preview"><h1>{event.title.rendered || 'Untitled'}</h1><p>{formatEventDate(event)}<br />{formatEventTime(event)}{event.event_location && <><br />{event.event_location}</>}</p>{photo && <img src={photo.source_url} alt={photo.alt_text || ''} />}<div className={articleProse} dangerouslySetInnerHTML={{ __html: event.content?.rendered || '' }} /></article>}
      </>}
    </section>
  </div>;
}
