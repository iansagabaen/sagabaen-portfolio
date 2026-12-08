// One plain-language privacy line, shown in every page footer.
// It must stay true to src/analytics.ts: cookie-free counts, no personal data.
export default function PrivacyNote() {
  return (
    <p className="max-w-6xl mx-auto mt-6 text-xs text-stone-400 text-center md:text-left">
      This site counts visits without cookies or personal data.
    </p>
  );
}
