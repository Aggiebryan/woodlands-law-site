import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export type Action = 'draft' | 'publish' | 'unpublish';
export type Entry = { revision: number; published: boolean; hasDraft: boolean };
type Props = { noun: 'article' | 'event'; entry: Entry; message: string; dirty: boolean; busy: boolean; preview: boolean; liveUrl: string; onPreview: () => void; onSave: (action: Action) => void };

export const statusText = (entry: Entry) => !entry.published ? 'Draft' : entry.hasDraft ? 'Published, with newer draft changes' : 'Published';

/** Warns before the browser closes a page that has unsaved work. */
export function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
}

export default function EditorBar({ noun, entry, message, dirty, busy, preview, liveUrl, onPreview, onSave }: Props) {
  const [asking, setAsking] = useState<'publish' | 'unpublish' | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => { // The formatting toolbar sticks just below this bar, whatever its height.
    const element = bar.current!;
    const observer = new ResizeObserver(() => element.parentElement?.style.setProperty('--editor-bar', element.offsetHeight + 'px'));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={bar} className="editor-bar">
    <div className="editor-document-actions">
      <p role="status">{message || (dirty ? 'Unsaved changes' : statusText(entry))}</p>
      <div>
        {entry.published && <button type="button" className="editor-takedown" disabled={busy} onClick={() => setAsking('unpublish')}>Take off the website</button>}
        {entry.published && <a href={liveUrl} target="_blank" rel="noreferrer">View on website</a>}
        <Button variant="outline" disabled={busy} onClick={onPreview}>{preview ? 'Back to editing' : 'Preview'}</Button>
        <Button variant="outline" disabled={busy} onClick={() => onSave('draft')}>Save draft</Button>
        <Button disabled={busy} onClick={() => setAsking('publish')}>{busy ? 'Working…' : entry.published ? 'Publish changes' : 'Publish'}</Button>
      </div>
    </div>
    {asking && <div className="editor-confirm" role="alert">
      <p>{asking === 'publish' ? `Put this ${noun} on the public website now?` : `Take this ${noun} off the public website? It stays here as a draft.`}</p>
      <Button size="sm" autoFocus disabled={busy} onClick={() => { setAsking(null); onSave(asking); }}>{asking === 'publish' ? 'Yes, publish' : 'Yes, take it down'}</Button>
      <Button size="sm" variant="outline" onClick={() => setAsking(null)}>Cancel</Button>
    </div>}
  </div>;
}
