'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { laptops as allLaptops, Laptop } from '@/data/laptops';
import ProductRow from './ProductRow';

type SortKey = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'popular';

/** A multi-select facet driven by an accessor returning the option label for a laptop. */
interface Facet {
  id: string;
  title: string;
  accessor: (l: Laptop) => string;
  /** Fixed display order; otherwise options sort by the comparator. */
  order?: string[];
  numeric?: boolean;
  info?: boolean;
}

function ssdLabel(gb: number) {
  return gb >= 1024 ? `SSD ${gb / 1024}TB` : `SSD ${gb}GB`;
}

const FACETS: Facet[] = [
  { id: 'manufacturer', title: 'Manufacturer', accessor: (l) => l.brand },
  { id: 'merk', title: 'Brand', accessor: (l) => l.brand },
  { id: 'keyboard', title: 'Keyboard layout', accessor: (l) => l.keyboard, info: true },
  { id: 'model', title: 'Model', accessor: (l) => l.model },
  { id: 'screen', title: 'Screen Size', accessor: (l) => l.screen_size },
  {
    id: 'cosmetic',
    title: 'Cosmetic condition',
    accessor: (l) => l.cosmetic_state,
    order: ['Good', 'Very good', 'Excellent', 'Refurbished by manufacturer', 'New'],
  },
  { id: 'storage', title: 'Storage', accessor: (l) => ssdLabel(l.ssd_gb), numeric: true },
  { id: 'ram', title: 'RAM', accessor: (l) => `${l.ram_gb}GB`, numeric: true },
  { id: 'processor', title: 'Processor', accessor: (l) => l.processor_family },
  { id: 'resolution', title: 'Resolution', accessor: (l) => l.resolution },
  { id: 'gpu', title: 'Graphics Card', accessor: (l) => l.gpu },
  { id: 'color', title: 'Color', accessor: (l) => l.color },
  { id: 'year', title: 'Model release', accessor: (l) => String(l.year), numeric: true },
];

const OS_FACET: Facet = { id: 'os', title: 'Operating system', accessor: (l) => l.os };

function FilterSection({
  title,
  defaultOpen = false,
  info = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  info?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-lg border border-gray-200 bg-white mb-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left px-3 py-2.5"
      >
        <span className="text-sm text-ink flex items-center gap-1.5">
          {title}
          {info && (
            <svg className="w-3.5 h-3.5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          )}
        </span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-1 max-h-60 overflow-auto no-scrollbar">{children}</div>
      )}
    </div>
  );
}

function CheckRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer text-sm text-gray-700 hover:text-ink py-0.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded border-gray-300 accent-[#15af97]"
      />
      <span className="flex-1 leading-tight">{label}</span>
      {count !== undefined && <span className="text-xs text-gray-400">{count}</span>}
    </label>
  );
}

export default function LaptopBrowser() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<Record<string, Set<string>>>({});
  const [priceMin, setPriceMin] = useState<number | ''>('');
  const [priceMax, setPriceMax] = useState<number | ''>('');
  const [ratingMin, setRatingMin] = useState<number | null>(null);
  const [win11, setWin11] = useState<'Yes' | 'No' | null>(null);
  const [sort, setSort] = useState<SortKey>('price-asc');

  // Allow ?merk=Apple style deep links from the nav / footer.
  useEffect(() => {
    const merk = searchParams.get('merk');
    if (merk) {
      setSelected((prev) => ({ ...prev, merk: new Set([merk]), fabrikant: new Set([merk]) }));
    }
  }, [searchParams]);

  function toggle(facetId: string, value: string) {
    setSelected((prev) => {
      const next = new Set(prev[facetId] ?? []);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return { ...prev, [facetId]: next };
    });
  }

  function reset() {
    setSelected({});
    setPriceMin('');
    setPriceMax('');
    setRatingMin(null);
    setWin11(null);
  }

  const filtered = useMemo(() => {
    const list = allLaptops.filter((l) => {
      for (const facet of [...FACETS, OS_FACET]) {
        const set = selected[facet.id];
        if (set && set.size && !set.has(facet.accessor(l))) return false;
      }
      if (priceMin !== '' && l.price < priceMin) return false;
      if (priceMax !== '' && l.price > priceMax) return false;
      if (ratingMin !== null && l.rating < ratingMin) return false;
      if (win11 === 'Yes' && !l.windows11_supported) return false;
      if (win11 === 'No' && l.windows11_supported) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sort) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        default:
          return b.rating - a.rating || a.price - b.price;
      }
    });
  }, [selected, priceMin, priceMax, ratingMin, win11, sort]);

  function optionsFor(facet: Facet) {
    const counts = new Map<string, number>();
    for (const l of allLaptops) {
      const v = facet.accessor(l);
      counts.set(v, (counts.get(v) ?? 0) + 1);
    }
    let opts = Array.from(counts.keys());
    if (facet.order) {
      opts = facet.order.filter((o) => counts.has(o));
    } else if (facet.numeric) {
      opts.sort((a, b) => parseFloat(a.replace(/[^\d.]/g, '')) - parseFloat(b.replace(/[^\d.]/g, '')));
    } else {
      opts.sort((a, b) => a.localeCompare(b));
    }
    return opts.map((label) => ({ label, count: counts.get(label) ?? 0 }));
  }

  const activeCount =
    Object.values(selected).reduce((sum, s) => sum + s.size, 0) +
    (priceMin !== '' || priceMax !== '' ? 1 : 0) +
    (ratingMin !== null ? 1 : 0) +
    (win11 !== null ? 1 : 0);

  const sidebar = (
    <>
      {activeCount > 0 && (
        <button
          type="button"
          onClick={reset}
          className="mb-2 w-full text-left text-xs text-brand hover:text-brand-dark font-medium px-1"
        >
          Clear all filters ({activeCount})
        </button>
      )}

      {FACETS.map((facet) => (
        <FilterSection key={facet.id} title={facet.title} info={facet.info}>
          {optionsFor(facet).map((opt) => (
            <CheckRow
              key={opt.label}
              label={opt.label}
              count={opt.count}
              checked={selected[facet.id]?.has(opt.label) ?? false}
              onChange={() => toggle(facet.id, opt.label)}
            />
          ))}
        </FilterSection>
      ))}

      <FilterSection title="Windows 11 supported">
        {(['No', 'Yes'] as const).map((v) => (
          <label key={v} className="flex items-center gap-2.5 cursor-pointer text-sm text-gray-700 py-0.5">
            <input
              type="radio"
              name="win11"
              checked={win11 === v}
              onChange={() => setWin11(win11 === v ? null : v)}
              onClick={() => win11 === v && setWin11(null)}
              className="w-4 h-4 accent-[#15af97]"
            />
            <span>{v}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title={OS_FACET.title}>
        {optionsFor(OS_FACET).map((opt) => (
          <CheckRow
            key={opt.label}
            label={opt.label}
            count={opt.count}
            checked={selected[OS_FACET.id]?.has(opt.label) ?? false}
            onChange={() => toggle(OS_FACET.id, opt.label)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Price">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 flex-1 rounded-lg border border-gray-200 px-2 py-1.5">
            <span className="text-gray-400 text-sm">&euro;</span>
            <input
              type="number"
              placeholder="Min"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full text-sm outline-none bg-transparent"
            />
          </div>
          <span className="text-gray-400">–</span>
          <div className="flex items-center gap-1 flex-1 rounded-lg border border-gray-200 px-2 py-1.5">
            <span className="text-gray-400 text-sm">&euro;</span>
            <input
              type="number"
              placeholder="Max"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full text-sm outline-none bg-transparent"
            />
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Rating min.">
        {[4, 3, 2, 1].map((r) => (
          <label key={r} className="flex items-center gap-2.5 cursor-pointer text-sm text-gray-700 py-0.5">
            <input
              type="radio"
              name="rating"
              checked={ratingMin === r}
              onChange={() => setRatingMin(ratingMin === r ? null : r)}
              onClick={() => ratingMin === r && setRatingMin(null)}
              className="w-4 h-4 accent-[#15af97]"
            />
            <span>min. {r}/5</span>
          </label>
        ))}
      </FilterSection>
    </>
  );

  const pagination = (
    <nav className="flex items-center gap-1 text-sm">
      {['«', '‹'].map((c) => (
        <span key={c} className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-gray-400">
          {c}
        </span>
      ))}
      {[1, 2, 3, 4, 5].map((p) => (
        <span
          key={p}
          className={`w-8 h-8 flex items-center justify-center rounded ${
            p === 1 ? 'bg-brand text-white font-semibold' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer'
          }`}
        >
          {p}
        </span>
      ))}
      {['›', '»'].map((c) => (
        <span
          key={c}
          className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer"
        >
          {c}
        </span>
      ))}
    </nav>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-auto no-scrollbar pr-1">
          {sidebar}
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <div className="hidden sm:block">{pagination}</div>
          <div className="flex items-center gap-2 ml-auto">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="text-sm rounded-lg border border-gray-200 px-3 py-2 bg-white outline-none focus:border-brand"
            >
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="price-asc">Price ascending</option>
              <option value="price-desc">Price descending</option>
              <option value="popular">Topseller</option>
            </select>
          </div>
        </div>

        <details className="lg:hidden mb-4 bg-white rounded-xl border border-gray-200 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-ink">
            Filter {activeCount > 0 ? `(${activeCount})` : ''}
          </summary>
          <div className="mt-3">{sidebar}</div>
        </details>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <p className="text-gray-500">No laptops found with these filters.</p>
            <button type="button" onClick={reset} className="mt-3 text-brand font-medium hover:text-brand-dark">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {filtered.map((laptop) => (
              <ProductRow key={laptop.slug} product={laptop} />
            ))}
          </div>
        )}

        {filtered.length > 0 && <div className="mt-5 flex justify-center sm:justify-end">{pagination}</div>}
      </div>
    </div>
  );
}
