import { FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EditorialReveal } from '../motion/MotionPrimitives';

export function NewsletterBand() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setFeedback('You are on the preview list — local demo confirmation only (no email stored).');
    setEmail('');
  };

  return (
    <section className="bg-[#DFD7C8]/45 border-t border-[#E2DDD3]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <EditorialReveal className="max-w-2xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7D6D5B]">
            Private Dispatch
          </p>
          <h2
            className="mt-4 text-[36px] sm:text-[48px] leading-[1.06] font-light text-[#111110]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Receive early access to seasonal releases.
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-[#625E57]">
            Occasional notes on new architectural drops, textile studies, and private previews. No noise.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col sm:flex-row items-stretch max-w-lg mx-auto border border-[#111110]/25 bg-[#F8F6F1] focus-within:border-[#111110] transition-colors"
          >
            <label htmlFor="band-newsletter" className="sr-only">
              Email address
            </label>
            <input
              id="band-newsletter"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Your email address"
              className="flex-1 h-12 px-4 bg-transparent text-[13px] text-[#111110] placeholder:text-[#7F7970] focus:outline-none"
            />
            <button
              type="submit"
              className="h-12 px-7 bg-[#111110] text-[#F8F6F1] text-[11px] uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#2A2926] transition-colors shrink-0"
            >
              {status === 'success' ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Confirmed</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          {status !== 'idle' && (
            <p
              role={status === 'error' ? 'alert' : 'status'}
              className={`mt-3 text-[12px] ${
                status === 'error' ? 'text-[#8E3A32]' : 'text-[#4A4742]'
              }`}
            >
              {feedback}
            </p>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
