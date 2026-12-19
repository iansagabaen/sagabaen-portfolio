import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, Clock, Copy, MapPin, Quote, Users } from 'lucide-react';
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

// Draft page for hiring Ian: talks, workshops and Vibe Coding sessions.
// Route: /speak (unlisted: not in the site nav). Content and pricing live in
// src/content/speakOffers.ts. Same look as the other pages (dark stone, amber accents).

// ─── Shared animation presets (same as the other pages) ─────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

const serif = { fontFamily: "'Cormorant Garamond', serif" };

const EMAIL_HREF = `${CONTACT_MAILTO}?subject=${encodeURIComponent('Speaking and workshop inquiry')}`;

const PAGE_TITLE = 'Speaker, Workshops and Vibe Coding 101 · Ian Sagabaen';
const PAGE_DESCRIPTION =
  'Book Ian Sagabaen for a career talk, career workshop or hands-on Vibe Coding 101 session for student clubs, companies and community groups.';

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

// ─── Page head: title, description and share tags (restored on leave) ───────
function usePageHead() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;

    const added: HTMLMetaElement[] = [];
    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      const meta = document.createElement('meta');
      meta.setAttribute(attr, key);
      meta.setAttribute('content', content);
      document.head.appendChild(meta);
      added.push(meta);
    };
    setMeta('name', 'description', PAGE_DESCRIPTION);
    setMeta('property', 'og:title', PAGE_TITLE);
    setMeta('property', 'og:description', PAGE_DESCRIPTION);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', 'https://iansagabaen.com/speak');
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
const SectionHeader = ({ id, label, title }: { id: string; label: string; title: string }) => (
  <div className="mb-10 md:mb-12">
    <motion.p {...fadeIn} className="text-[11px] uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3">
      {label}
    </motion.p>
    <motion.h2
      {...fadeUp}
      id={id}
      className="text-4xl md:text-5xl font-light tracking-tight text-stone-100"
      style={serif}
    >
      {title}
    </motion.h2>
  </div>
);

function OfferCard({ offer, index }: { offer: Offer; index: number }) {
  const core = offer.tier === 'core';
  return (
    <motion.li
      {...fadeUp}
      transition={{ delay: (index % 3) * 0.08, duration: 0.6 }}
      className={`p-6 md:p-8 rounded-3xl flex flex-col gap-4 border ${
        core ? 'bg-stone-800/60 border-amber-400/40' : 'bg-stone-800/40 border-stone-700/60'
      }`}
    >
      <article aria-labelledby={`offer-${offer.id}`} className="flex flex-col gap-4 h-full">
        <p
          className={`self-start text-[11px] uppercase tracking-[0.2em] font-bold px-3 py-1 rounded-full border ${
            core
              ? 'text-stone-950 bg-amber-400 border-amber-400'
              : 'text-stone-200 border-stone-500'
          }`}
        >
          {core ? 'Core offer' : 'Also available'}
        </p>
        <h3 id={`offer-${offer.id}`} className="text-2xl font-medium text-stone-100">
          {offer.title}
        </h3>
        <p className="text-stone-300 leading-relaxed text-sm">{offer.summary}</p>
        <dl className="text-sm space-y-3">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">Best for</dt>
            <dd className="text-stone-200 mt-1">{offer.bestFor}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">Length</dt>
            <dd className="text-stone-200 mt-1">{offer.length}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">Format</dt>
            <dd className="text-stone-200 mt-1">{offer.format}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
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
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold mb-2">Pricing</p>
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
    </motion.li>
  );
}

// Copies a block of text and says so, for sighted and screen reader users.
function CopyButton({ text, label }: { text: string; label: string }) {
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
          {state === 'copied' ? 'Copied' : 'Copy text'}
          <span className="sr-only"> for {label}</span>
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
    `I'd like to talk about booking a session. Here are the details so far.`,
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
          This opens an email in your own email app, already filled in. Nothing is sent until you press send there.
          Only your name and organization are required.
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
            inputMode="numeric"
            placeholder="For example: about 40"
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

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <button
          type="submit"
          className={`min-h-[48px] px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors ${focusRing}`}
        >
          Prepare my email
        </button>
        <p className="text-sm text-stone-300">
          Or write to{' '}
          <a
            href={EMAIL_HREF}
            className={`inline-flex items-center min-h-[44px] font-semibold text-amber-400 underline underline-offset-2 hover:text-amber-300 rounded ${focusRing}`}
          >
            {CONTACT_EMAIL}
          </a>
        </p>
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
            <a href={prepared.href} className="text-amber-400 underline underline-offset-2 hover:text-amber-300">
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
      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950">
        {/* Navigation (same as the Speaking page) */}
        <nav
          aria-label="Main"
          className="fixed top-0 left-0 right-0 z-50 bg-stone-950/90 backdrop-blur-xl border-b border-stone-800 px-6 py-4"
        >
          <div className="max-w-6xl mx-auto flex justify-between items-center gap-4">
            <Link to="/" className="flex items-center gap-3 min-w-0 hover:opacity-80 transition-opacity">
              <img
                src="/images/Generated Image June 29, 2026 - 12_09AM.png"
                alt=""
                className="w-8 h-8 flex-shrink-0"
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <span className="text-sm font-semibold tracking-tight text-stone-100 truncate max-[359px]:hidden">
                Ian Sagabaen
              </span>
            </Link>
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <SocialLinks placement="header" />
              <a
                href="#book"
                className="whitespace-nowrap px-5 py-2 border border-amber-400/70 text-amber-400 text-xs font-bold rounded-full hover:bg-amber-400 hover:text-stone-950 transition-all duration-200"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </nav>

        <main>
          {/* Hero + intro */}
          <section
            className="relative pt-32 md:pt-40 pb-16 md:pb-24 px-6 overflow-hidden bg-stone-900/50"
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
                  <p className="inline-block px-4 py-1.5 bg-amber-400/10 text-amber-400 text-[11px] font-bold uppercase tracking-widest rounded-full mb-8 border border-amber-400/20">
                    Talks · Workshops · Vibe Coding
                  </p>
                  <h1
                    id="speak-title"
                    className="text-5xl md:text-7xl font-light tracking-tight leading-[1.05] text-white"
                    style={serif}
                  >
                    Bring a session to <span className="text-amber-400">your group.</span>
                  </h1>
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
                    Pick a session below, or tell me what your group needs and I'll shape something that fits.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="#offers"
                      className={`px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors duration-200 inline-flex items-center gap-2 ${focusRing}`}
                    >
                      See what I offer <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href="#book"
                      className={`px-6 py-3 border border-stone-500 text-stone-100 text-sm font-medium rounded-full hover:border-amber-400/60 hover:text-amber-400 transition-all duration-200 ${focusRing}`}
                    >
                      Book a session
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
              <SectionHeader id="who-title" label="Who it's for" title="Made for groups like yours" />
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {audiences.map((a, i) => (
                  <motion.li
                    key={a.title}
                    {...fadeUp}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
                    className="p-6 md:p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl flex flex-col gap-3"
                  >
                    <Users size={20} className="text-amber-400" aria-hidden="true" />
                    <h3 className="text-xl font-medium text-stone-100">{a.title}</h3>
                    <p className="text-stone-300 leading-relaxed text-sm">{a.text}</p>
                  </motion.li>
                ))}
              </ul>
              <motion.p {...fadeUp} className="mt-8 text-sm text-stone-300 max-w-3xl">
                Want to know more about my background and past talks? See my{' '}
                <Link to="/speaking" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
                  speaking page
                </Link>
                .
              </motion.p>
            </div>
          </section>

          {/* Offers */}
          <section id="offers" className="py-20 md:py-24 px-6 bg-stone-900/50 scroll-mt-20" aria-labelledby="offers-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="offers-title" label="The menu" title="What you can book" />

              <h3 className="text-sm uppercase tracking-[0.2em] text-stone-200 font-bold mb-6">
                Core offers
              </h3>
              <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
                {CORE_OFFERS.map((offer, i) => (
                  <OfferCard key={offer.id} offer={offer} index={i} />
                ))}
              </ul>

              <h3 className="text-sm uppercase tracking-[0.2em] text-stone-200 font-bold mb-6">
                Also available
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ALSO_OFFERS.map((offer, i) => (
                  <OfferCard key={offer.id} offer={offer} index={i} />
                ))}
              </ul>

              <motion.p {...fadeUp} className="mt-8 text-stone-300 text-sm max-w-3xl leading-relaxed">
                Prices are a starting point. Tell me your budget and I will shape the session to fit. I'm also
                open to panels, fireside chats and mentorship office hours: ask for a quote.
              </motion.p>

              <motion.aside
                {...fadeUp}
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
              </motion.aside>
            </div>
          </section>

          {/* Booking made easy */}
          <section id="book" className="py-20 md:py-24 px-6 scroll-mt-20" aria-labelledby="book-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="book-title" label="Booking made easy" title="What I need from you" />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                <div className="space-y-8">
                  <motion.div {...fadeUp}>
                    <h3 className="text-xl font-medium text-stone-100 mb-4">Three things help me say yes quickly</h3>
                    <ol className="space-y-3 text-stone-200 text-sm leading-relaxed">
                      {[
                        ['Date', 'a day, or just a month if you are still deciding'],
                        ['Audience size', 'a rough number is fine'],
                                        ['Budget', 'what you have, even if it is not final']
                      ].map(([term, detail], i) => (
                        <li key={term} className="flex gap-4 items-baseline">
                          <span className="text-2xl font-light text-amber-400 leading-none" style={serif} aria-hidden="true">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>
                            <span className="font-semibold text-stone-100">{term}:</span> {detail}
                          </span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-stone-100">
                      <MapPin size={16} className="text-amber-400 flex-shrink-0" aria-hidden="true" />
                      All sessions are in person.
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-stone-300">
                      <Clock size={16} className="text-amber-400 flex-shrink-0" aria-hidden="true" />
                      I usually reply within a few days.
                    </p>
                  </motion.div>

                  <motion.div {...fadeUp}>
                    <InquiryForm />
                  </motion.div>
                </div>

                {/* Funding request text */}
                <motion.div {...fadeUp} id="funding" className="scroll-mt-24" aria-labelledby="funding-title">
                  <h3 id="funding-title" className="text-xl font-medium text-stone-100 mb-2">
                    For your funding request
                  </h3>
                  <p className="text-sm text-stone-300 leading-relaxed mb-6">
                    Applying for club or department funds? Open a session, copy the description and paste it into your
                    form. It already includes the length, format, what attendees leave with, and who I am.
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
                </motion.div>
              </div>
            </div>
          </section>

          {/* Testimonial placeholders */}
          <section className="py-20 md:py-24 px-6 bg-stone-900/50" aria-labelledby="quotes-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="quotes-title" label="In their words" title="What hosts say" />
              {hasPlaceholders && (
                <p className="-mt-6 mb-8 inline-block px-4 py-2 text-sm text-stone-200 border border-dashed border-stone-500 rounded-xl">
                  <span className="font-bold text-amber-400">Placeholder.</span> Real quotes from hosts will go here.
                </p>
              )}
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((q, i) => (
                  <motion.li
                    key={i}
                    {...fadeUp}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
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
                  </motion.li>
                ))}
              </ul>
              {!hasPlaceholders && (
                <motion.p {...fadeUp} className="mt-8 text-sm text-stone-300">
                  From recommendations on{' '}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
                  >
                    my LinkedIn profile
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </motion.p>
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
              className="text-xs font-semibold uppercase tracking-widest text-stone-300 hover:text-amber-400 transition-colors"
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
