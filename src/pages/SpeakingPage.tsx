import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Mail, Quote } from 'lucide-react';
import SocialLinks, { INSTAGRAM_URL, LINKEDIN_URL } from '../components/SocialLinks';
import EmailAddress, { CONTACT_EMAIL, CONTACT_MAILTO } from '../components/EmailAddress';
import { CLUE_TRAIL_SUMMARY, PRODUCT_NAMES, UX_COFFEE_HOURS } from '../content/names';
import PrivacyNote from '../components/PrivacyNote';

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

// Same contact route the rest of the site uses.
const EMAIL_HREF = `${CONTACT_MAILTO}?subject=Speaking%20inquiry`;
const LINKEDIN_HREF = LINKEDIN_URL;

// ─── Content ────────────────────────────────────────────────────────────────
const talks = [
  {
    title: 'Product Design for Product Leaders in the Age of AI',
    audience: 'University product clubs · Workshop',
    abstract:
      'When anyone can prototype in minutes, what do product leaders still need to know about design? This session covers design fundamentals and process, then runs a hands-on AI design sprint where teams write a brief, build the smallest useful thing, steer instead of starting over, and test it with real people.'
  },
  {
    title: 'Designers Don’t Guess',
    audience: 'Middle and high school students · Interactive',
    abstract:
      'What does a UX designer actually do all day? Students find out by becoming participants in a live usability study of an app they already use, then watch a redesign take shape from what they said, and see how the design loop mirrors the scientific method.'
  },
  {
    title: 'The Habit That Becomes a Career',
    audience: 'Art students · Career talk',
    abstract:
      'The skills students build in art class, like composition, color, type, critique and redoing work, are the same ones designers use every day. This talk traces a path from sketchbook to screen, maps the wide range of creative careers, and closes with practical advice: photograph your work, practice beats talent, and tools change but a good eye doesn’t.'
  }
];

function UxCoffeeHoursLink() {
  return (
    <a
      href={UX_COFFEE_HOURS.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
    >
      {UX_COFFEE_HOURS.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Audience range, youngest to oldest. Audience-focused on purpose: no dates,
// no named schools or events.
const audiences: { level: string; focus: string; detail: ReactNode }[] = [
  {
    level: 'Elementary classrooms',
    focus: 'Hands-on art and design lessons',
    detail:
      'As a volunteer art docent, I lead hands-on art lessons in elementary classrooms, adapted for each grade. Kids are the toughest and most honest audience there is: if an idea doesn’t land, you know right away.'
  },
  {
    level: 'Middle and high school',
    focus: 'Career talks and career days',
    detail:
      'Career presentations on design as a career: what designers actually do all day, how art-class skills turn into creative jobs, and a live activity so students try the work themselves. One teacher invited me back to speak to the architecture class.'
  },
  {
    level: 'University',
    focus: 'Workshops and talks for student clubs',
    detail:
      'Workshops and talks for student product and design clubs, including a hands-on product design workshop I co-led at the University of California, Davis. I’ve also hosted campus visits for university Human Factors student groups.'
  },
  {
    level: 'Early-career designers',
    focus: 'One-on-one career mentoring since 2020',
    detail: (
      <>
        Through ADPList and <UxCoffeeHoursLink /> I mentor aspiring and early-career designers on portfolios,
        interviews and career decisions. More than 30 mentees have left written recommendations.
      </>
    )
  }
];

const quotes = [
  {
    quote:
      'He was able to point out exactly what I was confused about and gave me actionable advice on building my portfolio.',
    name: 'Julie Z.',
    role: 'Founder & Designer, Kamyi.Art Origami Designs'
  },
  {
    quote: 'He is a great speaker and also a great listener.',
    name: 'Jina Y.',
    role: 'Senior Product Designer, JPMorgan Chase & Co.'
  },
  {
    quote:
      'I gained insights that may have taken me so much time to learn on my own, and Ian was able to cut down on that learning time and share really helpful tips and knowledge about UX and applying to roles/entering the field.',
    name: 'Kate A.',
    role: 'User Researcher, 8am'
  },
  {
    quote:
      'He is a lot more experienced than I am, but he respected me as a designer, not like a newbie who just came out of college.',
    name: 'Cindy Z.',
    role: 'Senior Product Designer, PNC'
  },
  {
    quote:
      'I’ve learned to not only show what I did, but also tell the story of who I am as a designer.',
    name: 'Zhu L.',
    role: 'Product Designer 2, Microsoft'
  },
  {
    quote:
      'His insights into how to tell a good story are super helpful when it comes to polishing the portfolio. He is very easy to talk to and creates a safe environment for me to voice my questions and concerns.',
    name: 'Peixin F.',
    role: 'Senior Product Designer, Microsoft'
  },
  {
    quote:
      'Ian was so open about his experiences and the design industry in general, in addition to providing concrete advice that I will carry throughout the rest of my design career.',
    name: 'Marisa N.',
    role: 'Product Lead, US Growth, Ufonia'
  },
  {
    quote:
      'Just from speaking to Ian alone you’ll notice that he’s remarkably passionate about UX and genuinely supports the UX community.',
    name: 'Omer H.',
    role: 'Product Designer, Zebra Technologies'
  },
  {
    quote:
      'I really appreciate his honesty and willingness to share his own stories and insights. It is very helpful and gives me lots of confidence.',
    name: 'Yue Z.',
    role: 'Associate, Senior Planner, WHA'
  },
  {
    quote:
      'His positivity and willingness to share with the community - students who aspire to become future Googlers - means so much to me personally.',
    name: 'Aubrey C.',
    role: 'Program Manager, Santa Clara County Office of Education'
  },
  {
    quote:
      'Ian took the time to share his story and give us honest, helpful advice about working in the field.',
    name: 'Constanza S.',
    role: 'Human Factors Engineer Co-Op, General Dynamics Land Systems'
  },
  {
    quote:
      'Ian is also a great source of inspiration and knowledge in the field of UX, and throughout the tour was incorporating those elements to keep us entertained and actively engaged!',
    name: 'Abdullah R.',
    role: 'Human Factors graduate group, campus tour guest'
  }
];

const formats = [
  'Talks and guest lectures',
  'Hands-on workshops',
  'Portfolio review sessions',
  'Panels and judging',
  'Career days for younger students'
];

// ─── Small building blocks ──────────────────────────────────────────────────
const SectionHeader = ({ id, label, title }: { id: string; label: string; title: string }) => (
  <div className="mb-12">
    <motion.p
      {...fadeIn}
      className="text-[11px] uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3"
    >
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

// ─── Page ───────────────────────────────────────────────────────────────────
export default function SpeakingPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Speaking · Ian Sagabaen';
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950">
        {/* Navigation */}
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
                href={EMAIL_HREF}
                className="whitespace-nowrap px-5 py-2 border border-amber-400/70 text-amber-400 text-xs font-bold rounded-full hover:bg-amber-400 hover:text-stone-950 transition-all duration-200"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </nav>

        <main>
          {/* Hero */}
          <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-6 overflow-hidden bg-stone-900/50" aria-labelledby="speaking-title">
            <div className="max-w-6xl mx-auto">
              <motion.div {...fadeIn}>
                <Link
                  to="/"
                  className="px-4 py-2 border border-stone-700 text-amber-400 hover:border-amber-400 hover:text-amber-300 transition-all duration-200 text-sm font-medium mb-10 inline-flex items-center gap-1 rounded-full"
                >
                  Back to portfolio
                </Link>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 lg:items-end">
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <p className="inline-block px-4 py-1.5 bg-amber-400/10 text-amber-400 text-[11px] font-bold uppercase tracking-widest rounded-full mb-8 border border-amber-400/20">
                    Speaking · Workshops · Mentoring
                  </p>
                  <h1
                    id="speaking-title"
                    className="text-5xl md:text-7xl font-light tracking-tight leading-[1.05] text-white"
                    style={serif}
                  >
                    Talks that leave people with something to <span className="text-amber-400">use.</span>
                  </h1>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <p className="text-lg md:text-xl text-stone-200 font-light leading-relaxed mb-6 max-w-2xl">
                    I speak with students, clubs and teams about design careers, how design really works, and
                    using AI in product work. Every session is practical: real examples, a hands-on activity where it fits,
                    and plenty of room for questions.
                  </p>
                  <p className="text-base text-stone-300 leading-relaxed mb-8 max-w-2xl">
                    My audiences run from elementary classrooms to early-career designers: art lessons for young
                    kids, career talks for middle and high schoolers, workshops for university clubs, and
                    one-on-one mentoring for designers just starting out.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={EMAIL_HREF}
                      className="px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors duration-200 inline-flex items-center gap-2"
                    >
                      Invite me to speak <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <Link
                      to="/speak"
                      className="px-6 py-3 border border-amber-400/70 text-amber-400 text-sm font-bold rounded-full hover:bg-amber-400 hover:text-stone-950 transition-all duration-200"
                    >
                      Book a session
                    </Link>
                    <a
                      href="#talks"
                      className="px-6 py-3 border border-stone-600 text-stone-200 text-sm font-medium rounded-full hover:border-amber-400/60 hover:text-amber-400 transition-all duration-200"
                    >
                      See talk topics
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Landscape workshop photo, cropped so Ian and the slide stay in frame */}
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

          {/* Bio */}
          <section className="py-24 md:py-28 px-6" aria-labelledby="bio-title">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-0 lg:gap-16">
              <div>
                <SectionHeader id="bio-title" label="Speaker bio" title="About Ian" />
                <motion.figure {...fadeUp} className="mb-12 lg:mb-0 w-full max-w-[240px] lg:max-w-[280px]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-stone-700/60 bg-stone-800">
                    <img
                      src="/images/headshot-ian.jpg"
                      alt="Portrait of Ian Sagabaen in a grey suit, smiling and looking to the side"
                      width={747}
                      height={1024}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </motion.figure>
              </div>
              <motion.div {...fadeUp} className="space-y-5 text-stone-300 leading-relaxed lg:pt-8">
                <p className="text-lg text-stone-200">
                  Ian Sagabaen (rhymes with Lion) is an independent designer, founder and mentor based in the San
                  Francisco Bay Area. For more than 15 years he has designed products for enterprise teams and
                  everyday people. He is a UX design lead who spent about ten years designing at Google, from 2016 to 2026, where he
                  led UX strategy for enterprise systems across Workspace Security and Cloud. Today he builds small
                  software products of his own, including {PRODUCT_NAMES.calendarScout} and{' '}
                  {PRODUCT_NAMES.clueTrail}, {CLUE_TRAIL_SUMMARY}.
                </p>
                <p>
                  Since 2020 he has mentored aspiring designers around the world through ADPList and{' '}
                  <UxCoffeeHoursLink />,
                  focusing on portfolios, interviews and career decisions. He speaks with audiences from elementary
                  classrooms to university product clubs about design careers, how design really works, and using
                  AI in product design.
                </p>
                <p>
                  Ian studied graphic design at San Jose State University and spent a formative year in Japan
                  through a study-abroad program. He also volunteers as an art docent in elementary school
                  classrooms.
                </p>
                <p className="text-sm text-stone-400">
                  Organizers are welcome to use this bio and headshot in event listings.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Talk topics */}
          <section id="talks" className="py-24 md:py-28 px-6 bg-stone-900/50 scroll-mt-20" aria-labelledby="talks-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="talks-title" label="Talk topics" title="What I can speak about" />
              <ul className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {talks.map((talk, i) => (
                  <motion.li
                    key={talk.title}
                    {...fadeUp}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
                    className="p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl flex flex-col gap-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">
                      {talk.audience}
                    </p>
                    <h3 className="text-2xl font-medium text-stone-100">{talk.title}</h3>
                    <p className="text-stone-300 leading-relaxed text-sm">{talk.abstract}</p>
                  </motion.li>
                ))}
              </ul>
              <motion.p {...fadeUp} className="mt-8 text-sm text-stone-400 max-w-3xl">
                Each talk can run as a 30 to 45 minute session or grow into a longer workshop, and I tailor it to the
                room, from middle school classrooms to university product teams. Small-group portfolio reviews can be
                added to any of them.
              </motion.p>
            </div>
          </section>

          {/* Audience range */}
          <section className="py-24 md:py-28 px-6" aria-labelledby="audiences-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="audiences-title" label="Track record" title="Who I speak with" />
              <motion.p {...fadeUp} className="-mt-6 mb-10 text-stone-300 leading-relaxed max-w-3xl">
                From the youngest learners to designers starting their careers, I adapt the same practice to
                whoever is in the room.
              </motion.p>
              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Audiences, youngest to oldest">
                {audiences.map((a, i) => (
                  <motion.li
                    key={a.level}
                    {...fadeUp}
                    transition={{ delay: i * 0.08, duration: 0.6 }}
                    className="relative p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="text-4xl font-light text-amber-400 leading-none"
                        style={serif}
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px flex-grow bg-gradient-to-r from-amber-400/50 to-transparent" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-medium text-stone-100">{a.level}</h3>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-semibold">{a.focus}</p>
                    <p className="text-stone-300 leading-relaxed text-sm">{a.detail}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 md:py-28 px-6 bg-stone-900/50" aria-labelledby="quotes-title">
            <div className="max-w-6xl mx-auto">
              <SectionHeader id="quotes-title" label="In their words" title="What mentees and attendees say" />
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quotes.map((q, i) => (
                  <motion.li
                    key={q.name}
                    {...fadeUp}
                    transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
                    className="p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl"
                  >
                    <figure className="h-full flex flex-col gap-6">
                      <Quote size={20} className="text-amber-400/60 flex-shrink-0" aria-hidden="true" />
                      <blockquote className="text-stone-200 leading-relaxed text-sm flex-grow">
                        <p>“{q.quote}”</p>
                      </blockquote>
                      <figcaption className="pt-4 border-t border-stone-700/50">
                        <span className="block text-sm font-semibold text-stone-100">{q.name}</span>
                        <span className="block text-xs text-stone-400 mt-0.5">{q.role}</span>
                      </figcaption>
                    </figure>
                  </motion.li>
                ))}
              </ul>
              <motion.p {...fadeUp} className="mt-8 text-sm text-stone-400">
                From recommendations on{' '}
                <a
                  href={LINKEDIN_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
                >
                  my LinkedIn profile
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </motion.p>
            </div>
          </section>

          {/* Formats + contact */}
          <section id="book" className="py-24 md:py-28 px-6" aria-labelledby="book-title">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <SectionHeader id="book-title" label="Invite me" title="Bring a session to your group" />
                <motion.p {...fadeUp} className="text-stone-300 leading-relaxed mb-8">
                  I work with university clubs, design programs, schools and teams around the Bay Area. Send a
                  note with your audience, date and what you'd like people to walk away with, and we'll shape
                  the session from there. Ready to book? See{' '}
                  <Link to="/speak" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
                    sessions and pricing
                  </Link>
                  .
                </motion.p>
                <motion.ul {...fadeUp} className="flex flex-wrap gap-2" aria-label="Session formats">
                  {formats.map((f) => (
                    <li
                      key={f}
                      className="px-3 py-1.5 bg-stone-900/60 text-stone-300 text-[11px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/60"
                    >
                      {f}
                    </li>
                  ))}
                </motion.ul>
              </div>

              <motion.div {...fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 content-center">
                <a
                  href={EMAIL_HREF}
                  className="sm:col-span-2 flex items-center justify-between p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl hover:border-amber-400/40 hover:bg-stone-800/80 transition-all duration-200 group"
                >
                  <span className="flex items-center gap-4">
                    <Mail size={18} className="text-amber-400" aria-hidden="true" />
                    <span className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-stone-200">Email me</span>
                      <span className="text-sm text-stone-300 break-all">{CONTACT_EMAIL}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="text-stone-400 group-hover:text-amber-400 transition-colors" aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl hover:border-amber-400/40 hover:bg-stone-800/80 transition-all duration-200 group"
                >
                  <span className="flex items-center gap-4">
                    <Linkedin size={18} className="text-amber-400" aria-hidden="true" />
                    <span className="text-sm font-semibold text-stone-200">
                      LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="text-stone-400 group-hover:text-amber-400 transition-colors" aria-hidden="true" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl hover:border-amber-400/40 hover:bg-stone-800/80 transition-all duration-200 group"
                >
                  <span className="flex items-center gap-4">
                    <Instagram size={18} className="text-amber-400" aria-hidden="true" />
                    <span className="text-sm font-semibold text-stone-200">
                      Instagram<span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="text-stone-400 group-hover:text-amber-400 transition-colors" aria-hidden="true" />
                </a>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Footer */}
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
