import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { AlertCircle, Check, Copy, Quote } from 'lucide-react';
import SocialLinks, { LINKEDIN_URL } from '../components/SocialLinks';
import EmailAddress, { CONTACT_EMAIL, CONTACT_MAILTO } from '../components/EmailAddress';
import PrivacyNote from '../components/PrivacyNote';
import {
  ALSO_OFFERS,
  CORE_OFFERS,
  DRAFT_MODE,
  OFFERS,
  PRICING,
  TESTIMONIALS,
  TRACK_LABELS,
  fundingText,
  type Offer
} from '../content/speakOffers';
import HEAD from '../content/speakHead.json';

// Page for hiring Ian: talks, workshops and Vibe Coding sessions.
// Route: /speak (not linked in the site nav). Content and pricing live in
// src/content/speakOffers.ts. Same look as the other pages (dark stone, amber accents).

const serif = { fontFamily: "'Cormorant Garamond', serif" };

const EMAIL_HREF = `${CONTACT_MAILTO}?subject=${encodeURIComponent('Speaking and workshop inquiry')}`;

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400';

const audiences = [
  {
    title: 'Student clubs and career centers',
    text: 'Talks, workshops and hands-on sessions for new grads and students getting ready for their first job.'
  },
  {
    title: 'Companies and employee groups',
    text: 'Learning sessions for employee resource groups, early-career programs and teams curious about AI tools.'
  },
  {
    title: 'Community organizations',
    text: 'Nonprofits, libraries, schools and community groups that want something practical for their members.'
  }
];

// ─── Page head: title, description and share tags ───────────────────────────
// The same text (src/content/speakHead.json) is also written into speak.html at
// build time (vite.config.ts), for link previewers that do not run scripts.
const HOME_TITLE = 'Ian Sagabaen: Founder, Designer, Mentor';

function usePageHead() {
  useEffect(() => {
    const previousTitle = document.title === HEAD.title ? HOME_TITLE : document.title;
    document.title = HEAD.title;

    const added: HTMLMetaElement[] = [];
    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      // Already in the built speak.html: leave it, do not add a second copy.
      if (document.head.querySelector(`meta[${attr}="${key}"]`)) return;
      const meta = document.createElement('meta');
      meta.setAttribute(attr, key);
      meta.setAttribute('content', content);
      document.head.appendChild(meta);
      added.push(meta);
    };
    setMeta('name', 'description', HEAD.description);
    setMeta('property', 'og:title', HEAD.title);
    setMeta('property', 'og:description', HEAD.description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', HEAD.url);
    setMeta('property', 'og:image', HEAD.image);
    // Unlisted while in draft: asks search engines not to index the page.
    if (DRAFT_MODE) setMeta('name', 'robots', 'noindex, nofollow');

    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
      added.forEach((m) => m.remove());
    };
  }, []);
}

// ─── Small building blocks ──────────────────────────────────────────────────
const SectionHeader = ({ id, title }: { id: string; title: string }) => (
  <h2
    id={id}
    className="mb-10 md:mb-12 text-4xl md:text-5xl font-light tracking-tight text-stone-100"
    style={serif}
  >
    {title}
  </h2>
);

function OfferCard({ offer }: { offer: Offer }) {
  const core = offer.tier === 'core';
  return (
    <li
      className={`p-6 md:p-8 rounded-3xl flex flex-col gap-4 border ${
        core ? 'bg-stone-800/60 border-amber-400/40' : 'bg-stone-800/40 border-stone-700/60'
      }`}
    >
      <article aria-labelledby={`offer-${offer.id}`} className="flex flex-col gap-4 h-full">
        <h4 id={`offer-${offer.id}`} className="text-2xl font-medium text-stone-100">
          {offer.title}
        </h4>
        <p className="text-stone-300 leading-relaxed text-sm">{offer.summary}</p>
        <dl className="text-sm space-y-3">
          <div>
            <dt className="text-xs text-amber-400 font-semibold">Best for</dt>
            <dd className="text-stone-200 mt-1">{offer.bestFor}</dd>
          </div>
          <div>
            <dt className="text-xs text-amber-400 font-semibold">Length</dt>
            <dd className="text-stone-200 mt-1">{offer.length}</dd>
          </div>
          <div>
            <dt className="text-xs text-amber-400 font-semibold">Format</dt>
            <dd className="text-stone-200 mt-1">{offer.format}</dd>
          </div>
          <div>
            <dt className="text-xs text-amber-400 font-semibold">
              Attendees walk away with
            </dt>
            <dd className="mt-1">
              <ul className="list-disc pl-5 space-y-1 text-stone-200 marker:text-amber-400">
                {offer.walkAway.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <div className="mt-auto pt-4 border-t border-stone-700/60 text-sm">
          <p className="text-xs text-amber-400 font-semibold mb-2">Pricing</p>
          <dl className="space-y-2">
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt className="text-stone-300">{TRACK_LABELS.students}</dt>
              <dd className="font-semibold text-stone-100">{PRICING[offer.id].students}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-4">
              <dt className="text-stone-300">{TRACK_LABELS.companies}</dt>
              <dd className="font-semibold text-stone-100">{PRICING[offer.id].companies}</dd>
            </div>
          </dl>
        </div>
      </article>
    </li>
  );
}

// Copies a block of text and says so, for sighted and screen reader users.
function CopyButton({ text, label, buttonText }: { text: string; label: string; buttonText?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Older browsers: fall back to a temporary, off-screen text box.
      const box = document.createElement('textarea');
      box.value = text;
      box.setAttribute('readonly', '');
      box.style.position = 'fixed';
      box.style.opacity = '0';
      document.body.appendChild(box);
      box.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      box.remove();
    }
    setState(ok ? 'copied' : 'failed');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 3000);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-2 border border-stone-500 text-stone-100 text-sm font-semibold rounded-full hover:border-amber-400 hover:text-amber-400 transition-colors ${focusRing}`}
      >
        {state === 'copied' ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        <span>
          {state === 'copied' ? 'Copied' : buttonText ?? 'Copy text'}
          {!buttonText && <span className="sr-only"> for {label}</span>}
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? `Copied the text for ${label}.` : ''}
      </span>
      {state === 'failed' && (
        <span className="text-sm text-red-300" role="alert">
          Copy did not work. Select the text above and copy it by hand.
        </span>
      )}
    </>
  );
}

// ─── Inquiry form: builds a pre-filled email. Nothing is sent from this page. ─
type Inquiry = {
  name: string;
  organization: string;
  offer: string;
  date: string;
  audience: string;
  budget: string;
  notes: string;
};

const EMPTY_INQUIRY: Inquiry = {
  name: '',
  organization: '',
  offer: 'Not sure yet, help me choose',
  date: '',
  audience: '',
  budget: '',
  notes: ''
};

const inputClass =
  'block w-full rounded-xl bg-stone-950/60 border border-stone-500 px-4 py-3 text-base text-stone-100 placeholder:text-stone-400 focus:outline-none focus-visible:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/60 aria-[invalid=true]:border-red-400 transition-colors';
const labelClass = 'block text-sm font-semibold text-stone-200 mb-2';
const hintClass = 'font-normal text-stone-400';

function buildEmail(v: Inquiry) {
  const subject = `Speaking and workshop inquiry: ${v.offer}`;
  const line = (label: string, value: string) => `${label}: ${value.trim() || '(not decided yet)'}`;
  const body = [
    'Hi Ian,',
    '',
    "I have a question about a session. Here is what I know so far.",
    '',
    line('Name', v.name),
    line('Organization', v.organization),
    line('Session', v.offer),
    line('Preferred date or month', v.date),
    line('Expected audience size', v.audience),
    line('Budget', v.budget),
    '',
    'Anything else you should know:',
    v.notes.trim() || '(nothing yet)',
    '',
    'Thank you!',
    v.name.trim()
  ].join('\n');
  return { subject, body };
}

function InquiryForm() {
  const [values, setValues] = useState<Inquiry>(EMPTY_INQUIRY);
  const [errors, setErrors] = useState<Partial<Record<'name' | 'organization', string>>>({});
  const [prepared, setPrepared] = useState<{ subject: string; body: string; href: string } | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const orgRef = useRef<HTMLInputElement>(null);
  const preparedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prepared) preparedRef.current?.focus();
  }, [prepared]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (name === 'name' || name === 'organization') {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (!values.name.trim()) found.name = 'Please enter your name.';
    if (!values.organization.trim()) found.organization = 'Please enter your club, company or organization.';
    setErrors(found);
    if (found.name) return nameRef.current?.focus();
    if (found.organization) return orgRef.current?.focus();

    const { subject, body } = buildEmail(values);
    const href = `${CONTACT_MAILTO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared({ subject, body, href });
    // Opens the visitor's own email app with everything filled in.
    window.location.href = href;
  };

  const describedBy = (field: 'name' | 'organization') => (errors[field] ? `speak-${field}-error` : undefined);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="inquiry-form-title"
      className="p-6 md:p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl space-y-5"
    >
      <div>
        <h3 id="inquiry-form-title" className="text-xl font-medium text-stone-100">
          Tell me about your event
        </h3>
        <p className="mt-1 text-sm text-stone-300">
          Just asking is fine: you don't need a date or a budget yet, and sending a message doesn't book anything.
          This writes an email for you to check and send from your own email app. Only your name and organization are
          required.
        </p>
      </div>

      <div>
        <label htmlFor="speak-name" className={labelClass}>
          Your name <span className={hintClass}>(required)</span>
        </label>
        <input
          ref={nameRef}
          id="speak-name"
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
          <p id="speak-name-error" className="mt-2 flex items-start gap-2 text-sm text-red-300">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span><span className="sr-only">Error: </span>{errors.name}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="speak-organization" className={labelClass}>
          Club, company or organization <span className={hintClass}>(required)</span>
        </label>
        <input
          ref={orgRef}
          id="speak-organization"
          name="organization"
          type="text"
          autoComplete="organization"
          required
          aria-invalid={errors.organization ? true : undefined}
          aria-describedby={describedBy('organization')}
          value={values.organization}
          onChange={onChange}
          className={inputClass}
        />
        {errors.organization && (
          <p id="speak-organization-error" className="mt-2 flex items-start gap-2 text-sm text-red-300">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span><span className="sr-only">Error: </span>{errors.organization}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="speak-offer" className={labelClass}>
          Which session interests you?
        </label>
        <select id="speak-offer" name="offer" value={values.offer} onChange={onChange} className={inputClass}>
          <option>Not sure yet, help me choose</option>
          {OFFERS.map((o) => (
            <option key={o.id}>{o.title}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="speak-date" className={labelClass}>
            Preferred date or month <span className={hintClass}>(optional)</span>
          </label>
          <input
            id="speak-date"
            name="date"
            type="text"
            placeholder="For example: late March"
            value={values.date}
            onChange={onChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="speak-audience" className={labelClass}>
            Expected audience size <span className={hintClass}>(optional)</span>
          </label>
          <input
            id="speak-audience"
            name="audience"
            type="text"
            placeholder="For example: about 40, or 30 to 50"
            value={values.audience}
            onChange={onChange}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="speak-budget" className={labelClass}>
            Budget <span className={hintClass}>(optional)</span>
          </label>
          <input
            id="speak-budget"
            name="budget"
            type="text"
            placeholder="For example: $500 from club funds"
            value={values.budget}
            onChange={onChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="speak-notes" className={labelClass}>
          Anything else I should know? <span className={hintClass}>(optional)</span>
        </label>
        <textarea
          id="speak-notes"
          name="notes"
          rows={4}
          value={values.notes}
          onChange={onChange}
          className={`${inputClass} resize-y min-h-[6rem]`}
        />
      </div>

      <button
        type="submit"
        className={`w-full sm:w-auto min-h-[48px] px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors ${focusRing}`}
      >
        Write my inquiry email
      </button>

      <div className="pt-5 border-t border-stone-700/60">
        <p className="text-sm text-stone-300">
          Use webmail, or nothing opens? Copy my address and write to me from your inbox.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={EMAIL_HREF}
            className={`inline-flex items-center min-h-[44px] font-semibold text-amber-400 underline underline-offset-2 hover:text-amber-300 rounded ${focusRing}`}
          >
            {CONTACT_EMAIL}
          </a>
          <CopyButton text={CONTACT_EMAIL} label="my email address" buttonText="Copy address" />
        </div>
      </div>

      {prepared && (
        <div
          ref={preparedRef}
          tabIndex={-1}
          role="status"
          className="p-5 bg-stone-950/60 border border-emerald-400/40 rounded-2xl space-y-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <p className="text-sm font-semibold text-stone-100">
            Your email app should open with this message ready to send.
          </p>
          <p className="text-sm text-stone-300">
            If nothing opened, copy the message below and send it to{' '}
            <a href={prepared.href} className={`text-amber-400 underline underline-offset-2 hover:text-amber-300 rounded ${focusRing}`}>
              {CONTACT_EMAIL}
            </a>{' '}
            yourself.
          </p>
          <label htmlFor="speak-prepared" className="sr-only">
            Prepared email message
          </label>
          <textarea
            id="speak-prepared"
            readOnly
            rows={10}
            value={`Subject: ${prepared.subject}\n\n${prepared.body}`}
            className={`${inputClass} text-sm`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <CopyButton text={`Subject: ${prepared.subject}\n\n${prepared.body}`} label="the prepared email" />
          </div>
        </div>
      )}
    </form>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────
const hasPlaceholders = TESTIMONIALS.some((t) => t.quote.startsWith('['));

export default function SpeakPage() {
  usePageHead();

  return (
    <MotionConfig reducedMotion="user">
      <div className="speak-page min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950">
        <a
          href="#offers"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-3 focus:bg-amber-400 focus:text-stone-950 focus:text-sm focus:font-bold focus:rounded-lg"
        >
          Skip to sessions and prices
        </a>

        {/* Navigation (same as the Speaking page) */}
        <nav
          aria-label="Main"
          className="relative sm:fixed sm:top-0 sm:left-0 sm:right-0 z-50 bg-stone-950/90 sm:backdrop-blur-xl border-b border-stone-800 px-4 sm:px-6 py-3 sm:py-4"
        >
          <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-x-4 gap-y-2">
            <Link
              to="/"
              className={`flex items-center gap-3 min-w-0 rounded hover:opacity-80 transition-opacity ${focusRing}`}
            >
              <img
                src="/images/lion-logo.webp"
                alt=""
                className="w-8 h-8 flex-shrink-0"
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <span className="text-sm font-semibold tracking-tight text-stone-100 whitespace-nowrap">
                Ian Sagabaen
              </span>
            </Link>
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <SocialLinks placement="header" className="max-[479px]:hidden" />
              <a
                href="#book"
                className={`whitespace-nowrap px-4 sm:px-5 py-2 border border-amber-400/70 text-amber-400 text-xs font-bold rounded-full hover:bg-amber-400 hover:text-stone-950 transition-all duration-200 ${focusRing}`}
              >
                Ask about a session
              </a>
            </div>
          </div>
        </nav>

        <main>
          {/* Hero + intro */}
          <section
            className="relative pt-12 sm:pt-32 md:pt-40 pb-16 md:pb-24 px-6 overflow-hidden bg-stone-900/50"
            aria-labelledby="speak-title"
          >
            <div className="max-w-6xl mx-auto">
              {DRAFT_MODE && (
                <p className="mb-8 inline-block px-4 py-2 text-sm text-stone-200 border border-dashed border-stone-500 rounded-xl">
                  <span className="font-bold text-amber-400">Draft preview.</span> Prices may still change before
                  this page is final.
                </p>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 lg:items-end">
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <h1
                    id="speak-title"
                    className="text-5xl md:text-7xl font-light tracking-tight leading-[1.05] text-white"
                    style={serif}
                  >
                    Bring a session to your group.
                  </h1>
                  <p className="mt-6 text-lg font-medium text-stone-100 max-w-xl leading-snug">
                    Sessions run 45 minutes to a full day, always in person. Student clubs pay from $250 and
                    companies from $1,000.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <p className="text-lg md:text-xl text-stone-200 font-light leading-relaxed mb-6 max-w-2xl">
                    I'm Ian Sagabaen, an independent designer, founder and mentor. I spent about ten years designing
                    at Google, from 2016 to 2026, and I now build my own small software products with AI tools.
                    I teach what I use: practical career advice and hands-on building, no jargon.
                  </p>
                  <p className="text-base text-stone-300 leading-relaxed mb-8 max-w-2xl">
                    Pick a session below, or describe your group and I'll suggest one.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="#offers"
                      className={`px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors duration-200 inline-flex items-center gap-2 ${focusRing}`}
                    >
                      See what I offer
                    </a>
                    <a
                      href="#book"
                      className={`px-6 py-3 border border-stone-500 text-stone-100 text-sm font-medium rounded-full hover:border-amber-400/60 hover:text-amber-400 transition-all duration-200 ${focusRing}`}
                    >
                      Ask about a session
                    </a>
                  </div>
                </motion.div>
              </div>

              <motion.figure
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="mt-12 md:mt-16"
              >
                <div className="relative aspect-square sm:aspect-[3/2] lg:aspect-[16/9] overflow-hidden rounded-3xl border border-stone-700/60 bg-stone-800">
                  <img
                    src="/images/speaking-uc-davis-workshop.jpg"
                    alt="Ian presenting a hands-on AI design sprint workshop to university students"
                    width={1600}
                    height={1067}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '62% 40%' }}
                  />
                </div>
              </motion.figure>
            </div>
          </section>

          {/* Who this is for */}
          <section className="py-20 md:py-24 px-6" aria-labelledby="who-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="who-title" title="Who it's for" />
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {audiences.map((a) => (
                  <li key={a.title} className="pt-5 border-t border-stone-700 flex flex-col gap-3">
                    <h3 className="text-xl font-medium text-stone-100">{a.title}</h3>
                    <p className="text-stone-300 leading-relaxed text-sm">{a.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-stone-300 max-w-3xl">
                Want to know more about my background and past talks? See my{' '}
                <Link to="/speaking" className={`text-amber-400 hover:text-amber-300 underline underline-offset-2 rounded ${focusRing}`}>
                  speaking page
                </Link>
                .
              </p>
            </div>
          </section>

          {/* Offers */}
          <section id="offers" tabIndex={-1} className="py-20 md:py-24 px-6 bg-stone-900/50 focus:outline-none" aria-labelledby="offers-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="offers-title" title="What you can book" />

              <h3 className="text-lg font-semibold text-stone-100 mb-6">
                Core offers
              </h3>
              <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
                {CORE_OFFERS.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </ul>

              <h3 className="text-lg font-semibold text-stone-100 mb-6">
                Also available
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ALSO_OFFERS.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </ul>

              <p className="mt-8 text-stone-300 text-sm max-w-3xl leading-relaxed">
                Prices are a starting point. Tell me your budget and we can adjust the length or format to match. I'm
                also open to panels, fireside chats and mentorship office hours: ask for a quote.
              </p>
              <p className="mt-3 text-stone-300 text-sm max-w-3xl leading-relaxed">
                Applying for club or department funds? Each session has a{' '}
                <a
                  href="#funding"
                  className={`text-amber-400 hover:text-amber-300 underline underline-offset-2 rounded ${focusRing}`}
                >
                  description to copy into your funding request
                </a>
                , with the fees included.
              </p>

              <aside
                aria-labelledby="community-rate-title"
                className="mt-10 p-6 md:p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl max-w-3xl"
              >
                <h3 id="community-rate-title" className="text-xl font-medium text-stone-100 mb-3">
                  Community rates
                </h3>
                <p className="text-stone-200 leading-relaxed text-sm">
                  Standard rates are shown above. I set aside a few sessions each term at a reduced or no-cost rate
                  for community groups, first-time hosts and friends of the program. Tell me your situation and
                  we'll find something that works.
                </p>
              </aside>
            </div>
          </section>

          {/* Booking made easy */}
          <section id="book" className="py-20 md:py-24 px-6" aria-labelledby="book-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="book-title" title="Ask about a session" />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-medium text-stone-100 mb-4">How booking works</h3>
                    <ul className="list-disc pl-5 space-y-2 text-stone-200 text-sm leading-relaxed marker:text-amber-400">
                      {[
                        ['Where', 'in person around the Bay Area. Farther away is possible if the host covers travel.'],
                        ['When to ask', 'about three weeks ahead. Sooner can work if my calendar is open.'],
                        [
                          'After you write',
                          'I usually reply within a few days, by email, and we settle the date and details there.'
                        ],
                        ['Payment', 'I send an invoice after the session. A quote ahead of time is available on request.']
                      ].map(([term, detail]) => (
                        <li key={term}>
                          <span className="font-semibold text-stone-100">{term}:</span> {detail}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-stone-200 leading-relaxed">
                      <span className="font-semibold text-stone-100">What I need from you:</span> a room, a screen or
                      projector, power and Wi-Fi.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-medium text-stone-100 mb-4">Helpful if you know them (all optional)</h3>
                    <ul className="list-disc pl-5 space-y-2 text-stone-200 text-sm leading-relaxed marker:text-amber-400">
                      {[
                        ['Date', 'a day, or just a month if you are still deciding'],
                        ['Audience size', 'a rough number or a range is fine'],
                        ['Budget', 'what you have, even if it is not final']
                      ].map(([term, detail]) => (
                        <li key={term}>
                          <span className="font-semibold text-stone-100">{term}:</span> {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <InquiryForm />
                  </div>
                </div>

                {/* Funding request text */}
                <div id="funding" className="scroll-mt-4 sm:scroll-mt-0" aria-labelledby="funding-title">
                  <h3 id="funding-title" className="text-xl font-medium text-stone-100 mb-2">
                    For your funding request
                  </h3>
                  <p className="text-sm text-stone-300 leading-relaxed mb-6">
                    Applying for club or department funds? Open a session, copy the description and paste it into your
                    form. It already includes the length, format, both fee levels, what attendees leave with, and who I am.
                  </p>
                  <p className="text-sm text-stone-200 leading-relaxed mb-6">
                    <span className="font-semibold text-stone-100">Need paperwork?</span> A signed quote or invoice
                    can be provided in advance on request, since many campus funds require one.
                  </p>
                  <div className="space-y-3">
                    {OFFERS.map((offer) => (
                      <details
                        key={offer.id}
                        className="group bg-stone-800/50 border border-stone-700/60 rounded-2xl open:border-amber-400/40"
                      >
                        <summary
                          className={`cursor-pointer list-none flex items-center justify-between gap-4 min-h-[48px] px-5 py-3 text-sm font-semibold text-stone-100 rounded-2xl ${focusRing}`}
                        >
                          <span>{offer.title}</span>
                          <span
                            className="text-amber-400 text-lg leading-none transition-transform group-open:rotate-45"
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </summary>
                        <div className="px-5 pb-5 space-y-4">
                          <p className="whitespace-pre-line text-sm text-stone-200 leading-relaxed p-4 bg-stone-950/60 rounded-xl border border-stone-700/60">
                            {fundingText(offer)}
                          </p>
                          <div className="flex flex-wrap items-center gap-3">
                            <CopyButton text={fundingText(offer)} label={offer.title} />
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20 md:py-24 px-6 bg-stone-900/50" aria-labelledby="quotes-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="quotes-title" title="What people say" />
              {hasPlaceholders && (
                <p className="-mt-6 mb-8 inline-block px-4 py-2 text-sm text-stone-200 border border-dashed border-stone-500 rounded-xl">
                  <span className="font-bold text-amber-400">Placeholder.</span> Real quotes from hosts will go here.
                </p>
              )}
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((q, i) => (
                  <li
                    key={i}
                    className={`p-6 md:p-8 rounded-3xl ${
                      hasPlaceholders
                        ? 'border border-dashed border-stone-500'
                        : 'bg-stone-800/50 border border-stone-700/60'
                    }`}
                  >
                    <figure className="h-full flex flex-col gap-6">
                      <Quote size={20} className="text-amber-400/60 flex-shrink-0" aria-hidden="true" />
                      <blockquote className="text-stone-300 leading-relaxed text-sm flex-grow">
                        <p>{q.quote}</p>
                      </blockquote>
                      <figcaption className="pt-4 border-t border-stone-700/50">
                        <span className="block text-sm font-semibold text-stone-100">{q.name}</span>
                        <span className="block text-xs text-stone-400 mt-0.5">{q.role}</span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              {!hasPlaceholders && (
                <p className="mt-8 text-sm text-stone-300">
                  From recommendations on{' '}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-amber-400 hover:text-amber-300 underline underline-offset-2 rounded ${focusRing}`}
                  >
                    my LinkedIn profile
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </p>
              )}
            </div>
          </section>
        </main>

        {/* Footer (same as the Speaking page) */}
        <footer className="py-10 px-6 border-t border-stone-800">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-stone-400 font-medium uppercase tracking-widest">
              © {new Date().getFullYear()} Ian Sagabaen
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <EmailAddress href={EMAIL_HREF} />
              <SocialLinks placement="footer" className="gap-2" />
            </div>
            <Link
              to="/"
              className={`text-xs font-semibold uppercase tracking-widest text-stone-300 hover:text-amber-400 transition-colors rounded ${focusRing}`}
            >
              Back to portfolio
            </Link>
          </div>
          <PrivacyNote />
        </footer>
      </div>
    </MotionConfig>
  );
}
