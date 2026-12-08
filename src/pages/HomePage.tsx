import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Instagram,
  ArrowUpRight,
  GraduationCap,
  Quote
} from 'lucide-react';
import SocialLinks, { LINKEDIN_URL, INSTAGRAM_URL } from '../components/SocialLinks';
import EmailAddress, { CONTACT_EMAIL, CONTACT_MAILTO } from '../components/EmailAddress';
import ContactForm from '../components/ContactForm';
import { CLUE_TRAIL_SUMMARY, PRODUCT_NAMES, UX_COFFEE_HOURS } from '../content/names';
import PrivacyNote from '../components/PrivacyNote';

// ─── Shared fade-in animation preset ───────────────────────────────────────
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

// ─── uxcoffeehours.com mentoring link ────────────────────────────────────────
const UxCoffeeHoursLink = () => (
  <a
    href={UX_COFFEE_HOURS.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
  >
    {UX_COFFEE_HOURS.label}
  </a>
);

// ─── Section label + heading ────────────────────────────────────────────────
const SectionHeader = ({ label, title }: { label: string; title: string }) => (
  <div className="mb-14">
    <motion.span
      {...fadeIn}
      className="text-[10px] uppercase tracking-[0.25em] text-amber-400/80 font-semibold block mb-3"
    >
      {label}
    </motion.span>
    <motion.h2
      {...fadeUp}
      className="text-4xl md:text-5xl font-light tracking-tight text-stone-100"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      {title}
    </motion.h2>
  </div>
);

// ─── Work experience row ─────────────────────────────────────────────────────
const ExperienceItem = ({
  role,
  company,
  period,
  description
}: {
  role: string;
  company: string;
  period: string;
  description: string;
}) => (
  <motion.div
    {...fadeUp}
    className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 py-12 border-b border-stone-800 last:border-0"
  >
    <div>
      <span className="text-sm font-medium text-stone-500 block mb-1">{period}</span>
      <span className="text-xs uppercase tracking-widest text-amber-300 font-bold">{company}</span>
    </div>
    <div>
      <h4 className="text-2xl font-light text-stone-100 mb-4">{role}</h4>
      <p className="text-stone-400 leading-relaxed max-w-2xl">{description}</p>
    </div>
  </motion.div>
);

// ─── Story card (products / case studies) ───────────────────────────────────
const StoryCard = ({
  eyebrow,
  title,
  body,
  tags
}: {
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
}) => (
  <motion.div
    {...fadeUp}
    className="p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl flex flex-col gap-6"
  >
    <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold">{eyebrow}</span>
    <h3 className="text-2xl font-medium text-stone-100">{title}</h3>
    <p className="text-stone-400 leading-relaxed text-sm flex-grow">{body}</p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
        >
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

// ─── Home Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const showGoogleWork = import.meta.env.VITE_SHOW_GOOGLE_PROJECTS === 'true';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950" style={{ '--serif-font': "'Cormorant Garamond', serif" } as React.CSSProperties}>

      {/* ── Navigation ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 ${
          scrolled
            ? 'bg-stone-950/90 backdrop-blur-xl border-b border-stone-800 py-3'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center gap-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 min-w-0"
          >
            <img
              src="/images/Generated Image June 29, 2026 - 12_09AM.png"
              alt="Ian Sagabaen"
              className="w-8 h-8 flex-shrink-0"
              style={{ borderRadius: '50%', objectFit: 'cover' }}
            />
            <div className="min-w-0 max-[359px]:hidden">
              <span className="text-sm font-semibold tracking-tight text-stone-100 block truncate">
                Ian Sagabaen
              </span>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Building', href: '#building' },
              { label: 'Teaching', href: '#teaching' },
              { label: 'Speaking', href: '/speaking' },
              { label: 'Testimonials', href: '#testimonials' },
              { label: 'Experience', href: '#journey' },
              { label: 'Contact', href: '#contact' }
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-widest text-stone-100 hover:text-amber-400 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <SocialLinks placement="header" />
            <a
              href={CONTACT_MAILTO}
              className="whitespace-nowrap px-5 py-2 border border-amber-400/70 text-amber-400 text-xs font-bold rounded-full hover:bg-amber-400 hover:text-stone-950 transition-all duration-200"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative pt-44 pb-36 px-6 overflow-hidden" style={{ backgroundColor: '#686861' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text column */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="inline-block px-4 py-1.5 bg-amber-400/10 text-amber-400 text-[10px] font-bold uppercase tracking-widest rounded-full mb-8 border border-amber-400/20">
                Designer · Builder · Mentor
              </span>

              <div className="mb-3">
                <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.05] text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Ian Sagabaen
                </h1>
                <p className="text-base text-amber-400 font-light tracking-wide mt-2">
                  (rhymes with Lion)
                </p>
              </div>

              <h2 className="text-3xl md:text-4xl font-light tracking-tight leading-[1.1] mb-10 text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Ten years simplifying enterprise systems at Google. Now I'm{' '}
                <span className="text-amber-400">building my own.</span>
              </h2>

              <p className="text-xl text-stone-100 font-light leading-relaxed mb-4">
                I'm an independent designer, founder and mentor. I build small products from scratch, mentor designers through difficult decisions, and teach creative thinking to people just starting out.
              </p>

              <p className="text-base text-stone-200 leading-relaxed mb-8">
                From 2016 to 2026 I spent about ten years designing at Google, leading UX strategy for enterprise systems across Workspace Security and Cloud. The biggest lesson from those years: complexity usually isn't necessary, it's just inherited. Today I bring that lesson to my own products, like {PRODUCT_NAMES.calendarScout} and {PRODUCT_NAMES.clueTrail}, {CLUE_TRAIL_SUMMARY}, and to the people I teach and mentor.
              </p>

              <p className="text-base text-stone-200 leading-relaxed mb-14">
                I also speak with audiences from elementary classrooms to early-career designers: career talks for students, workshops for university clubs, and one-on-one mentoring. If you're looking for a designer who's still in the work, not just talking about it,{' '}
                <Link
                  to="/speaking"
                  className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
                >
                  see my speaking page
                </Link>
                .
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#building"
                  className="px-6 py-3 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors duration-200"
                >
                  See what I'm building
                </a>
                <a
                  href="#contact"
                  className="px-6 py-3 border border-stone-700 text-stone-300 text-sm font-medium rounded-full hover:border-amber-400/50 hover:text-amber-400 transition-all duration-200"
                >
                  Get in touch
                </a>
              </div>
            </motion.div>

            {/* Headshot column - blended into background */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative hidden lg:flex justify-center items-center"
            >
              <div className="relative w-full max-w-lg aspect-[3/4] overflow-hidden rounded-3xl" style={{ background: '#686861' }}>
                {/* Soft vignette edges - blends portrait into background */}
                <div className="absolute inset-0 z-10 rounded-3xl"
                  style={{
                    boxShadow: 'inset 0 0 80px 40px #686861'
                  }}
                />
                <img
                  src="/images/headshot-ian.jpg"
                  alt="Ian Sagabaen"
                  className="w-full h-full object-cover object-top"
                  style={{ opacity: 0.9, filter: 'contrast(0.95) brightness(0.95)' }}
                />
                {/* Bottom gradient fade */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 z-10" style={{ background: 'linear-gradient(to top, #686861, transparent)' }} />
                {/* Top gradient fade */}
                <div className="absolute top-0 left-0 right-0 h-1/5 z-10" style={{ background: 'linear-gradient(to bottom, #686861, transparent)' }} />
                {/* Left edge fade */}
                <div className="absolute top-0 left-0 bottom-0 w-1/4 z-10" style={{ background: 'linear-gradient(to right, #686861, transparent)' }} />
                {/* Right edge fade */}
                <div className="absolute top-0 right-0 bottom-0 w-1/4 z-10" style={{ background: 'linear-gradient(to left, #686861, transparent)' }} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtle warm glow */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full pointer-events-none">
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-rose-500/5 rounded-full blur-[100px]" />
        </div>
      </section>

      {/* ── Google Work: What I've Actually Done ── */}
      {showGoogleWork && (
      <section id="work" className="py-32 px-6 bg-stone-900/50">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="At Scale" title="What I've done at Google" />

          {/* Data Migration - centerpiece story */}
          <motion.div
            {...fadeUp}
            className="mb-12 p-10 bg-stone-800/60 border border-stone-700/60 rounded-3xl"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
              Centerpiece · Data Migration
            </span>
            <h3 className="text-3xl font-medium text-stone-100 mb-6">
              The work I'm most proud of isn't the flashiest
            </h3>
            <div className="space-y-4 text-stone-400 leading-relaxed max-w-3xl">
              <p>
                Enterprise cloud migrations are some of the most thankless UX problems out there. A company decides to move years of files and workflows to a new platform, and the person responsible is usually an IT admin buried in a multi-step setup process that feels designed for engineers, not people.
              </p>
              <p>
                My job was to redesign that process. What came out of it was a simplified 3-step flow that hid the technical complexity without eliminating the control. The feedback from IT admins was that it finally felt like a product built for them. That's a harder outcome to measure than a conversion rate, but it's the one that sticks with me.
              </p>
              <p>
                The thing I learned is that simplicity is a design decision, not a given. You have to make a hundred small choices about what to show, what to defer, and what to get rid of entirely, and most of those choices are uncomfortable because someone, somewhere, will complain that you hid their favorite setting. You do it anyway because the alternative is a product that's technically complete and actually unusable.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-8">
              {['Onboarding', 'Simplicity', 'Enterprise IT', 'Growth'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Other work items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StoryCard
              eyebrow="Security · 2024–2026"
              title="Zero Trust Admin Experience"
              body="Designed the UX strategy for Private Service Connect, which lets enterprise admins configure network security without needing a networking degree. The challenge was making 30M+ user configurations feel legible when the underlying concepts are genuinely complex."
              tags={['Security', 'Architecture', 'Admin UX']}
            />
            <StoryCard
              eyebrow="Sales Tools · 2023–2024"
              title="Enterprise Sales Platform"
              body="Unified three separate internal tools that sales teams were cobbling together into workarounds. The challenge wasn't the interface design; it was figuring out which workflows actually mattered and which ones only existed because no one had questioned them yet."
              tags={['Internal Tools', 'Sales', 'Systems Thinking']}
            />
            <StoryCard
              eyebrow="Support · 2018–2023"
              title="Enterprise Support at Scale"
              body="Led design for the unified support experience across Google Cloud and Workspace. Supporting enterprise teams managing thousands of users, the challenge was building something that could handle their scale without requiring them to become Google experts just to get help."
              tags={['Support', 'Enterprise', 'Multi-product']}
            />
            <StoryCard
              eyebrow="Partners · 2018"
              title="Partner Directory & Certification"
              body="Built the tools that helped hundreds of Google Cloud partners manage their certifications and marketplace presence. Not glamorous work, but the kind of invisible infrastructure that makes an ecosystem actually function."
              tags={['Ecosystem', 'Partners', 'Certification']}
            />
          </div>

          <motion.div
            {...fadeUp}
            className="mt-12 p-8 bg-stone-800/40 border border-stone-700/40 rounded-2xl"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
              What this actually taught me
            </p>
            <p className="text-stone-300 leading-relaxed">
              Working at enterprise scale for this long means I've seen the same problem pattern enough times to recognize it: something that should be straightforward got complicated because each team added their piece without asking whether the whole thing still made sense. Most of my work is figuring out where that happened and making a case for cutting.
            </p>
          </motion.div>
        </div>
      </section>
      )}

      {/* ── What I'm Building ── */}
      <section id="building" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Independent Work" title="What I'm building" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Calendar Scout */}
            <motion.div
              {...fadeUp}
              className="p-10 bg-stone-800/50 border border-stone-700/60 rounded-3xl hover:border-amber-400/30 transition-colors duration-400"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
                Calendar Intelligence
              </span>
              <h3 className="text-2xl font-medium text-stone-100 mb-6">Calendar Scout</h3>
              <div className="space-y-4 text-stone-400 leading-relaxed text-sm">
                <p>
                  Newsletters often bury events in dense text: conference dates, submission deadlines, meetup times. Extracting them manually is tedious (copy the date, open calendar, click new event, paste details, repeat). If a newsletter has 5 dates, that's 5 manual steps.
                </p>
                <p>
                  Calendar Scout flips the workflow: forward the email, and it parses all dates automatically using AI, surfacing them in a single reply. One-time setup, then it runs invisibly in the background. It handles shared calendars so family or team schedules stay in sync without asking anyone to do the manual work.
                </p>
                <p>
                  The tool uses Gemini to read context (event name, time, day of week) and converts dense email prose into actionable calendar entries. It's the kind of automation that's only valuable if it's reliable. I've focused on accuracy over feature count.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-8 mb-6">
                {['Email Parsing', 'Calendar AI', 'Shared Scheduling'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://sendtoschedule.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg hover:bg-amber-300 transition-colors"
              >
                Visit Calendar Scout <ArrowUpRight size={14} />
              </a>
            </motion.div>

            {/* Localemaps */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="p-10 bg-stone-800/50 border border-stone-700/60 rounded-3xl hover:border-amber-400/30 transition-colors duration-400"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
                Community Discovery
              </span>
              <h3 className="text-2xl font-medium text-stone-100 mb-6">Localemaps</h3>
              <div className="space-y-4 text-stone-400 leading-relaxed text-sm">
                <p>
                  While traveling globally, I discovered a real market gap: faith community and worship location data exists but is fragmented and nearly impossible to navigate. Searching for congregations in unfamiliar cities meant scattered Facebook groups, outdated lists, and word-of-mouth referrals. That's a structural problem for diaspora communities worldwide.
                </p>
                <p>
                  I built Localemaps initially to solve my own friction. But instead of a static database, I evolved it into a conversational AI bot. The use case isn't passive lookup; it's active travel planning, relocation support, and finding communities that align with your specific faith practice and spiritual calendar. The bot handles context: the difference between a short visit and relocating, between routine gatherings and special observances.
                </p>
                <p>
                  What makes this work isn't the technology; it's the deep community knowledge (1,304+ faith community locations across continents, understanding worship patterns and observances, trusted access to community networks) combined with the friction-free interface. It's a niche-vertical play that combines community strategy with technical execution to identify an underserved market and use AI to make navigation invisible.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-8 mb-6">
                {['AI Filtering', 'Local Community', 'Maps'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://localemaps.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg hover:bg-amber-300 transition-colors"
              >
                Visit Localemaps <ArrowUpRight size={14} />
              </a>
            </motion.div>

            {/* Riddle Seekers */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="p-10 bg-stone-800/50 border border-stone-700/60 rounded-3xl hover:border-amber-400/30 transition-colors duration-400"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
                Family Games
              </span>
              <h3 className="text-2xl font-medium text-stone-100 mb-6">Riddle Seekers</h3>
              <div className="space-y-4 text-stone-400 leading-relaxed text-sm">
                <p>
                  A free, printable scavenger-hunt maker for families. Pick a theme and your kids' ages, and it writes the riddles and puzzles, gives the host a hiding guide, and builds a finale: a cut-out treasure map, a lockbox code, or a hidden prize. Paper-first and private: nothing is stored or sent.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-8 mb-6">
                {['Product Design', 'Kids & Family', 'Printable'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://riddleseekers.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg hover:bg-amber-300 transition-colors"
              >
                Visit Riddle Seekers <ArrowUpRight size={14} />
              </a>
            </motion.div>

            {/* Greatest Sign Maker */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="p-10 bg-stone-800/50 border border-stone-700/60 rounded-3xl hover:border-amber-400/30 transition-colors duration-400"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
                Design Philosophy Case Study
              </span>
              <h3 className="text-2xl font-medium text-stone-100 mb-6">The Greatest Sign Maker</h3>
              <div className="space-y-4 text-stone-400 leading-relaxed text-sm">
                <p>
                  I won a Twitter contest in 2012 to throw the first pitch at an Oakland A's game. I promised friends I'd get them on TV, so I created professional 20x30 foam core signs designed for broadcast legibility at 400+ feet away. When MLB.com published "Ian Sagabaen has to be greatest sign-maker in MLB history" on their Cut4 blog, the title stuck, and I've leaned into it ever since.
                </p>
                <p>
                  What matters isn't nostalgia. When{' '}
                  <a
                    href="https://medium.com/greatest-sign-maker/how-i-came-to-be-the-greatest-sign-maker-838ebff0cc00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
                  >
                    MLB.com featured my signs
                  </a>
                  , I realized I'd turned a cultural moment into authentic credibility. 13+ years as a season ticket holder, official A's FanFest appearances, eventually commissioned work directly from the A's. I didn't approach this as a fan making poster board, but as a designer who understood broadcast camera distance, typography, and what real content strategy means: niche enough to be clever, broad enough to resonate.
                </p>
                <p>
                  That same instinct (recognizing moments, working within constraints, building credibility through sustained effort) shows up in everything I design. It's the only method I know.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-8 mb-6">
                {['Constraint Design', 'Visual Communication', 'Clarity Over Perfection'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://greatestsignmaker.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg hover:bg-amber-300 transition-colors"
              >
                Visit Greatest Sign Maker <ArrowUpRight size={14} />
              </a>
            </motion.div>

            {/* Clue Trail */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="p-10 bg-stone-800/50 border border-stone-700/60 rounded-3xl hover:border-amber-400/30 transition-colors duration-400"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
                Family Play · Working Name
              </span>
              <h3 className="text-2xl font-medium text-stone-100 mb-6">{PRODUCT_NAMES.clueTrail}</h3>
              <div className="space-y-4 text-stone-400 leading-relaxed text-sm">
                <p>
                  A home scavenger hunt generator for parents. You answer five quick steps (who's hunting and how old they are, a theme, safe hiding spots around the house, and the finale), and it prints a ready-to-run pack: a hidden setup sheet for the grown-up, an answer key, and clue cards to cut out.
                </p>
                <p>
                  The design challenge is age. A clue that delights a nine-year-old stumps a four-year-old, so clues follow each child's age: read-aloud picture clues for the youngest, rhyming riddles in the middle, and riddles with code puzzles for older kids. It's free, needs no account, and stores nothing.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-8 mb-6">
                {['Print Design', 'Age-Adaptive Content', 'Family UX'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-stone-900/60 text-stone-400 text-[10px] font-semibold rounded-full uppercase tracking-wider border border-stone-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://clue-trail-hunt.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg hover:bg-amber-300 transition-colors"
              >
                Try {PRODUCT_NAMES.clueTrail} <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </div>

          <motion.div
            {...fadeUp}
            className="p-8 bg-stone-800/40 border border-stone-700/40 rounded-2xl"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block mb-4">
              The common thread
            </p>
            <p className="text-stone-300 leading-relaxed">
              Every project here started because I was frustrated with something. Calendar Scout, Localemaps, {PRODUCT_NAMES.clueTrail}, and my years at Google before them, all came from a real problem I couldn't solve any other way. That constraint has shaped everything I build. It forces you to think like a skeptic instead of an optimist. It's the only way I know to ship things that actually work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Teaching & Mentorship ── */}
      <section id="teaching" className="relative py-32 px-6 overflow-hidden">
        {/* Google Sunnyvale photo as full-width background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/speaking-google-sunnyvale.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
            style={{ opacity: 0.65 }}
          />
          {/* Dark gradient overlay - heavier at top and bottom for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/90 via-stone-950/70 to-stone-950/90" />
          {/* Extra left-side overlay for text column readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <SectionHeader label="Values" title="Giving Back" />


          {/* Text + Teaching Photos */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start mb-16">
            <div className="lg:col-span-2">
              <div className="space-y-6 text-stone-300 leading-relaxed">
                <p className="text-lg text-stone-200">
                  I grew up being taught by people who were generous with what they knew. I don't take that for granted, and I try to pay it forward as directly as I can.
                </p>
                <p>
                  A year abroad in Japan changed everything for me. Through{' '}
                  <a
                    href="https://goabroad.sjsu.edu/index.cfm?FuseAction=Programs.ViewProgramAngular&id=34759"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
                  >
                    San Jose State University's EPOK program
                  </a>
                  , I was dropped into rural Okayama with no language and no safety net. That forced me to ask for help constantly, to navigate ambiguity, to figure things out alone. I was incredibly shy. I wasn't the same person when I left. I bring that lesson directly to everyone I mentor: you don't need perfect clarity to start. You just need courage and the willingness to ask for help. That's why I consistently push mentees to study or work abroad. There's no substitute for the growth that comes from being genuinely lost.
                </p>
                <p>
                  For the past several years I've been an art docent across the elementary school district, which means going into classrooms and talking about art history in ways that seven-year-olds can actually track. It's the most challenging teaching I do, and I love it. You can't hide behind jargon with kids. You have to actually know what you're talking about and then find the version of it that lands.
                </p>
                <p>
                  I bring the same instinct to mentoring designers. I've worked with people through{' '}
                  <a
                    href="https://adplist.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
                  >
                    ADPList
                  </a>{' '}
                  and <UxCoffeeHoursLink /> since 2020, and through internal programs during my Google years. The common thread is that most people don't need more information. They need someone to help them figure out what they already know and what question to ask next.
                </p>
                <p>
                  Some of this work has grown into something more structured. Through{' '}
                  <a
                    href="https://thesagafoundation.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
                  >
                    The Saga Foundation
                  </a>
                  , I'm building the infrastructure to do this at a larger scale: scholarships, mentorship pipelines, and resources for people who don't have easy access to the design world. There's a specific focus on Filipino and Asian empowerment in tech. I want to be a healthy role model for pinoy UXers and builders who are trying to figure out their path. It's the next chapter of this work.
                </p>
              </div>
            </div>

            {/* Speaking photo - SJSU + CSU Long Beach */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex flex-col gap-4 lg:col-span-3"
            >
              {/* Hero speaking photo - SJSU (top, full width) */}
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-stone-700/40 bg-stone-800/40">
                <img
                  src="/images/speaking-sjsu.png"
                  alt="Ian speaking at San Jose State University UX·UI Association career talk"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 text-xs text-stone-300 font-medium">
                  San Jose State University · UX·UI Association
                </p>
              </div>

              {/* CSU Long Beach photo */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-700/40 bg-stone-800/40">
                <img
                  src="/images/speaking-csu-longbeach.jpg"
                  alt="Ian speaking at CSU Long Beach"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 text-[10px] text-stone-300 font-medium leading-snug">
                  CSU Long Beach
                </p>
              </div>
            </motion.div>
          </div>

          {/* Teaching subsections - full width card grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Workshops & Content */}
            <motion.div
              {...fadeUp}
              className="p-6 bg-stone-800/40 border border-stone-700/40 rounded-2xl"
            >
              <h4 className="text-sm font-bold uppercase tracking-widest text-stone-100 mb-3">
                Workshops & Content
              </h4>
              <p className="text-sm text-stone-300 leading-relaxed">
                Building curriculum around the designer-to-founder path. Practical, not inspirational. What do you actually do on day one.
              </p>
            </motion.div>

            {/* 2. Design Mentorship */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="p-6 bg-stone-800/40 border border-stone-700/40 rounded-2xl"
            >
              <h4 className="text-sm font-bold uppercase tracking-widest text-stone-100 mb-3">
                Design Mentorship
              </h4>
              <p className="text-sm text-stone-300 leading-relaxed">
                Working with emerging designers through ADPList and <UxCoffeeHoursLink />, and earlier through Google programs. Focus on career decisions, not just craft.
              </p>
            </motion.div>

            {/* 3. Community Building */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="p-6 bg-stone-800/40 border border-stone-700/40 rounded-2xl"
            >
              <h4 className="text-sm font-bold uppercase tracking-widest text-stone-100 mb-3">
                Community Building
              </h4>
              <p className="text-sm text-stone-300 leading-relaxed">
                ERGs, collaborative workshops, spaces where people can experiment without being experts first. You don't need permission or credentials to participate.
              </p>
            </motion.div>

            {/* 4. Art Docent */}
            <motion.div
              {...fadeUp}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="p-6 bg-stone-800/40 border border-stone-700/40 rounded-2xl"
            >
              <h4 className="text-sm font-bold uppercase tracking-widest text-stone-100 mb-3">
                Art Docent
              </h4>
              <p className="text-sm text-stone-300 leading-relaxed">
                Teaching art history across elementary school district classrooms. The constraint of making it land with kids makes me a sharper teacher everywhere else.
              </p>
            </motion.div>
          </div>

          {/* In the Media - Featured Appearances */}
          <div className="mt-16 space-y-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-amber-400/70 font-semibold block">
              In the Media
            </p>
            {[
              {
                to: '/podcast',
                image: '/images/1747897015528.jpeg',
                alt: 'Roots: Episode 89 - International Man of Mystery featuring Ian Sagabaen',
                description: (
                  <>
                    I was featured on <span className="font-semibold text-stone-100">Roots: A Podcast on Filipino Designers</span>, where I talked about my journey from being the quiet kid from San Jose, to studying abroad in Japan, to building my practice across Silicon Valley tech companies. The episode covers design thinking, overcoming imposter syndrome, and why constraint-based design matters.
                  </>
                ),
                cta: 'Read transcript'
              },
              {
                to: '/press/ai-questions-answered',
                image: 'https://i.ytimg.com/vi/XZMOGfboVLM/hqdefault.jpg',
                alt: 'A.I. Questions Answered - INCRadio DZEM954 Silicon Valley Satellite Studio featuring Ian Sagabaen',
                description: (
                  <>
                    I joined <span className="font-semibold text-stone-100">INCRadio DZEM954's Silicon Valley satellite studio</span> for a segment called "A.I. Questions Answered," fielding everyday questions about artificial intelligence for a general audience.
                  </>
                ),
                cta: 'Read summary'
              },
              {
                to: '/press/how-we-use-ai',
                image: 'https://i.ytimg.com/vi/ZWHXCgcPTP0/hqdefault.jpg',
                alt: 'How We Use A.I. - INCRadio DZEM954 Silicon Valley featuring Ian Sagabaen',
                description: (
                  <>
                    On <span className="font-semibold text-stone-100">INCRadio DZEM954's "How We Use A.I."</span> segment (aired March 22, 2025), I talked about how everyday people and businesses were beginning to fold AI tools into daily work.
                  </>
                ),
                cta: 'Read summary'
              }
            ].map((item) => (
              <motion.div
                key={item.to}
                {...fadeUp}
                className="p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl flex flex-col md:flex-row gap-8 items-center"
              >
                {/* Thumbnail */}
                <Link
                  to={item.to}
                  className="group flex-shrink-0 overflow-hidden rounded-2xl border border-stone-700/40 hover:border-amber-400/40 transition-colors duration-300 w-48 h-48"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity duration-300"
                    loading="lazy"
                  />
                </Link>

                {/* Text Content */}
                <div className="flex-1 min-w-0 w-full flex flex-col justify-center items-center md:items-start gap-4 text-center md:text-left">
                  <p className="text-stone-300 leading-relaxed text-sm">
                    {item.description}
                  </p>
                  <Link
                    to={item.to}
                    className="px-6 py-2 bg-amber-400 text-stone-950 text-sm font-bold rounded-full hover:bg-amber-300 transition-colors duration-200 w-fit inline-flex items-center gap-2"
                  >
                    {item.cta} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="What People Say" title="From the people I've mentored" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                quote: "Ian took the time to share his story and give us honest, helpful advice about working in the field. You could tell how passionate he is about UX, and it made me even more excited to keep pushing forward on my own path.",
                name: "Constanza Sanchez Peral",
                context: "Human Factors Engineer Co-Op · General Dynamics Land Systems"
              },
              {
                quote: "Ian was also super open in guiding us toward what makes a great UX-er, and how his own personal experiences lead him to where he is today!",
                name: "Abdullah Rehman",
                context: "Human Factors graduate group · Campus tour guest"
              },
              {
                quote: "He is a delightful person to be around and has some of the best advice when it comes to navigating UX obstacles with stakeholders.",
                name: "Catherine Hinzie",
                context: "Lead Product Designer, Accessibility · Slack"
              },
              {
                quote: "He gives advice from a down-to-earth perspective and, although he has so much to give and so much he has achieved, he is really humble.",
                name: "Jasmine Ke",
                context: "Senior Product Designer · Rokt"
              },
              {
                quote: "We were two designers, and he taught us the basic principles of good results, he gave us confidence, we showed him how we want to improve, and he was able to make our goals clear, he really gave us a lot of help.",
                name: "E F-L. Sinatra",
                context: "Co-founder / Design Director · Lalilala"
              },
              {
                quote: "Ian is an amazing mentor to work with. We met through UX Coffee. His superpowers are UX industrial knowledge, encouragement, and interpersonal integrity.",
                name: "Peixin Fu",
                context: "Senior Product Designer · Microsoft"
              }
            ].map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="p-8 bg-stone-800/50 border border-stone-700/60 rounded-3xl flex flex-col gap-6"
              >
                <Quote size={20} className="text-amber-400/40 flex-shrink-0" />
                <p className="text-stone-300 leading-relaxed text-sm flex-grow">
                  "{t.quote}"
                </p>
                <div className="pt-4 border-t border-stone-700/50">
                  <p className="text-sm font-semibold text-stone-100">{t.name}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{t.context}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-sm text-stone-400">
            From recommendations on{' '}
            <a
              href="https://www.linkedin.com/in/iansagabaen/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
            >
              my LinkedIn profile
            </a>
            .
          </p>
        </div>
      </section>

      {/* ── Professional Timeline ── */}
      <section id="journey" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Timeline" title="Where I've worked" />

          <div>
            <ExperienceItem
              period="2016 - 2026"
              company="Formerly at Google"
              role="Designer"
              description="Led UX strategy for systems serving 30M+ enterprise users across Workspace Security and Cloud. Shaped design patterns adopted across 40+ product teams, standardizing the approach to complex admin workflows. Worked on everything from security dashboards handling thousands of configurations to AI-driven support systems, to customer migrations. Ten years of this has taught me one consistent thing: complexity usually isn't necessary, it's just inherited."
            />
            <ExperienceItem
              period="2015 - 2016"
              company="Facebook"
              role="Product Design Contractor"
              description="Shipped customer sales tools features for the Facebook sales teams, contributing to a 35% increase in feature adoption through rapid prototyping and UX validation cycles. Conducted persona research through user interviews and created rapid prototypes for real-user testing. Built style guide integrating new components with Facebook's developer library. Led design for hackathon projects shipping outside normal scope, proving rapid iteration without the burden of polish-first thinking."
            />
            <ExperienceItem
              period="2013 - 2015"
              company="SugarSync"
              role="Principal Product Designer"
              description="Led product design for cloud storage when consumer skepticism was high. Designed core sharing and sync experience across desktop, web, mobile. Drove product-market fit signals: 45% increase in user retention post-redesign, secured 25+ SMB pilot customers validating product fit. Helped the team build reliable access patterns that became defensible against larger competitors."
            />
            <ExperienceItem
              period="2008 - 2012"
              company="CompareNetworks"
              role="Senior Graphic Designer"
              description="Led the design for niche medical, biotech, dental, and publication B2B marketplace pages across verticals. Increased lead conversions through skeptic-targeting design patterns that prioritized specs and accuracy over aesthetic flourish. Managed design systems supporting 6M+ monthly impressions. Learned how to design for audiences that distrust marketing. A skill that proved invaluable across my career."
            />
          </div>
        </div>
      </section>

      {/* ── Education & Contact ── */}
      <section id="contact" className="py-32 px-6 bg-stone-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

            {/* Education */}
            <div>
              <SectionHeader label="Foundation" title="Education" />
              <motion.div
                {...fadeUp}
                className="flex gap-6 items-start"
              >
                <div className="p-4 bg-stone-800/60 border border-stone-700/40 rounded-2xl">
                  <GraduationCap size={28} className="text-amber-400" />
                </div>
                <div>
                  <h4 className="text-xl font-medium text-stone-100 mb-1">San Jose State University</h4>
                  <p className="text-stone-400">BA Graphic Design, Minor in Photography</p>
                </div>
              </motion.div>
            </div>

            {/* Contact */}
            <div>
              <SectionHeader label="Contact" title="Let's figure something out" />
              <motion.div
                {...fadeUp}
                className="space-y-4"
              >
                <p className="text-stone-400 leading-relaxed mb-8">
                  I'm open to speaking at conferences, collaborating on products where design is actually hard, and mentoring designers at any stage. If you're not sure whether it's worth reaching out, it probably is.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={CONTACT_MAILTO}
                    className="sm:col-span-2 flex items-center justify-between p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl hover:border-amber-400/40 hover:bg-stone-800/80 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4">
                      <Mail size={18} className="text-amber-400" />
                      <span className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold text-stone-200">Email me</span>
                        <span className="text-sm text-stone-300 break-all">{CONTACT_EMAIL}</span>
                      </span>
                    </div>
                    <ArrowUpRight size={16} className="text-stone-500 group-hover:text-amber-400 transition-colors" />
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl hover:border-amber-400/40 hover:bg-stone-800/80 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4">
                      <Linkedin size={18} className="text-amber-400" />
                      <span className="text-sm font-semibold text-stone-200">LinkedIn</span>
                    </div>
                    <ArrowUpRight size={16} className="text-stone-500 group-hover:text-amber-400 transition-colors" />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 bg-stone-800/50 border border-stone-700/60 rounded-2xl hover:border-amber-400/40 hover:bg-stone-800/80 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4">
                      <Instagram size={18} className="text-amber-400" />
                      <span className="text-sm font-semibold text-stone-200">Instagram</span>
                    </div>
                    <ArrowUpRight size={16} className="text-stone-500 group-hover:text-amber-400 transition-colors" />
                  </a>
                </div>
                <div className="pt-4">
                  <ContactForm />
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 px-6 border-t border-stone-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-600 font-medium uppercase tracking-widest">
            © {new Date().getFullYear()} Ian Sagabaen
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <EmailAddress />
            <SocialLinks placement="footer" className="gap-2" />
          </div>
          <div className="flex gap-8">
            {['Designer', 'Founder', 'Mentor'].map((label) => (
              <span key={label} className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-700">
                {label}
              </span>
            ))}
          </div>
        </div>
        <PrivacyNote />
      </footer>

    </div>
  );
}
