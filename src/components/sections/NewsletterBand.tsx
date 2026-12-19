import { FormEvent, useState } from 'react';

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
      <div className="mx-auto max-w-[850px] px-6 py-14">
        <p className="campaign-label">PFF / Dispatch</p>
        <h2 className="mt-2 text-3xl sm:text-5xl">Newsletter preview</h2>
        <p className="mt-3">Try the form locally. This demo does not send or store your email.</p>
        <form onSubmit={submit} className="mt-6 grid gap-4">
          <label htmlFor="preview-email" className="font-bold">Email address</label>
          <input id="preview-email" type="email" value={email} onChange={e => { setEmail(e.target.value); setMessage(''); }}
            required autoComplete="off" placeholder="name@example.com" className="preview-input" />
          <label className="flex items-start gap-3">
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required className="mt-1 h-5 w-5 shrink-0" />
            <span>I agree to local validation of the email I enter. Read the <a href="#privacy" className="underline">Privacy Policy</a>.</span>
          </label>
          <button type="submit" className="campaign-button primary justify-self-start">Preview form</button>
          <p role="status" aria-live="polite">{message}</p>
        </form>
      </div>
    </section>
  );
}
