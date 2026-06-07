'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/components/CartProvider';
import { getLaptopBySlug, laptops } from '@/data/laptops';
import { CONSTEL_WIDGET_KEY, CONSTEL_WIDGET_SRC } from '@/lib/constel';

declare global {
  interface Window {
    Constel?: ((...args: unknown[]) => void) & { q?: unknown[][] };
    __constelWidget?: { destroy: () => void };
  }
}

interface ConstelActionPayload {
  action: string;
  data: {
    id?: string;
    slug?: string;
    title?: string;
    name?: string;
    quantity?: number;
    product_url?: string;
    url?: string;
  };
}

/** Resolve a chat payload to a same-origin path for SPA navigation. */
function resolveProductPath(data: ConstelActionPayload['data']): string | null {
  const slug = data.slug ?? data.id;
  if (slug && getLaptopBySlug(slug)) return `/laptops/${slug}`;

  const raw = data.product_url ?? data.url;
  if (raw) {
    try {
      return new URL(raw, window.location.origin).pathname;
    } catch {
      if (raw.startsWith('/')) return raw;
    }
  }
  return null;
}

export default function ConstelIntegration() {
  const { addItem, notifyCartAdd } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  const addItemRef = useRef(addItem);
  const notifyCartAddRef = useRef(notifyCartAdd);
  const routerRef = useRef(router);
  useEffect(() => {
    addItemRef.current = addItem;
    notifyCartAddRef.current = notifyCartAdd;
    routerRef.current = router;
  });

  // The dedicated full-page chat lives at /assistant and renders the widget
  // inline (full size) instead of as a floating launcher.
  const isAssistPage = pathname === '/assistant';

  useEffect(() => {
    const key = CONSTEL_WIDGET_KEY;
    if (!key) return;

    try {
      window.__constelWidget?.destroy();
    } catch (e) {
      console.error('[Constel] Error destroying previous widget:', e);
    }
    if (scriptRef.current) {
      scriptRef.current.remove();
      scriptRef.current = null;
    }

    const stub: ((...args: unknown[]) => void) & { q?: unknown[][] } = function (
      ...args: unknown[]
    ) {
      (stub.q = stub.q || []).push(args);
    };
    window.Constel = stub;

    window.Constel('on', 'action:clicked', (payload: unknown) => {
      try {
        const { action, data } = payload as ConstelActionPayload;

        if (action === 'add_to_cart') {
          const slug = data.slug ?? data.id;
          let product = slug ? getLaptopBySlug(slug) : undefined;

          if (!product && data.name) {
            product = laptops.find((p) => p.name === data.name);
          }
          if (!product && data.title) {
            product = laptops.find((p) => p.name === data.title);
          }

          if (!product) {
            console.warn('[Constel] add_to_cart: unknown product', data);
            return;
          }

          const quantity = data.quantity ?? 1;
          addItemRef.current(product, quantity);
          notifyCartAddRef.current(product, quantity);
        } else if (action === 'view_product' || action === 'open_product') {
          const path = resolveProductPath(data);
          if (path) routerRef.current.push(path);
          else console.warn('[Constel] view_product: could not resolve path', data);
        } else if (action === 'go_to_cart' || action === 'view_cart' || action === 'checkout') {
          routerRef.current.push('/cart');
        }
      } catch (e) {
        console.error('[Constel] Error handling action:clicked event:', e);
      }
    });

    const script = document.createElement('script');
    script.src = CONSTEL_WIDGET_SRC;
    script.dataset.constelKey = key;
    if (isAssistPage) {
      // Render the chat full-size into the page container and hide the
      // widget's own header (the page supplies its own).
      script.dataset.constelTarget = 'constel-chat';
      script.dataset.constelHideHeader = 'true';
    }
    script.async = true;
    document.body.appendChild(script);
    scriptRef.current = script;

    return () => {
      try {
        window.__constelWidget?.destroy();
      } catch {}
      if (scriptRef.current) {
        scriptRef.current.remove();
        scriptRef.current = null;
      }
    };
  }, [isAssistPage]);

  return null;
}
