/**
 * Optional contact line for the top banner (`Contact: hello@constel.ai`).
 *
 * This is OPT-IN and controlled entirely at BUILD time via NEXT_PUBLIC_* env
 * vars (inlined into the bundle — changing them requires a rebuild). Because it
 * is decided per deployment, it behaves the same for every visitor on any
 * browser/device — there is no per-browser or URL trick involved.
 *
 * - NEXT_PUBLIC_SHOW_CONTACT  → set to "true" to show the contact. Defaults to
 *                               HIDDEN, so the demo build (e.g. refurb.constel.ai)
 *                               shows nothing and the address is not even shipped
 *                               in the bundle.
 * - NEXT_PUBLIC_CONTACT_EMAIL → the address a real deployment wants to show
 *                               (defaults to hello@constel.ai when enabled).
 *
 * So: the demo everyone (including your directors) visits has no contact, while
 * a real production deployment opts in with its own outreach address.
 */
const SHOW_CONTACT = process.env.NEXT_PUBLIC_SHOW_CONTACT === 'true';
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@constel.ai';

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
