import { Instagram, Linkedin } from 'lucide-react';

// One place for Ian's social profile links, shared by every page.
export const LINKEDIN_URL = 'https://www.linkedin.com/in/iansagabaen/';
export const INSTAGRAM_URL = 'https://www.instagram.com/iansagabaen/';

const links = [
  { label: 'Ian on LinkedIn', href: LINKEDIN_URL, Icon: Linkedin },
  { label: 'Ian on Instagram', href: INSTAGRAM_URL, Icon: Instagram }
];

// Small icon links for the top nav and the footer.
// Hit area: 40px on phones, 44px from the sm breakpoint up (WCAG 2.2 minimum is 24px).
// Colours on the dark theme: stone-200 in the nav (about 4.5:1 even over the grey
// homepage hero), stone-400 in the footer (about 7.9:1 on stone-950), amber on hover.
export default function SocialLinks({
  placement,
  className = ''
}: {
  placement: 'header' | 'footer';
  className?: string;
}) {
  const color = placement === 'header' ? 'text-stone-200' : 'text-stone-400';
  return (
    <ul className={`flex items-center ${className}`} aria-label="Social profiles">
      {links.map(({ label, href, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label.replace('Ian on ', '')}
            className={`flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full ${color} hover:text-amber-400 hover:bg-stone-800/60 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400`}
          >
            <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
