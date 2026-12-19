// Content for the draft /speak page (what Ian can be hired for).
// Everything a person would edit later lives in this one file:
//   1. DRAFT_MODE      -> flip to false when the page is ready to be public
//   2. PRICING         -> the single easy-to-edit pricing spot (two tracks per offer)
//   3. TESTIMONIALS    -> real LinkedIn recommendations, verbatim
//   4. OFFERS          -> the menu of sessions

// While true: the page shows a small "draft" note and asks search engines not to index it.
// Set to false when Ian decides the page is public.
export const DRAFT_MODE = false;

export type OfferId =
  | 'career-talk'
  | 'career-workshop'
  | 'vibe-coding-101'
  | 'portfolio-clinic'
  | 'mock-interviews'
  | 'idea-to-launch'
  | 'vibe-coding-cohort';

// ─── PRICING: edit here only ────────────────────────────────────────────────
// One line per offer, two tracks each. Edit the text and the offer cards and the
// copy-paste funding text both update. Source and reasoning:
// research/2026-12-17-speaker-workshop-pricing.md (numbers may change after more research).
export const TRACK_LABELS = {
  students: 'Student clubs and campus groups',
  companies: 'Companies and paid programs'
};

export type Price = { students: string; companies: string };

export const PRICING: Record<OfferId, Price> = {
  'career-talk': { students: '$250', companies: '$1,000' },
  'career-workshop': { students: '$500', companies: '$2,000' },
  'vibe-coding-101': { students: '$500', companies: '$2,500' },
  'vibe-coding-cohort': { students: '$400 per session', companies: '$2,000 per session' },
  // "From" prices are estimates scaled from the researched prices, not researched numbers.
  'portfolio-clinic': { students: 'From $400', companies: 'From $1,500' },
  'mock-interviews': { students: 'From $500', companies: 'From $2,000' },
  'idea-to-launch': {
    students: 'From $800 (half day; full day by quote)',
    companies: 'From $3,000 (half day; full day by quote)'
  }
};

// ─── Offers ─────────────────────────────────────────────────────────────────
export type Offer = {
  id: OfferId;
  tier: 'core' | 'also';
  title: string;
  bestFor: string;
  length: string;
  format: string;
  // One plain sentence used on the card and in the funding text.
  summary: string;
  walkAway: string[];
};

export const OFFERS: Offer[] = [
  {
    id: 'career-talk',
    tier: 'core',
    title: 'Career talk',
    bestFor: 'Club meetings, career center events, speaker series',
    length: '45 minutes (talk plus Q&A)',
    format: 'In person, any group size',
    summary:
      'A candid talk about starting a design or tech career today, including what the first job really looks like and how to stand out when AI tools are changing the work.',
    walkAway: [
      'A clear picture of how design and product careers actually work',
      'Two or three concrete things to do this month',
      'Honest answers to the questions they were afraid to ask'
    ]
  },
  {
    id: 'career-workshop',
    tier: 'core',
    title: 'Career workshop',
    bestFor: 'New grads and seniors getting ready to apply',
    length: '2 hours',
    format: 'In person, best with 10 to 40 people',
    summary:
      'A hands-on session on resumes, portfolios and the first-job reality, with time to work on your own materials and get feedback.',
    walkAway: [
      'A stronger resume and a plan for their portfolio',
      'A realistic picture of the job search and the first year on the job',
      'A short list of next steps they chose themselves'
    ]
  },
  {
    id: 'vibe-coding-101',
    tier: 'core',
    title: 'Vibe Coding 101',
    bestFor: 'Anyone curious about AI coding tools, with no coding experience needed',
    length: '2 hours, hands-on',
    format: 'In person; each person brings a laptop',
    summary:
      'A beginner-friendly session where everyone builds and ships a small working thing using AI coding tools, from idea to something they can share a link to.',
    walkAway: [
      'A small project they built themselves, live on the web',
      'The confidence to try the next idea on their own',
      'A short guide to the tools and habits that work'
    ]
  },
  {
    id: 'portfolio-clinic',
    tier: 'also',
    title: 'Portfolio and resume clinic',
    bestFor: 'Career centers and clubs with job seekers',
    length: '90 minutes',
    format: 'In person; live feedback on volunteered work',
    summary:
      'Live feedback on real portfolios and resumes, so the whole room learns from each review.',
    walkAway: [
      'Specific, usable fixes for their own materials',
      'A checklist for what hiring managers look for first'
    ]
  },
  {
    id: 'mock-interviews',
    tier: 'also',
    title: 'Design critique and mock interviews',
    bestFor: 'Students preparing for interviews',
    length: '2 hours, small groups or one-on-one slots',
    format: 'In person',
    summary:
      'Practice interviews and design critiques with direct, kind feedback, plus tips on telling the story of your work.',
    walkAway: [
      'Practice explaining their work out loud',
      'Feedback on how they come across',
      'A list of answers to rehearse before real interviews'
    ]
  },
  {
    id: 'idea-to-launch',
    tier: 'also',
    title: 'From idea to launch: build a side project with AI in a day',
    bestFor: 'Clubs, hackathon-style events, small teams',
    length: 'Half day or full day',
    format: 'In person',
    summary:
      'A guided build day: pick an idea in the morning and launch something real by the end, using AI tools and a simple design process.',
    walkAway: [
      'A launched project or prototype',
      'A repeatable way to go from idea to shipped',
      'A teammate or two to keep building with'
    ]
  },
  {
    id: 'vibe-coding-cohort',
    tier: 'also',
    title: 'Multi-week Vibe Coding cohort',
    bestFor: 'Programs that want a deeper, longer experience',
    length: 'About 4 weekly sessions (flexible)',
    format: 'In person',
    summary:
      'A small cohort that meets weekly, builds one project across the weeks, and finishes with a demo day.',
    walkAway: [
      'A finished project they can show to employers',
      'A steady habit of building with AI tools',
      'A small peer group to keep going with'
    ]
  }
];

export const CORE_OFFERS = OFFERS.filter((o) => o.tier === 'core');
export const ALSO_OFFERS = OFFERS.filter((o) => o.tier === 'also');

function costLine(offer: Offer): string {
  const price = PRICING[offer.id];
  const tracks = (['students', 'companies'] as const).map(
    (track) => `Fee for ${TRACK_LABELS[track].toLowerCase()}: ${price[track]}.`
  );
  return `${tracks.join(' ')} A signed quote or invoice can be provided in advance.`;
}

// Plain-text description a club can paste into a funding form.
// Built from the offer data above, so pricing edits flow through automatically.
export function fundingText(offer: Offer): string {
  return [
    `${offer.title} with Ian Sagabaen`,
    `${offer.length}. ${offer.format}.`,
    offer.summary,
    `Attendees leave with: ${offer.walkAway.join('; ')}.`,
    'Presenter: Ian Sagabaen, independent designer, founder and mentor. UX design lead who spent about ten years at Google, from 2016 to 2026. Mentoring designers since 2020. Website: https://iansagabaen.com',
    costLine(offer)
  ].join('\n');
}

// ─── Testimonials ───────────────────────────────────────────────────────────
// Real LinkedIn recommendations, verbatim (light trimming marked with "..."), names
// shortened to first name plus last initial like the rest of the site. Role is the
// job title and company shown in the LinkedIn export (Nov 2026). Full list and
// sources: research/2026-12-17-testimonial-candidates.md. Do not reword or invent.
// If a quote still reads "[QUOTE TO BE ADDED]" the page shows a placeholder notice.
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [
  {
    quote:
      'Ian was a great workshop speaker for Product Space, our product management club at UC Davis. He traveled all the way up to Davis to lead our Product Design workshop, teaching our students how to prompt AI effectively and still use their own judgment. He planned out exercises for the students to do, and our students left with a process they could use right away. Ian is clear, engaging and generous with his time.',
    name: 'Leland N.',
    role: 'Fellowship Director, Product Space @ UC Davis'
  },
  {
    quote:
      'I gained insights that may have taken me so much time to learn on my own, and Ian was able to cut down on that learning time and share really helpful tips and knowledge about UX and applying to roles/entering the field.',
    name: 'Kate A.',
    role: 'User Researcher, 8am'
  },
  {
    quote:
      '...his stories are detailed and he really takes you through his thoughts and process step by step in a way that is applicable! I love how he tells stories, rather than just lists steps.',
    name: 'Jasmine K.',
    role: 'Senior Product Designer, Rokt'
  }
];
