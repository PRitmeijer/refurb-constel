'use client';

import { useEffect, useState } from 'react';

/**
 * Contact line shown in the top banner.
 *
 * Address + the build-time default for visibility come from NEXT_PUBLIC_* env
 * vars (inlined into the client bundle — changing them requires a rebuild):
 *
 * - NEXT_PUBLIC_CONTACT_EMAIL → the displayed e-mail address.
 * - NEXT_PUBLIC_SHOW_CONTACT  → set to "false" to hide the contact in every
 *                               build (and drop the address from the bundle).
 *                               Defaults to shown.
 *
 * On top of the build default there is a per-session RUNTIME override, so a
 * single deployment (e.g. refurb.constel.ai) can keep the contact for real
 * visitors while you present a clean view during an internal showcase:
 *
 * - open `…/?contact=off` once → contact hidden for the rest of the browser
 *   session (persisted in sessionStorage, survives navigation, resets when the
 *   tab is closed).
 * - open `…/?contact=on` → re-enable it again.
 */
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@constel.ai';
const SHOW_CONTACT = process.env.NEXT_PUBLIC_SHOW_CONTACT !== 'false';
const SESSION_KEY = 'rd-contact-hidden';

export default function ContactButton() {
  const [visible, setVisible] = useState(SHOW_CONTACT);

  useEffect(() => {
    if (!SHOW_CONTACT) return;

    let hidden = false;
    try {
      const param = new URLSearchParams(window.location.search).get('contact');
      if (param === 'off') {
        hidden = true;
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } else if (param === 'on') {
        window.sessionStorage.removeItem(SESSION_KEY);
      } else {
        hidden = window.sessionStorage.getItem(SESSION_KEY) === '1';
      }
    } catch {
      /* URL/storage unavailable — fall back to the build default */
    }

    setVisible(!hidden);
  }, []);

  if (!visible) return null;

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
