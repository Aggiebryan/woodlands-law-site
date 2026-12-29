import { useId, useState, type FormEvent } from 'react';

const NewsletterSignup = () => {
  const id = useId();
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [message, setMessage] = useState('');
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => body.append(key, String(value)));
    setState('sending');
    setMessage('');
    const failed = 'We could not save your email address. Please try again later or call (832) 626-0116.';
    try {
      const response = await fetch('/api/newsletter/subscribe', { method: 'POST', headers: { Accept: 'application/json' }, body });
      const data = await response.json().catch(() => ({}));
      setMessage(response.ok && data.message ? data.message : data.error || failed);
      setState(response.ok && data.message ? 'done' : 'idle');
    } catch {
      setMessage(failed);
      setState('idle');
    }
  };
  return (
    <div className="bg-law-purple p-6 rounded text-white">
      <h3 className="font-serif text-xl font-bold mb-3">Stay Updated</h3>
      <p className="text-white/80 mb-4 text-sm">Subscribe to our newsletter for the latest legal updates and event announcements.</p>
      {state !== 'done' && (
        <form method="post" action="/api/newsletter/subscribe" onSubmit={submit}>
          <label htmlFor={id} className="sr-only">Your email address</label>
          <input
            id={id}
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="Your Email Address"
            className="w-full p-2 mb-3 rounded text-gray-800 font-serif"
          />
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={state === 'sending'} className="w-full btn-gold-metallic py-2 rounded font-serif">
            {state === 'sending' ? 'Subscribing…' : 'Subscribe'}
          </button>
        </form>
      )}
      <p role="status" className={message ? 'mt-3 text-sm' : ''}>{message}</p>
    </div>
  );
};

export default NewsletterSignup;
