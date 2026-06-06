/**
 * Chat assistant (Constel) widget configuration.
 *
 * Both values are read from build-time NEXT_PUBLIC_* env vars (inlined into the
 * client bundle) with a working demo default so the widget loads out of the box.
 *
 * - NEXT_PUBLIC_STELLA_WIDGET_KEY  → the WidgetApp embed key (wk_live_…)
 * - NEXT_PUBLIC_CONSTEL_WIDGET_SRC → the widget loader URL (CDN-hosted)
 */
export const CONSTEL_WIDGET_KEY =
  process.env.NEXT_PUBLIC_STELLA_WIDGET_KEY || 'wk_live_06ab0025b70244b2a270782e';

export const CONSTEL_WIDGET_SRC =
  process.env.NEXT_PUBLIC_CONSTEL_WIDGET_SRC || 'https://cdn.constel.ai/widget.js';
