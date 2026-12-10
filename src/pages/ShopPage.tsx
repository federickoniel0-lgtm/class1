import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { NicotineWarningBanner } from '../components/NicotineWarningBanner';
import { ProductCard } from '../components/ProductCard';
import { Link, useRouter } from '../context/RouterContext';
import { PRODUCTS } from '../data/products';
import { NicotineStrength, PgVgRatio, Product, ProductCategory } from '../types/store';
import { formatGbp } from '../utils/currency';

interface ShopPageProps {
  onQuickView: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'best-selling';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Pod Systems',
  'Vape Cartridges',
  'Nic Salts',
  'Shortfills',
  'Coils',
];

const BRANDS = [
  'All',
  'U Vape Cart',
  'OXVA',
  'Vaporesso',
  'Voopoo UK',
  'Bar Juice 5000',
  'Elfliq',
];

const STRENGTHS: ('All' | NicotineStrength)[] = ['All', '0mg', '10mg', '20mg'];
const RATIOS: ('All' | PgVgRatio)[] = ['All', '50/50', '70/30'];

export function ShopPage({ onQuickView }: ShopPageProps) {
  const { search } = useRouter();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedStrength, setSelectedStrength] = useState<'All' | NicotineStrength>('All');
  const [selectedRatio, setSelectedRatio] = useState<'All' | PgVgRatio>('All');
  const [maxPrice, setMaxPrice] = useState<number>(50);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params (?category=...&q=...)
  useEffect(() => {
    const params = new URLSearchParams(search);
    const catParam = params.get('category');
    const qParam = params.get('q');
    if (catParam && CATEGORIES.includes(catParam as ProductCategory)) {
      setSelectedCategory(catParam as ProductCategory);
    } else if (!catParam) {
      setSelectedCategory('All');
    }
    if (qParam !== null) {
      setQuery(qParam);
    }
  }, [search]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSelectedStrength('All');
    setSelectedRatio('All');
    setMaxPrice(50);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      if (selectedStrength !== 'All' && !p.nicotineStrengths.includes(selectedStrength)) {
        return false;
      }
      if (selectedRatio !== 'All' && p.pgVgRatio !== selectedRatio) return false;
      if (p.priceGbp > maxPrice) return false;

      if (q) {
        const haystack = [
          p.name,
          p.brand,
          p.category,
          p.sku,
          p.shortDescription,
          ...p.flavours,
          p.coilResistance ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceGbp - b.priceGbp);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceGbp - a.priceGbp);
    }
    if (sortBy === 'best-selling') {
      return [...list].sort((a, b) => b.soldCount - a.soldCount);
    }
    return list;
  }, [query, selectedCategory, selectedBrand, selectedStrength, selectedRatio, maxPrice, sortBy]);

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#111318]">
          Filter Catalogue
        </h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Category */}
      <div>
        <h3 className="mb-2 text-xs font-semibold text-slate-700">Category</h3>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0F766E] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#111318]'
              }`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label htmlFor="filter-brand" className="mb-2 block text-xs font-semibold text-slate-700">
          Brand
        </label>
        <select
          id="filter-brand"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full rounded-lg border border-[#E2E5E9] bg-white px-3 py-2 text-xs font-medium text-[#111318] focus:border-[#0F766E] focus:outline-none"
        >
          {BRANDS.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Nicotine Strength */}
      <div>
        <h3 className="mb-2 text-xs font-semibold text-slate-700">Nicotine Strength</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {STRENGTHS.map((str) => (
            <button
              key={str}
              type="button"
              onClick={() => setSelectedStrength(str)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                selectedStrength === str
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E2E5E9] bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {str}
            </button>
          ))}
        </div>
      </div>

      {/* PG/VG Ratio */}
      <div>
        <h3 className="mb-2 text-xs font-semibold text-slate-700">PG / VG Ratio</h3>
        <div className="flex gap-1.5">
          {RATIOS.map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => setSelectedRatio(ratio)}
              className={`flex-1 cursor-pointer rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                selectedRatio === ratio
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E2E5E9] bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      {/* Price Ceiling (£) */}
      <div>
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
          <label htmlFor="filter-price">Max Price (GBP)</label>
          <span className="font-mono tabular-nums text-[#0F766E]">{formatGbp(maxPrice)}</span>
        </div>
        <input
          id="filter-price"
          type="range"
          min={5}
          max={50}
          step={5}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#0F766E]"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
          <span>£5</span>
          <span>£50</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#111318]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-[#111318]">Shop UK Range</li>
        </ol>
      </nav>

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E5E9] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#111318] sm:text-4xl">
            Shop UK Vape Carts, Kits &amp; Nic Salts
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            100% MHRA-notified &amp; TPD-compliant products priced in GBP (£) inc. 20% UK VAT.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E2E5E9] bg-white px-4 py-2.5 text-xs font-semibold text-[#111318] lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
        </button>
      </div>

      {/* Mandatory UK Nicotine Compliance Banner */}
      <div className="mt-6">
        <NicotineWarningBanner />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Product filters"
          className="hidden rounded-xl border border-[#E2E5E9] bg-white p-5 lg:col-span-3 lg:block lg:self-start lg:sticky lg:top-24"
        >
          {filterPanel}
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 h-full w-80 max-w-full overflow-y-auto bg-white p-6 shadow-xl">
              <div className="mb-4 flex items-center justify-between border-b border-[#E2E5E9] pb-3">
                <span className="text-sm font-bold">Filters</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="p-1 text-slate-500"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              {filterPanel}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-6 w-full rounded-lg bg-[#0F766E] py-2.5 text-xs font-semibold text-white"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        )}

        {/* Main Toolbar + Product Grid */}
        <div className="lg:col-span-9">
          {/* Search & Sort Bar */}
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#E2E5E9] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products in shop"
                placeholder="Search by product, flavour, brand, or coil resistance..."
                className="w-full rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] py-2 pl-9 pr-3 text-sm text-[#111318] focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="font-mono text-xs tabular-nums text-slate-500 whitespace-nowrap">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] px-3 py-2 text-xs font-medium text-[#111318] focus:border-[#0F766E] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="best-selling">Sort: Best Selling</option>
                <option value="price-asc">Price: Low to High (£)</option>
                <option value="price-desc">Price: High to Low (£)</option>
              </select>
            </div>
          </div>

          {/* Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-[#E2E5E9] bg-white p-12 text-center">
              <p className="text-base font-semibold text-[#111318]">
                No matching UK products found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your nicotine strength, PG/VG, or price filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 cursor-pointer rounded-lg bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
