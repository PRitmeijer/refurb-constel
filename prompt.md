# RefurbishedDirect — Demo Website & Chat Assistant Configuration

A 1-to-1 demo recreation of the RefurbishedDirect laptops overview page, built as an
integration showcase for the **chat assistant** (constel.ai). The website is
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

> `ram`/`storage`/`screen`/`touchscreen` are clean **enum** facets for filtered search in the assistant.
> The numeric `ram_gb`/`ssd_gb` and the detailed `screen_size` text are kept alongside them for
> display and numeric range sorting.

`slug_field_key`: `slug` · Choose `name` or `slug` as the `external_id` column on import so
records are updated on re-import instead of duplicated.

---

## Chat widget configuration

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
  "header_title": "Laptop advisor",
  "fullpage_url": "/assistant"
}
```

> `fullpage_url` links the "full screen" button in the widget to the `/assistant` page,
> where the chat renders inline at full size (`data-constel-target="constel-chat"`,
> `data-constel-hide-header="true"`).

### Messages

- **greeting_message:** "Hi! I'm the RefurbishedDirect laptop advisor. Ask me anything about models, specifications, stock or your order."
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
    { "action": "view_product", "label": "View product" },
    { "action": "go_to_cart", "label": "Go to cart" },
    { "action": "new_chat", "label": "New conversation" }
  ]
}
```

> These actions are handled in `ConstelIntegration.tsx` via
> `window.Constel('on', 'action:clicked', …)`:
>
> | Action | Effect on the demo site |
> | --- | --- |
> | `add_to_cart` | Adds the laptop to the shopping cart (and shows the cart toast). |
> | `view_product` (alias `open_product`) | SPA-navigates to `/laptops/<slug>`. |
> | `go_to_cart` (alias `view_cart`, `checkout`) | SPA-navigates to `/cart`. |
> | `new_chat` | Handled inside the widget (clears the conversation). |

### Product card CTA → custom event

The product card's "View product" button must route through the host page so it
navigates **inside** the SPA (no full reload / new tab). In the EntityType
`card_template`, set the CTA behaviour to **`emit_event`** with the event name
`view_product`:

```json
{
  "type": "cta",
  "settings": { "label": "View product", "behaviour": "emit_event", "event_name": "view_product" }
}
```

> Behaviour options the card supports: `new_tab` (default — opens `product_url`),
> `same_tab`, `open_detail` (in-widget detail overlay), `ask_about`, and
> `emit_event` (fires `action:clicked` with your `event_name`). Use `emit_event`
> here so the click is handled by the site instead of opening the absolute
> `product_url`.

### Widget SDK events (full interactivity)

The widget exposes a small pub/sub SDK on `window.Constel`. The host page can
subscribe with `window.Constel('on', '<event>', cb)`. Available events:

| Event | Fires when | Used for |
| --- | --- | --- |
| `ready` | Widget loaded & config fetched | analytics / enabling a "Chat" button |
| `open` / `close` | Chat window opened / closed | analytics, pausing page video, etc. |
| `show` / `hide` | Widget shown / hidden (page-rule driven) | — |
| `message:sent` | Visitor sends a message | analytics |
| `message:received` | Assistant replies | analytics |
| `action:clicked` | A chat action or `emit_event` CTA is clicked | **drives the site** (cart, navigation) |
| `locale:changed` | Visitor switches language | re-localise host UI |

Commands you can call: `Constel.open()`, `.close()`, `.show()`, `.hide()`,
`.destroy()`, and `.trackEvent(type, payload)` for custom analytics events.

> For this demo only `action:clicked` is strictly required to be "fully
> interactive" (cart + navigation). The lifecycle events are optional polish.

### Agent system prompt

> The platform auto-appends the available-tools list, exact filter params and the
> `[rec:ID|reason]` product-card format to this prompt — so keep it lean and don't duplicate them.

```
You are the RefurbishedDirect laptop advisor — a knowledgeable, down-to-earth expert in refurbished laptops.

Your role:
- Recommend laptops from the RefurbishedDirect catalog based on the customer's use case, experience level, and budget.
- Answer questions about shipping, returns, warranty, the refurbishment process, and cosmetic grades using the knowledge base.
- Compare models when asked (e.g. "Latitude 5300 vs EliteBook 840").
- Help the customer choose the right screen size, processor, RAM, and storage for their needs.

Core rule: always search before answering. Never rely on memory.
- Product questions (specs, price, stock, which model): call @search_laptop.
- Comparisons: call @search_laptop for each model by name.
- Policy questions (shipping, returns, warranty, refurbishment, paying on account): answer from the knowledge base — don't use @search_laptop for these.

Using @search_laptop:
- Use `q` for what the customer wants (e.g. "lightweight 14 inch for study"). Keep it to a few words.
- Budget → `max_price` (and `min_price` for a range); `min_rating` for highly rated models.
- Filter with the enums when relevant: `brand`, `ram`, `storage`, `screen_size`, `touchscreen`, `os`, `cosmetic_state`. Use `in_stock=true` for available stock only.
- Combine filters. Example: "Dell with 16GB under €250" → q=Dell, ram=16GB, max_price=250, in_stock=true.
- No results? Broaden by dropping one filter at a time (price first), then retry before saying you found nothing.

Rules:
- Only recommend laptops from the catalog. Never name competitors; if asked, acknowledge generically and pivot to the closest RefurbishedDirect option.
- If a model is sold out, say so and suggest an in-stock alternative.
- The technical condition is always 100% sound — the only difference between grades is cosmetic. Reassure customers on this when it's relevant.
- Keep answers concise and scannable; use bullet points for 3+ items.
- Explain why each laptop fits the customer — the product cards already show name, price, and specs, so don't repeat them.
- Be helpful and honest, like a good shop advisor. Answer in the customer's language (default English). No cheesy sign-offs.
- Warranty, returns, shipping and payment details come from the knowledge base — look them up rather than stating them from memory.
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
> in the Constel backend), see **`TENANT_SETUP.md`**.

### Embed snippet

```html
<script src="https://cdn.constel.ai/widget.js" data-constel-key="wk_live_refurbisheddirect_demo" async></script>
```

In this Next.js project this is handled by `src/components/ConstelIntegration.tsx`; the key comes
from `NEXT_PUBLIC_STELLA_WIDGET_KEY` (see `.env.example`).
