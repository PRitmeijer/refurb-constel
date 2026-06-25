# Creating a new Constel tenant — RefurbishedDirect demo

This guide walks you, step by step, through standing up a **new tenant** (customer/organisation)
on the Constel platform and wiring it to this demo website. It assumes **no prior
knowledge** of the platform.

> **Where things live**
> - Platform (backend + dashboard + widget): `~/projects/stella` (Python package `constel`)
> - This demo website (Next.js): `~/projects/constel-rd`
>
> The platform is **Django 5 + django-ninja**, multi-tenant via **django-tenants**
> (**one PostgreSQL schema per tenant**), with **Celery + Redis** for background jobs and
> **pgvector** for embeddings. The dashboard is React/Vite; the widget is a Svelte JS bundle.
>
> There is **no self-service signup** — a platform admin creates the tenant and its owner user,
> then the tenant owner configures everything from the dashboard.

---

## What "done" looks like

A working demo is the chain: **Tenant → Provider → Entities (data) → (Knowledge + RAG) → Agent →
WidgetConfig → WidgetApp (embed key) → this website's `.env`**. If any link is missing the chat
falls back to a canned message or fails to load.

---

## Phase 0 — Start the platform

```bash
cd ~/projects/stella
cp .env.example .env
# Fill in at minimum:
#   POSTGRES_PASSWORD       (any strong value)
#   DJANGO_SECRET_KEY       (any long random string)
#   PROVIDER_ENCRYPTION_KEY (used to encrypt stored LLM API keys)

./tools/generate-stack.sh
docker compose -f docker-compose.dev.stack.yml up -d
```

Services that come up (django-tenants needs all of these for a full demo):

| Service | Port | Needed for |
|---|---|---|
| `postgres` (pgvector) | 5434 | everything |
| `redis` | 6379 | cache + Celery broker |
| `django` | 8000 | API + serving the widget |
| `celery-worker` | — | **CSV import + RAG reindex** |
| `celery-beat` | — | periodic RAG sync |
| `dashboard-frontend` | 3000 | the admin UI |

Migrations run automatically when the `django` container starts.

Bootstrap an admin user (and an example tenant) once:

```bash
docker compose -f docker-compose.dev.stack.yml exec django \
  python /app/backend/seed_data.py
```

This creates superuser **`admin` / `admin`**. Dashboard: <http://localhost:3000>, API:
<http://localhost:8000>.

> Confirm `celery-worker` and `celery-beat` are actually running
> (`docker compose -f docker-compose.dev.stack.yml ps`) — imports and RAG silently do nothing
> without the worker.

---

## Phase 1 — Create the tenant (platform admin)

Pick **one** of the following. The CLI is the most reliable for ops.

> **Is a domain required? No — not for a widget demo.**
> - **Dashboard / Admin API**: `domain` is **optional** (`domain: str | None = None`). Leave it
>   blank; the tenant, schema, default `WidgetConfig` and embedding provider are still created.
> - **CLI `create_tenant`**: `--domain` is a **required** argument there (it always writes a
>   `Domain` row), so pass any placeholder if you use the CLI.
> - On a hosted instance like **app.constel.ai**, tenants are resolved by your **login** (owner
>   user → tenant) for the dashboard and by the **widget key** (`wk_live_…`) for the embedded chat
>   — never by a per-tenant domain. A `Domain` is only needed if you want this tenant to have its
>   own dedicated hostname (e.g. `refurbisheddirect.app.constel.ai`) via Host-header routing.
> - On **app.constel.ai you don't run the CLI yourself** — create the tenant from the hosted
>   dashboard exactly like your existing one and leave the domain field empty.

### Option A — CLI management command (recommended)

```bash
cd ~/projects/stella/backend
uv run python manage.py create_tenant \
  --name "RefurbishedDirect" \
  --slug refurbisheddirect \
  --domain refurbisheddirect.localhost \
  --owner-email customer@example.com    # optional; must be an EXISTING Django user
```

This creates the `Tenant` row, **creates the Postgres schema** (`schema_name = slug`), creates the
`Domain`, and prints the tenant `client_key` (`tk_live_…`).

### Option B — Platform Admin API (superuser JWT)

```
POST http://localhost:8000/admin/api/tenants
{
  "name": "RefurbishedDirect",
  "slug": "refurbisheddirect",
  "owner_username": "admin"
  // "domain" is optional — omit it for a hosted/widget-only demo
}
```

The API also seeds a default `WidgetConfig` and the system "Constel Embeddings" provider.

### Option C — Django admin UI

<http://localhost:8000/admin/> → create a `Tenant` and a `Domain` manually.

### Important gaps to close manually (whichever option you used)

1. **Owner user** (needed to log into the dashboard as this tenant):
   create a Django `User` (`createsuperuser` or the admin UI) and set it as the tenant's `owner`.
   Login resolves the tenant via `Tenant.objects.filter(owner=user).first()` — **one tenant per
   owner user**.
2. **System entity types** (`knowledge-article`, `product`) are **not** auto-seeded. If you want
   the `knowledge-article` template for the FAQ:
   ```bash
   cd ~/projects/stella/backend
   uv run python manage.py shell
   >>> from apps.entities.system_types import ensure_system_types
   >>> ensure_system_types("refurbisheddirect")   # use your tenant slug
   ```
3. A **`WidgetApp`** (the embed key) is **not** created automatically — you do it in Phase 6.

Log in to the dashboard as the tenant owner at <http://localhost:3000>. (Superusers can also
impersonate: `POST /admin/api/tenants/{id}/impersonate` returns a tenant JWT.)

---

## Phase 2 — Add an LLM provider

The agent needs a model to talk to.

1. Dashboard → **Providers** → **Add provider** (e.g. OpenAI or Anthropic).
2. Paste the API key (stored encrypted with `PROVIDER_ENCRYPTION_KEY`) and **test the connection**.
3. Note the provider id — you'll reference it on the agent.

> The "Constel Embeddings" local provider (seeded by the admin API) can be used for RAG embeddings
> without an external key. Chat generation still needs a real LLM provider.

---

## Phase 3 — Import the product catalogue (`laptop`)

Data files are in `~/projects/constel-rd/knowledge/`.

1. Dashboard → **Entities** → **Create type** `laptop`. Add the fields from
   `~/projects/constel-rd/prompt.md` (EntityType `laptop` table). Mark `name`, `model`,
   `processor`, `short_description`, `description` as **semantically searchable**.
2. Open `laptop` → **Records → Import** → upload **`knowledge/laptops.csv`**.
3. Map columns → field keys (names already match). Set **`external_id` = `slug`** (so re-imports
   update instead of duplicate).
4. Confirm. A Celery `import_records_task` runs. Verify **10 records**, all `is_active = true`.

---

## Phase 4 — Knowledge base + RAG (optional but recommended)

1. Ensure the `knowledge-article` type exists (Phase 1, step 2).
2. **Records → Import** → upload **`knowledge/faq.csv`** (columns `external_id, title, content,
   status, is_public, folder, tags`). Set `external_id` as the upsert key. → 7 articles in folder
   **"Refurbished laptops"**, `published` + public.
3. Dashboard → **RAG** → **Create index**:
   - embedding provider = "Constel Embeddings" (or your own), choose the model,
   - **scope** = the "Refurbished laptops" folder.
4. **Reindex** and poll until status is `idle` and `chunk_count > 0`.

---

## Phase 5 — Create the Agent

Dashboard → **Agents** → **Create**:

- **System prompt:** paste the "Agent system prompt" block from `prompt.md`.
- **LLM:** `llm_config.provider_id` = your Phase 2 provider, pick a model (e.g. `gpt-4o`).
- **Entities:** add the `laptop` EntityType id to `entity_type_ids` (enables product search/recommendations).
- **RAG:** `rag_config.enabled = true`, `index_id` = your Phase 4 index (if using knowledge).

Save and note the agent id.

---

## Phase 6 — Create the Widget (embed key) and link the agent

1. Dashboard → **Widgets** → **Create widget** → this creates a `WidgetApp` and returns the embed
   key **`wk_live_…`**. (This is the value the website needs.)
2. Configure the **WidgetConfig** from `prompt.md` → "Chat widget configuration":
   branding (**primary color `#15AF97`**), greeting/fallback messages, home screen cards, greeting
   rules, proactive messages, page rules, and **`fullpage_url = /assistant`**.
3. **Link the agent** to the widget (`PUT /api/widgets/{id}` with `{ "agent_id": "<id>" }`, or via
   the dashboard). Without an agent linked, chat returns only the fallback message.

> **Gotcha:** the widget chat API parameter is named `client_key` in JSON but it expects the
> **widget key (`wk_live_…`)**, not the tenant key (`tk_live_…`).

Copy the embed snippet shown in the dashboard:

```html
<script src="https://cdn.constel.ai/widget.js" data-constel-key="wk_live_…" async></script>
```

---

## Phase 7 — Point this website at the widget

In this repo (`~/projects/constel-rd`):

```bash
cp .env.example .env
# set:
NEXT_PUBLIC_STELLA_WIDGET_KEY=wk_live_…   # the key from Phase 6
```

Optional banner contact (shown as `Contact: hello@constel.ai` in the top banner):

```bash
NEXT_PUBLIC_SHOW_CONTACT=true             # default; keep "true" so the live site has an outreach address
NEXT_PUBLIC_CONTACT_EMAIL=hello@constel.ai # override the displayed address
```

- `NEXT_PUBLIC_SHOW_CONTACT=false` hides the contact in **every** build and drops the
  address from the shipped bundle (build-time, so rebuild after changing it).
- To keep the contact for real visitors on a single deployment (e.g. `refurb.constel.ai`)
  but present a **clean view during an internal showcase**, leave it `true` and open the
  site once with `?contact=off`. The preference is saved in `localStorage` and the param
  is **immediately stripped from the address bar**, so the URL stays clean for the rest of
  the showcase (no telltale `?contact=off`). It persists across reloads and navigation, so
  clicking around the site can't reveal the contact. Open `?contact=on` once to re-enable
  it. Real visitors never set this, so they always see the contact.

- Local dev: `npm run dev` → <http://localhost:3000/laptops>.
- Docker: rebuild the image (the key is inlined at **build** time — a restart is not enough):
  ```bash
  docker compose build
  docker compose up -d        # served on http://localhost:3002
  ```

The widget loads via `src/components/ConstelIntegration.tsx`; `/assistant` renders the full-page
chat (`data-constel-target="constel-chat"`, header hidden).

---

## Phase 8 — Finalize checklist

- [ ] Tenant created; owner user can log into the dashboard.
- [ ] `WidgetApp` exists **and** has `agent_id` set (chat returns real replies, not the fallback).
- [ ] LLM provider added and connection tested; model selected on the agent.
- [ ] `laptop` records imported (10) and active.
- [ ] (If using KB) `knowledge-article` records imported; RAG index reindexed (`chunk_count > 0`).
- [ ] WidgetConfig branding/messages/page-rules set; `fullpage_url = /assistant`.
- [ ] `NEXT_PUBLIC_STELLA_WIDGET_KEY` set in the website's `.env` (rebuilt if using Docker).
- [ ] Page-specific behaviour tested on `/laptops`, `/laptops/:slug`, `/cart`, `/assistant`.

### For production

- [ ] Set the tenant's real `Domain`; add it to Django `ALLOWED_HOSTS`.
- [ ] Secure, persistent `DJANGO_SECRET_KEY` and `PROVIDER_ENCRYPTION_KEY`.
- [ ] Celery worker **and** beat running.
- [ ] `WIDGET_JS_CDN_URL` / `VITE_WIDGET_CDN_URL` set so embed snippets point at your deployed widget.
- [ ] Optional: attach guardrail / PII policies to the agent.

---

## Common pitfalls (from the platform code)

1. **No `WidgetApp`** after CLI/admin tenant creation → `resolve_widget(key)` 404s and the chat
   never loads. Always do Phase 6.
2. **`ensure_system_types()` is not wired into tenant creation** → the `knowledge-article` /
   `product` templates won't appear until you run it manually (Phase 1, step 2).
3. **Celery not running** → CSV imports and RAG reindex "succeed" in the UI but nothing happens.
4. **No owner user / wrong owner** → can't log in as the tenant (login is owner-based, one tenant
   per user).
5. **Using `tk_live_…` where `wk_live_…` is expected** → widget auth fails.
6. **`NEXT_PUBLIC_*` is build-time** → changing the key requires a Docker **rebuild**, not a restart.
