# Knowledge & import files

These are the ready-to-import data files for configuring the RefurbishedDirect tenant in
Stella/Constel. See `../TENANT_SETUP.md` for the full step-by-step.

| File | What it is | Import as |
|---|---|---|
| `laptops.csv` | Product catalogue (10 laptops, full specs + pricing) | Records of EntityType **`laptop`** |
| `faq.csv` | 7 FAQ articles for the knowledge base | Records of EntityType **`knowledge-article`** |

---

## 1. `laptops.csv` → EntityType `laptop`

Columns map 1:1 to the `laptop` field keys documented in `../prompt.md`.

1. Dashboard → **Entities** → create type `laptop` (use the field schema in `prompt.md`).
2. **Records → Import** → upload `laptops.csv`.
3. Map columns to field keys (the names already match).
4. Set **`external_id` = `slug`** so re-imports update instead of duplicate.
5. Confirm → a Celery task imports the records. Verify the count (10).

Enum values used in the file (define these fields as **enum** for faceted search):
- `brand`: Apple, Dell, HP, Lenovo, Microsoft
- `os`: Windows 11, Windows 11 Pro, macOS Ventura 13.0, macOS Sonoma 14.0, macOS Sequoia 15.0, Chrome OS
- `cosmetic_state`: Good, Very good, Excellent, Refurbished by manufacturer, New
- `ram`: 4GB, 8GB, 16GB
- `storage`: 32GB SSD, 256GB SSD
- `screen`: 11.6 inch, 13 inch, 13.3 inch, 14 inch
- `touchscreen`: Yes, No

> `ram`/`storage`/`screen`/`touchscreen` are normalized enum columns added on top of the raw
> `ram_gb`/`ssd_gb`/`screen_size` so Stella can filter cleanly. The website itself is unaffected
> (it reads `src/data/laptops.ts`, not this CSV).

## 2. `faq.csv` → EntityType `knowledge-article`

Columns: `external_id, title, content, status, is_public, folder, tags`.

1. Dashboard → **Entities** → use the system type `knowledge-article` (run
   `ensure_system_types("<slug>")` once if it is not present — see `TENANT_SETUP.md`).
2. **Records → Import** → upload `faq.csv`.
3. Map `external_id`, `title`, `content`, `status`, `is_public`, plus `folder`/`tags` if your
   instance exposes them. Set **`external_id`** as the upsert key.
4. Confirm the import. All 7 articles land in the folder **"Refurbished laptops"**, published
   and public.
5. Create a **RAG index** scoped to that folder and **reindex** so the assistant can cite them.

---

> Tip: `laptops.csv` is identical to `../data/laptops.csv` (kept here so all import files live in
> one place). If you regenerate the catalogue, update both or re-copy.
