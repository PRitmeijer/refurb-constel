'use client';

const CONTACT_EMAIL = 'hello@constel.ai';

export default function ContactButton() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="inline-flex items-center gap-1.5 font-semibold text-slate-900 underline decoration-slate-900/40 underline-offset-2 transition-colors hover:text-slate-700"
    >
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
      Contact: {CONTACT_EMAIL}
    </a>
  );
}
