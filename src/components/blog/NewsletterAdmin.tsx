import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Subscriber = { email: string; subscribed_at: string; unsubscribed_at: string | null };
const day = (value: string) => new Date(value).toLocaleDateString('en-US', { timeZone: 'America/Chicago', dateStyle: 'medium' });

export default function NewsletterAdmin() {
  const [people, setPeople] = useState<Subscriber[] | null>(null);
  const [message, setMessage] = useState('Loading the newsletter list…');
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    fetch('/api/blog/admin/newsletter').then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setPeople(data); setMessage('');
    }).catch(error => setMessage(error.message || 'The newsletter list could not be loaded. Reload the page.'));
  }, []);
  const change = async (person: Subscriber) => {
    const subscribed = !!person.unsubscribed_at;
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/blog/admin/newsletter', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: person.email, subscribed }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setPeople(all => all && all.map(item => item.email === person.email ? { ...item, unsubscribed_at: subscribed ? null : new Date().toISOString() } : item));
      setMessage(subscribed ? `${person.email} is back on the list.` : `${person.email} was removed and will not be in the download.`);
    } catch (error) {
      setMessage((error as Error).message || 'That change could not be saved. Please try again.');
    } finally { setBusy(false); }
  };
  const active = people?.filter(person => !person.unsubscribed_at).length ?? 0;
  const shown = people?.filter(person => person.email.includes(search.trim().toLowerCase())) ?? [];
  return <>
    <p role="status" className="editor-status">{message}</p>
    {people && <section className="editor-document">
      <div className="editor-document-actions">
        <span>{active === 1 ? '1 person' : `${active} people`} on the newsletter list</span>
        {active > 0 && <Button asChild><a href="/api/blog/admin/newsletter/export" download><Download /> Download spreadsheet</a></Button>}
      </div>
      {people.length === 0 ? <div className="editor-empty"><h2>No sign-ups yet.</h2><p>Addresses appear here when visitors use the newsletter box on the News &amp; Events, blog, and event pages.</p></div> : <>
        <label htmlFor="newsletter-search">Find an email address</label>
        <Input id="newsletter-search" value={search} onChange={event => setSearch(event.target.value)} />
        <p className="editor-help">The download has only the people on the list. Remove anyone who asks to stop receiving the newsletter.</p>
        <div className="overflow-x-auto"><table className="w-full text-left text-sm font-sans">
          <thead><tr className="border-b"><th scope="col" className="py-2 pr-4">Email</th><th scope="col" className="py-2 pr-4">Signed up</th><th scope="col" className="py-2"><span className="sr-only">Change</span></th></tr></thead>
          <tbody>{shown.map(person => <tr key={person.email} className="border-b">
            <td className="py-2 pr-4 break-all">{person.email}</td>
            <td className="py-2 pr-4 whitespace-nowrap">{day(person.subscribed_at)}{person.unsubscribed_at && <span className="block text-gray-600">Removed {day(person.unsubscribed_at)}</span>}</td>
            <td className="py-2 text-right"><Button variant="outline" size="sm" disabled={busy} aria-label={`${person.unsubscribed_at ? 'Put back' : 'Remove'} ${person.email}`} onClick={() => void change(person)}>{person.unsubscribed_at ? 'Put back' : 'Remove'}</Button></td>
          </tr>)}</tbody>
        </table></div>
        {shown.length === 0 && <p className="editor-help">No address matches that search.</p>}
      </>}
    </section>}
  </>;
}
