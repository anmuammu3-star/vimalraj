import { useState, type FormEvent } from 'react';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { cn, validateEmail, validatePhone } from '../utils';
import type { ContactSubmission } from '../types';

const services = [
  'Digital Marketing',
  'Website Development',
  'Branding',
  'SEO',
  'Social Media Marketing',
  'Paid Ads',
  'Other',
];

const budgets = [
  'Under ₹50,000',
  '₹50,000 - ₹1,00,000',
  '₹1,00,000 - ₹2,50,000',
  '₹2,50,000 - ₹5,00,000',
  'Above ₹5,00,000',
];

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactForm() {
  const [data, setData] = useState<ContactSubmission>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (!data.name.trim()) next.name = 'Name is required';
    if (!data.email.trim()) next.email = 'Email is required';
    else if (!validateEmail(data.email)) next.email = 'Invalid email address';
    if (data.phone && !validatePhone(data.phone))
      next.phone = 'Invalid phone number';
    if (!data.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const submitToSupabase = async (
    payload: ContactSubmission,
  ): Promise<boolean> => {
    if (!SUPABASE_URL || !SUPABASE_KEY) return false;
    try {
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{ ...payload, created_at: new Date().toISOString() }]);
      return !error;
    } catch {
      return false;
    }
  };

  const submitToEmailJS = async (
    payload: ContactSubmission,
  ): Promise<boolean> => {
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY)
      return false;
    try {
      const emailjs = await import('@emailjs/browser');
      const result = await emailjs.default.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: payload.name,
          from_email: payload.email,
          phone: payload.phone || 'Not provided',
          company: payload.company || 'Not provided',
          service: payload.service || 'Not specified',
          budget: payload.budget || 'Not specified',
          message: payload.message,
        },
        EMAILJS_PUBLIC_KEY,
      );
      return result.status === 200;
    } catch {
      return false;
    }
  };

  const submitToLocalStorage = (payload: ContactSubmission): boolean => {
    try {
      const existing = JSON.parse(
        localStorage.getItem('vimal_contact_submissions') || '[]',
      );
      existing.push({ ...payload, submitted_at: new Date().toISOString() });
      localStorage.setItem(
        'vimal_contact_submissions',
        JSON.stringify(existing),
      );
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    const succeeded =
      (await submitToSupabase(data)) ||
      (await submitToEmailJS(data)) ||
      submitToLocalStorage(data);

    setStatus(succeeded ? 'success' : 'error');

    if (succeeded) {
      setData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        message: '',
      });
      setTimeout(() => setStatus('idle'), 4000);
    } else {
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  if (status === 'success') {
    return (
      <div className="card p-8 text-center">
        <CheckCircle size={40} className="mx-auto text-green-500" />
        <h3 className="mt-3 text-lg font-semibold text-surface-900">
          Message Sent!
        </h3>
        <p className="mt-1 text-sm text-surface-600">
          Thank you for reaching out. We will get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="label">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={data.name}
            onChange={handleChange}
            className={cn('input', errors.name && 'border-red-400 focus:border-red-500 focus:ring-red-500')}
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={data.email}
            onChange={handleChange}
            className={cn('input', errors.email && 'border-red-400 focus:border-red-500 focus:ring-red-500')}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={data.phone}
            onChange={handleChange}
            className={cn('input', errors.phone && 'border-red-400 focus:border-red-500 focus:ring-red-500')}
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
          )}
        </div>
        <div>
          <label htmlFor="company" className="label">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            value={data.company}
            onChange={handleChange}
            className="input"
            placeholder="Your company name"
          />
        </div>
        <div>
          <label htmlFor="service" className="label">Service</label>
          <select
            id="service"
            name="service"
            value={data.service}
            onChange={handleChange}
            className="input"
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="label">Budget</label>
          <select
            id="budget"
            name="budget"
            value={data.budget}
            onChange={handleChange}
            className="input"
          >
            <option value="">Select budget range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={data.message}
          onChange={handleChange}
          className={cn('input resize-y', errors.message && 'border-red-400 focus:border-red-500 focus:ring-red-500')}
          placeholder="Tell us about your project..."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">{errors.message}</p>
        )}
      </div>
      {status === 'error' && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3">
          <AlertCircle size={16} />
          Something went wrong. Please try again or email us directly.
        </div>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn btn-primary w-full sm:w-auto"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
