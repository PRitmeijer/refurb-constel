import type { Metadata } from 'next';
import Link from 'next/link';
import { CONSTEL_WIDGET_KEY } from '@/lib/constel';

export const metadata: Metadata = {
  title: 'Laptop selection guide — AI assistant',
  description:
    'Chat with our AI selection guide for instant advice on models, specifications, stock and orders.',
};

export default function AssistantPage() {
  const hasWidget = !!CONSTEL_WIDGET_KEY;

  return (
    <div className="flex flex-col bg-white overflow-hidden" style={{ height: 'calc(100dvh - 105px)' }}>
      {/* Custom header */}
      <div className="border-b border-gray-100 px-5 py-3.5 flex items-center gap-3 shrink-0">
        <div className="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
          </svg>
        </div>
        <div className="flex-1">
          <h1 className="text-sm font-semibold text-ink leading-tight">Lotte — Laptop selection guide</h1>
          <p className="text-xs text-gray-500">
            Welcome to RefurbishedDirect! Tell me what you&apos;ll use the laptop for and I&apos;ll help you make the best choice.
          </p>
        </div>
        <Link
          href="/laptops"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to the shop
        </Link>
      </div>

      {hasWidget ? (
        <div
          id="constel-chat"
          className="flex-1 min-h-0 w-full overflow-hidden flex items-center justify-center"
        >
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-brand border-t-transparent rounded-full mx-auto mb-3" />
            <p className="text-sm text-gray-500">Loading selection guide…</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
          <svg className="w-12 h-12 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p className="text-gray-500 text-sm max-w-md">
            The AI selection guide is not configured yet. Set{' '}
            <code className="text-brand font-medium">NEXT_PUBLIC_STELLA_WIDGET_KEY</code> to activate the
            full chat.
          </p>
          <Link href="/laptops" className="mt-4 text-brand hover:text-brand-dark font-medium text-sm">
            Back to the laptops
          </Link>
        </div>
      )}
    </div>
  );
}
