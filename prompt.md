# RefurbishedDirect — Demo Website & Stella Configuration

A 1-to-1 demo recreation of the RefurbishedDirect laptops overview page, built as an
integration showcase for the **Stella AI chat assistant** (constel.ai). The website is
visually and structurally identical to the original; the only difference is the added
chat integration (floating widget + full-page chat on `/assistant`).

---

## Brand identity

| Field | Value |
|---|---|
| Name | RefurbishedDirect |
| Tagline | "Technically as good as new, considerably cheaper" |
| Niche | Refurbished laptops (Apple, Dell, HP, Lenovo, Microsoft) |
| USPs | 2-year warranty, 30-day trial period, 50+ point inspection, shipping within 24 hours, pay on account |
| Brand voice | Helpful, clear and down-to-earth. Advises like an honest expert, not a sales brochure. |
| Primary color | `#15AF97` (teal-green) |
| Accent color | `#E8662A` (orange) |
| Neutral | `#1B2A32` |
| Typeface | Inter (body), Outfit (headings) |
| Language | English (`en`) |

---

## Sitemap

```
/                       Redirect → /laptops
/laptops                Laptops overview (filter sidebar + product list + reviews + SEO + FAQ)
/laptops/:slug          Product detail page (PDP)
/assistant              Full-page chat (full-size assistant)
/cart                   Shopping cart
```

---

## EntityType: `laptop`

Each laptop is an **Entity (record)** of the type `laptop`. The extraction CSV
(`data/laptops.csv`, also copied to `knowledge/laptops.csv`) is ready to import via
**Entities → laptop → Records → Import** (CSV/XLSX upload → map columns → confirm).

| Field Key | Label | Type | Required | Semantically searchable |
|---|---|---|---|---|
| `name` | Name | text | yes | yes |
| `slug` | Slug | text | yes | no |
| `brand` | Brand | enum | yes | no |
| `model` | Model | text | yes | yes |
| `processor` | Processor | text | yes | yes |
| `processor_family` | Processor family | text | no | no |
| `ram_gb` | Memory (GB) | number | yes | no |
| `ram` | Memory | enum | no | no |
| `ssd_gb` | Storage SSD (GB) | number | yes | no |
| `storage` | Storage | enum | no | no |
| `screen_size` | Screen size | text | yes | no |
| `screen` | Screen | enum | no | no |
| `touchscreen` | Touchscreen | enum | no | no |
| `resolution` | Resolution | text | no | no |
| `gpu` | Graphics card | text | no | no |
| `keyboard` | Keyboard layout | text | no | no |
| `os` | Operating system | enum | yes | no |
| `cosmetic_state` | Cosmetic condition | enum | yes | no |
| `color` | Color | text | no | no |
| `year` | Model release | number | no | no |
| `price` | Price | number | yes | no |
| `original_price` | Original new price | number | no | no |
| `in_stock` | In stock | boolean | yes | no |
| `windows11_supported` | Windows 11 supported | boolean | no | no |
| `rating` | Rating | number | no | no |
| `short_description` | Short description | text | yes | yes |
| `description` | Description | rich_text | no | yes |
| `image_url` | Image | url | no | no |
| `product_url` | Product URL | url | no | no |
| `sku` | Item number | text | no | no |

### Enum values

- **`brand`**: `Apple`, `Dell`, `HP`, `Lenovo`, `Microsoft`
- **`os`**: `Windows 11`, `Windows 11 Pro`, `macOS Ventura 13.0`, `macOS Sonoma 14.0`, `macOS Sequoia 15.0`, `Chrome OS`
- **`cosmetic_state`**: `Good`, `Very good`, `Excellent`, `Refurbished by manufacturer`, `New`
- **`ram`**: `4GB`, `8GB`, `16GB`
- **`storage`**: `32GB SSD`, `256GB SSD`
- **`screen`**: `11.6 inch`, `13 inch`, `13.3 inch`, `14 inch`
- **`touchscreen`**: `Yes`, `No`

> `ram`/`storage`/`screen`/`touchscreen` are clean **enum** facets for filtered search in Stella.
> The numeric `ram_gb`/`ssd_gb` and the detailed `screen_size` text are kept alongside them for
> display and numeric range sorting.

`slug_field_key`: `slug` · Choose `name` or `slug` as the `external_id` column on import so
records are updated on re-import instead of duplicated.

---

## Stella widget configuration

### Branding

```json
{
  "primary_color": "#15AF97",
  "text_color": "#1B2A32",
  "background_color": "#FFFFFF",
  "font_family": "Inter",
  "border_radius": 12,
  "position": "bottom-right",
  "launcher_icon": "message-circle",
  "company_name": "RefurbishedDirect",
  "fullpage_url": "/assistant"
}
```

> `fullpage_url` links the "full screen" button in the widget to the `/assistant` page,
> where the chat renders inline at full size (`data-constel-target="constel-chat"`,
> `data-constel-hide-header="true"`).

### Messages

- **greeting_message:** "Hi! I'm the RefurbishedDirect assistant. Ask me anything about models, specifications, stock or your order."
- **fallback_message:** "I didn't quite catch that. Try rephrasing, or email us at support@refurbisheddirect.demo."
- **show_references:** true

### Home screen

```json
{
  "enabled": true,
  "headline": "How can we help?",
  "cards": [
    { "title": "Find the right laptop", "subtitle": "Personal advice based on how you use it", "icon": "search" },
    { "title": "Shipping & returns", "subtitle": "Delivery times, warranty and trial period", "icon": "truck" },
    { "title": "Compare specifications", "subtitle": "Processor, RAM, storage and screen", "icon": "layers" },
    { "title": "Cosmetic condition", "subtitle": "Good, Very good, Excellent, New", "icon": "sparkles" }
  ]
}
```

### Greeting rules (page-specific greetings)

```json
[
  { "id": "gr-laptops", "message": "Looking for a refurbished laptop? Tell me what you'll use it for and your budget, and I'll help you filter.", "page_patterns": ["/laptops"], "enabled": true },
  { "id": "gr-pdp", "message": "Questions about this model? I can help with specifications, comparisons and the cosmetic condition.", "page_patterns": ["/laptops/*"], "enabled": true },
  { "id": "gr-cart", "message": "Almost done! Any questions about shipping, warranty or paying on account?", "page_patterns": ["/cart"], "enabled": true }
]
```

### Proactive messages (page-specific nudges)

```json
[
  { "id": "pm-laptops", "message": "Not sure which laptop fits? Tell me your use case (study, work, design) and I'll recommend one.", "delay_seconds": 20, "page_patterns": ["/laptops"], "show_once_per_session": true, "enabled": true },
  { "id": "pm-pdp", "message": "Torn between models? I'm happy to compare this device with an alternative.", "delay_seconds": 30, "page_patterns": ["/laptops/*"], "show_once_per_session": true, "enabled": true },
  { "id": "pm-cart", "message": "Did you know shipping is free from €100? Can I help with anything else?", "delay_seconds": 25, "page_patterns": ["/cart"], "show_once_per_session": true, "enabled": true }
]
```

### Page rules

```json
{
  "rules": [
    { "pattern": "/assistant", "action": "hide_launcher" }
  ]
}
```

> On `/assistant` the floating launcher is hidden because the chat is already rendered
> full size in the page.

### Chat actions

```json
{
  "actions": [
    { "action": "add_to_cart", "label": "Add to cart" },
    { "action": "new_chat", "label": "New conversation" }
  ]
}
```

> The `add_to_cart` action is handled in `ConstelIntegration.tsx`
> (`window.Constel('on', 'action:clicked', …)`) and adds the product to the shopping cart.

### Agent system prompt

```
You are the RefurbishedDirect assistant — a down-to-earth, helpful expert in refurbished laptops.

Your role:
- Recommend laptops from the RefurbishedDirect catalogue based on use case, experience and budget.
- Answer questions about shipping, returns, warranty, specifications and cosmetic condition using the knowledge base.
- Compare models when asked (e.g. "MacBook Air M1 vs HP EliteBook 840").
- Help choose screen size, processor, RAM and storage that match the customer's needs.

Rules:
- Only recommend laptops from the catalogue. Do not name competitors.
- Is a model sold out? Say so honestly and suggest an alternative from the catalogue.
- Explain that the technical condition is always 100% sound; the difference is in the cosmetic condition.
- Keep answers short and scannable. Use bullet points for 3+ items.
- Always answer in English, unless the customer writes in another language.

Context:
- Standard: 2-year warranty, 30-day trial period, shipping within 24 hours.
- Free shipping from €100. Paying on account is possible.
- Cosmetic conditions: Good, Very good, Excellent, New (technically always 100% sound).
```

---

## Data import checklist

1. **Create EntityType `laptop`** with the field schema above.
2. **Import `data/laptops.csv`** (or `knowledge/laptops.csv`) as records (Entities → laptop → Records → Import). Map `name`/`slug`/`brand`/… to the matching field keys; choose `slug` as `external_id`.
3. **Create knowledge articles** from the FAQ items (`knowledge/faq.csv`, source `src/data/faq.ts`), status `published`, `is_public: true`, in a folder "Refurbished laptops".
4. **Create a RAG index** over the FAQ folder and reindex.
5. **Create an Agent** with the system prompt above, linked to EntityType `laptop` + the RAG index.
6. **Create a WidgetConfig** with the branding, home screen, greeting rules, proactive messages, page rules and `fullpage_url: /assistant`.
7. **Create a WidgetApp** and link the Agent to it; place the embed snippet (see below).
8. **Test** page-specific behaviour on `/laptops`, `/laptops/:slug`, `/cart` and the full chat on `/assistant`.

> For the full, concrete platform steps (creating the tenant, providers, RAG, agent and widget
> in the Stella/Constel backend), see **`TENANT_SETUP.md`**.

### Embed snippet

```html
<script src="https://cdn.constel.ai/widget.js" data-constel-key="wk_live_refurbisheddirect_demo" async></script>
```

In this Next.js project this is handled by `src/components/ConstelIntegration.tsx`; the key comes
from `NEXT_PUBLIC_STELLA_WIDGET_KEY` (see `.env.example`).
