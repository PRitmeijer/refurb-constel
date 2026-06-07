'use client';

import { useEffect, useState } from 'react';

/**
 * Demo-website disclaimer. Shown at most once per session, and re-shown only
 * after the suppression window (2 hours) has elapsed — so reloads and SPA
 * navigations within that window don't nag the visitor.
 */
const STORAGE_KEY = 'rd-demo-notice-seen-at';
const SUPPRESS_MS = 2 * 60 * 60 * 1000; // 2 hours

export default function PrototypeNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seenAt = 0;
    try {
      seenAt = Number(window.localStorage.getItem(STORAGE_KEY)) || 0;
    } catch {
      seenAt = 0;
    }

    if (Date.now() - seenAt > SUPPRESS_MS) {
      setOpen(true);
      try {
        window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {
        /* storage unavailable — show once for this load */
      }
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prototype-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-down"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-brand px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 id="prototype-title" className="font-heading text-lg font-bold text-white">
            This is a demo website
          </h2>
        </div>

        <div className="px-6 py-5 space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>
            You are viewing a <strong className="text-ink">demo</strong> of the RefurbishedDirect
            website, built to showcase the chat assistant.
          </p>
          <ul className="space-y-1.5 list-disc pl-5 marker:text-brand">
            <li>Products, prices and stock are illustrative — not a real catalogue.</li>
            <li>No real orders, payments or shipments are processed.</li>
            <li>Please do not enter any real personal or payment details.</li>
          </ul>
        </div>

        <div className="px-6 pb-6">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg py-2.5 transition-colors"
          >
            I understand — continue
          </button>
        </div>
      </div>
    </div>
  );
}
