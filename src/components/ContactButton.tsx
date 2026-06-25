'use client';

/**
 * Contact line shown in the top banner.
 *
 * Visibility and address are controlled by build-time NEXT_PUBLIC_* env vars
 * (inlined into the client bundle — changing them requires a rebuild):
 *
 * - NEXT_PUBLIC_SHOW_CONTACT  → set to "false" to hide the contact entirely
 *                               (e.g. when showcasing the demo). Defaults to shown.
 * - NEXT_PUBLIC_CONTACT_EMAIL → override the displayed e-mail address.
 */
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@constel.ai';
const SHOW_CONTACT = process.env.NEXT_PUBLIC_SHOW_CONTACT !== 'false';

export default function ContactButton() {
  if (!SHOW_CONTACT) return null;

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
