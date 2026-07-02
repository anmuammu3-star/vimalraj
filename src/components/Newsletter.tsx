import { useState, type FormEvent } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { cn, validateEmail } from '../utils';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email');
      return;
    }

    setStatus('loading');

    let succeeded = false;

    if (SUPABASE_URL && SUPABASE_KEY) {
      try {
        const { createClient } = await import('@supabase/supabase-js');
        const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
        const { error: err } = await supabase
          .from('newsletter_subscribers')
          .insert([{ email, subscribed_at: new Date().toISOString() }]);
        if (!err) succeeded = true;
      } catch {
        /* try next */
      }
    }

    if (!succeeded && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
      try {
        const emailjs = await import('@emailjs/browser');
        const result = await emailjs.default.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          { email },
          EMAILJS_PUBLIC_KEY,
        );
        if (result.status === 200) succeeded = true;
      } catch {
        /* try fallback */
      }
    }

    if (!succeeded) {
      try {
        const existing = JSON.parse(
          localStorage.getItem('vimal_newsletter_subscribers') || '[]',
        );
        existing.push({ email, subscribed_at: new Date().toISOString() });
        localStorage.setItem(
          'vimal_newsletter_subscribers',
          JSON.stringify(existing),
        );
        succeeded = true;
      } catch {
        /* give up */
      }
    }

    setStatus(succeeded ? 'success' : 'error');
    if (succeeded) setEmail('');
    setTimeout(() => setStatus('idle'), 4000);
  };

  if (status === 'success') {
    return (
      <div className="flex items-center gap-2 text-sm text-green-600">
        <CheckCircle size={16} />
        Subscribed successfully!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="flex-1">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          placeholder="Enter your email"
          className={cn('input', error && 'border-red-400')}
          aria-label="Email for newsletter"
        />
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn btn-primary shrink-0"
      >
        {status === 'loading' ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Send size={16} />
        )}
      </button>
      {status === 'error' && (
        <p className="flex items-center gap-1 text-xs text-red-500 mt-1">
          <AlertCircle size={12} />
          Something went wrong
        </p>
      )}
    </form>
  );
}
