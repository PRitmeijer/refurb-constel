# RefurbishedDirect — Demo Website

A 1-on-1 demo recreation of the RefurbishedDirect laptops catalog page, built as a realistic
integration showcase for the [chat assistant widget](https://constel.ai). The page is
visually and structurally identical to the original; the only addition is the chat integration
(floating widget + a full-size chat window at `/assistant`).

## Tech Stack

- **Next.js 16** (App Router) — TypeScript
- **Tailwind CSS v4** — custom theme with RefurbishedDirect brand colors
- **Google Fonts** — Inter (body) + Outfit (headings)
- **React Context + localStorage** — cart state
- **Static TypeScript data files** — no database required
- **Inline SVG product illustrations** — self-contained, no external image hosting

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/laptops`).

### Environment

Copy `.env.example` to `.env` and set `NEXT_PUBLIC_STELLA_WIDGET_KEY` to your widget key
(from the Constel dashboard). The chat widget only loads when this is set.

## Pages

| Route | Description |
|---|---|
| `/` | Redirect to `/laptops` |
| `/laptops` | Laptops catalog — faceted filter sidebar, sortable product grid, reviews, SEO content, FAQ, USP bar |
| `/laptops/[slug]` | Product detail page (PDP) with full specs |
| `/assistant` | **Full-size chat window** — renders the chat assistant inline at full page height |
| `/cart` | Shopping cart |

## Full-size chat window

The floating widget includes a "full screen" action that links to `/assistant`. On that page the
widget is mounted inline via `data-constel-target="constel-chat"` and `data-constel-hide-header`,
so the chat fills the page. See `src/components/ConstelIntegration.tsx` and `src/app/assistant/page.tsx`.

## Constel import

- `prompt.md` documents the `laptop` EntityType schema and the full chat widget configuration
  (branding, greeting rules, proactive messages, page rules, agent system prompt) in English.
- `data/laptops.csv` (and `knowledge/laptops.csv`) is the extraction CSV, ready to import as `laptop`
  records (Entities → laptop → Records → Import → upload CSV → map columns → confirm). The header row
  maps 1:1 to the field keys in `prompt.md`. Use `slug` as the `external_id` so re-imports update
  rather than duplicate.

## Data

All laptop data lives in `src/data/laptops.ts` (10 products) and `src/data/faq.ts` (7 FAQ entries).

## Brand

- Primary: `#15AF97` (teal-green)
- Accent: `#E8662A` (orange)
- Neutral: `#1B2A32`
