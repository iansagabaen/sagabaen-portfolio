import { Mail } from 'lucide-react';

// One place for the public contact address. It forwards to Ian's inbox,
// so the personal mailbox address never appears on the site.
export const CONTACT_EMAIL = 'hi@iansagabaen.com';
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

// The address as visible, copyable text that is also a mailto link.
// Footer use: stone-300 on stone-950 (about 12:1), amber on hover, 44px tall hit area.
export default function EmailAddress({
  href = CONTACT_MAILTO,
  className = ''
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 min-h-[44px] px-2 rounded-full text-sm font-medium text-stone-300 hover:text-amber-400 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${className}`}
    >
      <Mail size={16} strokeWidth={1.75} aria-hidden="true" className="flex-shrink-0" />
      <span>{CONTACT_EMAIL}</span>
    </a>
  );
}
