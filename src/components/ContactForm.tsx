import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_MAILTO } from './EmailAddress';
import { track } from '../analytics';

// Netlify Forms contact form.
// The site is a single-page app, so Netlify cannot see this React form at deploy
// time. A hidden copy with the same name and fields lives in index.html; Netlify
// detects that one, and this component posts to it with fetch and "form-name".
//
// Accessibility (WCAG 2.2 AA):
// - Every field has a visible <label>; required fields say "required" in text.
// - autocomplete on name and email (1.3.5 Identify Input Purpose).
// - Errors are shown in text next to the field (not by colour alone), linked with
//   aria-describedby, flagged with aria-invalid, and focus moves to the first problem.
// - Success moves focus to a confirmation message; a send failure is announced with
//   role="alert" and keeps what the person typed.
// - Field borders are stone-500 (about 4:1 on the card), focus ring is amber-400,
//   the button is 48px tall (2.5.8 Target Size).

const FORM_NAME = 'contact';

type Fields = { name: string; email: string; message: string };
type FieldErrors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY: Fields = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address so I can reply.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'That email address looks incomplete. Please check it, for example name@example.com.';
  }
  if (!values.message.trim()) errors.message = 'Please write a short message.';
  return errors;
}

const inputClass =
  'block w-full rounded-xl bg-stone-950/60 border border-stone-500 px-4 py-3 text-base text-stone-100 placeholder:text-stone-500 focus:outline-none focus-visible:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/60 aria-[invalid=true]:border-red-400 transition-colors';

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const fieldRefs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null)
  };
  const successRef = useRef<HTMLDivElement>(null);
  // Set when "Send another message" is pressed, so focus goes back to the form.
  const returningRef = useRef(false);

  // Once the success panel has rendered, move focus to it so screen reader and
  // keyboard users land on the confirmation instead of a vanished button.
  // After "Send another message", the panel (and its focused button) disappears,
  // so focus moves to the name field rather than falling back to the page top.
  useEffect(() => {
    if (status === 'success') {
      successRef.current?.focus();
    } else if (status === 'idle' && returningRef.current) {
      returningRef.current = false;
      fieldRefs.name.current?.focus();
    }
  }, [status]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Clear a field's error as soon as the person starts fixing it.
    if (errors[name as keyof Fields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const found = validate(values);
    setErrors(found);
    const firstBad = (['name', 'email', 'message'] as const).find((k) => found[k]);
    if (firstBad) {
      fieldRefs[firstBad].current?.focus();
      return;
    }

    setStatus('sending');
    try {
      const body = new URLSearchParams({
        'form-name': FORM_NAME,
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        'bot-field': honeypot
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });
      if (!res.ok) throw new Error(`Form post failed with status ${res.status}`);

      setStatus('success');
      track('portfolio_contact_form_submitted');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="p-6 bg-stone-800/50 border border-emerald-400/40 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <p className="flex items-center gap-3 text-base font-semibold text-stone-100">
          <CheckCircle2 size={20} className="text-emerald-400 flex-shrink-0" aria-hidden="true" />
          Thanks, your message is on its way.
        </p>
        <p className="mt-2 text-sm text-stone-300 leading-relaxed">
          I read everything that comes in and will reply to the email address you gave.
        </p>
        <button
          type="button"
          onClick={() => {
            returningRef.current = true;
            setStatus('idle');
          }}
          className="mt-4 min-h-[44px] px-5 py-2 border border-stone-500 text-stone-200 text-sm font-semibold rounded-full hover:border-amber-400 hover:text-amber-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          Send another message
        </button>
      </div>
    );
  }

  const describedBy = (field: keyof Fields, hintId?: string) =>
    [hintId, errors[field] ? `contact-${field}-error` : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="contact-form-title"
      className="p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl space-y-5"
    >
      <div>
        <h3 id="contact-form-title" className="text-lg font-medium text-stone-100">
          Send a message
        </h3>
        <p className="mt-1 text-sm text-stone-300">All fields are required.</p>
      </div>

      <input type="hidden" name="form-name" value={FORM_NAME} />

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this empty:
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </p>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-stone-200 mb-2">
          Your name <span className="font-normal text-stone-400">(required)</span>
        </label>
        <input
          ref={fieldRefs.name}
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy('name')}
          value={values.name}
          onChange={onChange}
          className={inputClass}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-2 flex items-start gap-2 text-sm text-red-300">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span><span className="sr-only">Error: </span>{errors.name}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-stone-200 mb-2">
          Your email <span className="font-normal text-stone-400">(required)</span>
        </label>
        <input
          ref={fieldRefs.email}
          id="contact-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy('email')}
          value={values.email}
          onChange={onChange}
          className={inputClass}
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-2 flex items-start gap-2 text-sm text-red-300">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span><span className="sr-only">Error: </span>{errors.email}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-stone-200 mb-2">
          Message <span className="font-normal text-stone-400">(required)</span>
        </label>
        <textarea
          ref={fieldRefs.message}
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('message')}
          value={values.message}
          onChange={onChange}
          className={`${inputClass} resize-y min-h-[8rem]`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 flex items-start gap-2 text-sm text-red-300">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span><span className="sr-only">Error: </span>{errors.message}</span>
          </p>
        )}
      </div>

      {status === 'error' && (
        <div role="alert" className="p-4 rounded-xl border border-red-400/50 bg-red-950/40 text-sm text-red-100">
          <p className="flex items-start gap-2 font-semibold">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            Sorry, your message didn't send.
          </p>
          <p className="mt-1 text-stone-200">
            Your words are still here, so you can try again. Or email me directly at{' '}
            <a href={CONTACT_MAILTO} className="underline underline-offset-2 text-amber-300 hover:text-amber-200">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <button
          type="submit"
          aria-disabled={status === 'sending' ? true : undefined}
          className="min-h-[48px] px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 aria-disabled:opacity-70 aria-disabled:cursor-wait transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-sm text-stone-300">
          Prefer email?{' '}
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center min-h-[44px] font-semibold text-amber-400 underline underline-offset-2 hover:text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>

      {/* Announces the in-progress state to screen readers without moving focus. */}
      <p className="sr-only" aria-live="polite">
        {status === 'sending' ? 'Sending your message.' : ''}
      </p>
    </form>
  );
}
