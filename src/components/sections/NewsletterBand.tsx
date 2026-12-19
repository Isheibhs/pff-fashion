import { FormEvent, useState } from 'react';
import { StatusButton } from '../ui/hairline/status-button';

export function NewsletterBand() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) return;
    setEmail('');
    setConsent(false);
    setMessage('Preview complete. No email was sent or saved.');
  };
  return (
    <section className="newsletter-panel">
      <div className="newsletter-inner">
        <div>
          <h2>Newsletter preview</h2>
          <p>Try the form locally. This demo does not send or store your email.</p>
        </div>
        <form onSubmit={submit} className="grid gap-3">
          <label htmlFor="preview-email">Email address</label>
          <input id="preview-email" type="email" value={email} onChange={e => { setEmail(e.target.value); setMessage(''); }}
            required autoComplete="off" placeholder="name@example.com" className="preview-input" />
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required className="mt-1 h-5 w-5 shrink-0" />
            <span>I agree to local validation of the email I enter.</span>
          </label>
          <a className="newsletter-policy-link" href="#privacy">Read the Privacy Policy</a>
          <StatusButton
            type="submit"
            status={message ? 'success' : 'idle'}
            labels={{ idle: 'Preview form', success: 'Preview complete' }}
            className="hairline-status justify-self-start"
          />
          <p role="status" aria-live="polite">{message}</p>
        </form>
      </div>
    </section>
  );
}
