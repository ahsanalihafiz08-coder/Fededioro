import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_METALS,
  CARAT_OPTIONS,
  CATALOG_PRODUCTS,
  DIAMOND_SHAPES,
  RING_SETTINGS,
  SHOP_CATEGORIES,
} from '../data/catalog';
import {
  CaratWeightOption,
  FilterState,
  MetalOption,
  Product,
  RingSetting,
  SortOption,
} from '../types/jewellery';
import { ProductCard } from './ProductCard';

interface CollectionPageProps {
  title: string;
  description: string;
  filters: FilterState;
  sortBy: SortOption;
  wishlistIds: string[];
  onUpdateFilters: (next: FilterState) => void;
  onUpdateSort: (next: SortOption) => void;
  onClearFilters: () => void;
  onGoHome: () => void;
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export const INITIAL_FILTERS: FilterState = {
  category: 'All',
  origin: 'All',
  setting: 'All',
  shape: 'All',
  metal: 'All',
  carat: 'All',
  priceRange: 'All',
  availability: 'All',
  searchQuery: '',
  collectionGroup: undefined,
};

export const CollectionPage: React.FC<CollectionPageProps> = ({
  title,
  description,
  filters,
  sortBy,
  wishlistIds,
  onUpdateFilters,
  onUpdateSort,
  onClearFilters,
  onGoHome,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(
    () =>
      CATALOG_PRODUCTS.filter((p) => {
        if (filters.collectionGroup) {
          if (p.collectionGroup !== filters.collectionGroup) return false;
        } else {
          if (filters.category !== 'All' && p.category !== filters.category) return false;
          if (filters.setting !== 'All' && p.setting !== filters.setting) return false;
          if (filters.shape !== 'All' && p.shape !== filters.shape) return false;
        }
        if (filters.origin !== 'All' && p.origin !== filters.origin) return false;
        if (filters.metal !== 'All' && !p.metals.includes(filters.metal)) return false;
        if (filters.carat !== 'All' && p.carat !== filters.carat) return false;
        if (filters.availability === 'ReadyToShip' && !p.readyToShip) return false;
        if (filters.priceRange === 'Under10k' && p.priceAed >= 10000) return false;
        if (
          filters.priceRange === '10kTo20k' &&
          (p.priceAed < 10000 || p.priceAed > 20000)
        )
          return false;
        if (
          filters.priceRange === '20kTo35k' &&
          (p.priceAed <= 20000 || p.priceAed > 35000)
        )
          return false;
        if (filters.priceRange === 'Over35k' && p.priceAed <= 35000) return false;
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.trim().toLowerCase();
          const hay = `${p.name} ${p.category} ${p.origin} ${p.shape} ${p.setting ?? ''} ${p.carat} ${p.shortDescription}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }).sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceAed - b.priceAed;
        if (sortBy === 'price-desc') return b.priceAed - a.priceAed;
        if (filters.collectionGroup) {
          return (a.groupOrder ?? 99) - (b.groupOrder ?? 99);
        }
        return a.featuredRank - b.featuredRank;
      }),
    [filters, sortBy]
  );

  // Build clickable active filter chips
  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.category !== 'All') {
    activeChips.push({
      label: `Category: ${filters.category}`,
      onRemove: () =>
        onUpdateFilters({
          ...filters,
          category: 'All',
          collectionGroup: filters.collectionGroup?.startsWith('category:')
            ? undefined
            : filters.collectionGroup,
        }),
    });
  }
  if (filters.origin !== 'All') {
    activeChips.push({
      label: `Origin: ${filters.origin}`,
      onRemove: () => onUpdateFilters({ ...filters, origin: 'All' }),
    });
  }
  if (filters.setting !== 'All') {
    activeChips.push({
      label: `Setting: ${filters.setting}`,
      onRemove: () =>
        onUpdateFilters({
          ...filters,
          setting: 'All',
          collectionGroup: filters.collectionGroup?.startsWith('setting:')
            ? undefined
            : filters.collectionGroup,
        }),
    });
  }
  if (filters.shape !== 'All') {
    activeChips.push({
      label: `Shape: ${filters.shape}`,
      onRemove: () =>
        onUpdateFilters({
          ...filters,
          shape: 'All',
          collectionGroup: filters.collectionGroup?.startsWith('shape:')
            ? undefined
            : filters.collectionGroup,
        }),
    });
  }
  if (filters.carat !== 'All') {
    activeChips.push({
      label: `Carat: ${filters.carat}`,
      onRemove: () => onUpdateFilters({ ...filters, carat: 'All' }),
    });
  }
  if (filters.metal !== 'All') {
    activeChips.push({
      label: `Metal: ${filters.metal}`,
      onRemove: () => onUpdateFilters({ ...filters, metal: 'All' }),
    });
  }
  if (filters.priceRange !== 'All') {
    const priceLabels: Record<string, string> = {
      Under10k: 'Under AED 10,000',
      '10kTo20k': 'AED 10,000 – 20,000',
      '20kTo35k': 'AED 20,000 – 35,000',
      Over35k: 'Over AED 35,000',
    };
    activeChips.push({
      label: `Price: ${priceLabels[filters.priceRange]}`,
      onRemove: () => onUpdateFilters({ ...filters, priceRange: 'All' }),
    });
  }
  if (filters.availability !== 'All') {
    activeChips.push({
      label: 'Ready to Ship Only',
      onRemove: () => onUpdateFilters({ ...filters, availability: 'All' }),
    });
  }
  if (filters.searchQuery.trim()) {
    activeChips.push({
      label: `Search: "${filters.searchQuery.trim()}"`,
      onRemove: () => onUpdateFilters({ ...filters, searchQuery: '' }),
    });
  }

  const selectClass =
    'w-full appearance-none h-11 pl-3.5 pr-9 rounded-lg bg-[#F8F5EF] border border-[#2C221E]/20 text-xs sm:text-sm text-[#2C221E] focus:outline-none focus:border-[#2C221E] cursor-pointer';

  const FilterControls = () => (
    <div className="space-y-5 text-sm">
      {/* Availability */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-2">
          Availability
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'All', label: 'All Pieces' },
            { id: 'ReadyToShip', label: 'Ready to Ship' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() =>
                onUpdateFilters({
                  ...filters,
                  availability: opt.id as FilterState['availability'],
                })
              }
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                filters.availability === opt.id
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-2">
          Category
        </p>
        <div className="flex flex-wrap gap-2">
          {['All', ...SHOP_CATEGORIES.map((c) => c.id)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                onUpdateFilters({
                  ...filters,
                  category: cat as FilterState['category'],
                  collectionGroup: undefined,
                  setting: cat !== 'Rings' && cat !== 'All' ? 'All' : filters.setting,
                })
              }
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                filters.category === cat
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Origin */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-2">
          Diamond Origin
        </p>
        <div className="flex flex-wrap gap-2">
          {['All', 'Natural', 'Lab Grown'].map((orig) => (
            <button
              key={orig}
              type="button"
              onClick={() =>
                onUpdateFilters({ ...filters, origin: orig as FilterState['origin'] })
              }
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                filters.origin === orig
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
              }`}
            >
              {orig}
            </button>
          ))}
        </div>
      </div>

      {/* Setting Dropdown */}
      <div>
        <label
          htmlFor="filter-setting-select"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-1.5"
        >
          SETTING
        </label>
        <div className="relative">
          <select
            id="filter-setting-select"
            value={filters.setting}
            onChange={(e) => {
              const val = e.target.value as RingSetting | 'All';
              onUpdateFilters({
                ...filters,
                setting: val,
                collectionGroup: val === 'All' ? undefined : `setting:${val}`,
              });
            }}
            className={selectClass}
          >
            <option value="All">All Settings</option>
            {RING_SETTINGS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none w-4 h-4 text-[#2C221E] absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Diamond Shape Dropdown */}
      <div>
        <label
          htmlFor="filter-shape-select"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-1.5"
        >
          DIAMOND SHAPE
        </label>
        <div className="relative">
          <select
            id="filter-shape-select"
            value={filters.shape}
            onChange={(e) =>
              onUpdateFilters({
                ...filters,
                shape: e.target.value as FilterState['shape'],
                collectionGroup:
                  e.target.value === 'All' ? undefined : `shape:${e.target.value}`,
              })
            }
            className={selectClass}
          >
            <option value="All">All Shapes</option>
            {DIAMOND_SHAPES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none w-4 h-4 text-[#2C221E] absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Metal Dropdown */}
      <div>
        <label
          htmlFor="filter-metal-select"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-1.5"
        >
          METAL
        </label>
        <div className="relative">
          <select
            id="filter-metal-select"
            value={filters.metal}
            onChange={(e) =>
              onUpdateFilters({
                ...filters,
                metal: e.target.value as MetalOption | 'All',
              })
            }
            className={selectClass}
          >
            <option value="All">All Metals</option>
            {ALL_METALS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none w-4 h-4 text-[#2C221E] absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Carat Weight Dropdown */}
      <div>
        <label
          htmlFor="filter-carat-select"
          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-1.5"
        >
          CARAT WEIGHT
        </label>
        <div className="relative">
          <select
            id="filter-carat-select"
            value={filters.carat}
            onChange={(e) =>
              onUpdateFilters({
                ...filters,
                carat: e.target.value as CaratWeightOption | 'All',
              })
            }
            className={selectClass}
          >
            <option value="All">All Carats</option>
            {CARAT_OPTIONS.map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none w-4 h-4 text-[#2C221E] absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2C221E] mb-2">
          Price Range (AED)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'All', label: 'All Prices' },
            { id: 'Under10k', label: 'Under 10,000' },
            { id: '10kTo20k', label: '10,000 – 20,000' },
            { id: '20kTo35k', label: '20,000 – 35,000' },
            { id: 'Over35k', label: '35,000+' },
          ].map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() =>
                onUpdateFilters({
                  ...filters,
                  priceRange: pr.id as FilterState['priceRange'],
                })
              }
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                filters.priceRange === pr.id
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F8F5EF] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const hasActiveFilters = activeChips.length > 0;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 min-h-[70vh]">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#382B25]/75">
        <button
          type="button"
          onClick={onGoHome}
          className="hover:text-[#2C221E] underline-offset-4 hover:underline cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2C221E] font-medium truncate">{title}</span>
      </nav>

      {/* Collection Header */}
      <div className="mt-4 pb-6 border-b border-[#2C221E]/12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-medium text-[#2C221E]">
            {title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#382B25]/85 max-w-2xl">
            {description}
          </p>
        </div>
        <span className="text-xs uppercase tracking-[0.08em] text-[#382B25]/75 tabular-nums whitespace-nowrap">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
        </span>
      </div>

      {/* Top Toolbar: Filters Button + Carat Quick Filter + Properly Padded Sort Dropdown */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Interactive Highlighted FILTERS Button */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            aria-expanded={mobileFilterOpen}
            className={`md:hidden inline-flex items-center gap-2 h-11 px-4 rounded-full border text-xs font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              hasActiveFilters || mobileFilterOpen
                ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                : 'bg-[#F3EDE2] text-[#2C221E] border-[#2C221E]/25 hover:border-[#2C221E]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>FILTERS{hasActiveFilters ? ` (${activeChips.length})` : ''}</span>
          </button>

          <div
            className={`hidden md:inline-flex items-center gap-2 h-11 px-4 rounded-full border text-xs font-medium uppercase tracking-[0.08em] ${
              hasActiveFilters
                ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                : 'bg-[#F3EDE2] text-[#2C221E] border-[#2C221E]/20'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>FILTERS{hasActiveFilters ? ` (${activeChips.length})` : ''}</span>
          </div>

          {/* Quick-Select Carat Weight Dropdown in Top Toolbar */}
          <div className="relative inline-flex items-center">
            <label htmlFor="toolbar-carat-select" className="sr-only">
              Filter by carat weight
            </label>
            <select
              id="toolbar-carat-select"
              value={filters.carat}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  carat: e.target.value as CaratWeightOption | 'All',
                })
              }
              className={`appearance-none h-11 pl-4 pr-10 rounded-full border text-xs font-medium focus:outline-none cursor-pointer transition-colors ${
                filters.carat !== 'All'
                  ? 'bg-[#2C221E] text-[#F8F5EF] border-[#2C221E]'
                  : 'bg-[#F3EDE2] text-[#2C221E] border-[#2C221E]/20 hover:border-[#2C221E]'
              }`}
            >
              <option value="All">Carat: All</option>
              {CARAT_OPTIONS.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`pointer-events-none w-3.5 h-3.5 absolute right-3.5 top-1/2 -translate-y-1/2 ${
                filters.carat !== 'All' ? 'text-[#F8F5EF]' : 'text-[#2C221E]'
              }`}
            />
          </div>
        </div>

        {/* Sort Dropdown with Cleanly Contained Right Chevron */}
        <div className="flex items-center gap-2 ml-auto">
          <label htmlFor="sort-select" className="text-xs text-[#382B25]/75 hidden sm:inline">
            Sort by:
          </label>
          <div className="relative inline-flex items-center">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onUpdateSort(e.target.value as SortOption)}
              className="appearance-none h-11 pl-4 pr-10 rounded-full bg-[#F3EDE2] border border-[#2C221E]/20 text-xs font-medium text-[#2C221E] focus:outline-none hover:border-[#2C221E] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDown className="pointer-events-none w-3.5 h-3.5 text-[#2C221E] absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2C221E] text-[#F8F5EF] text-xs cursor-pointer hover:bg-[#382B25] transition-colors"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearFilters}
            className="px-2.5 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-[#2C221E] underline underline-offset-4 hover:text-[#C6A46A] cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Layout: Desktop Filter Sidebar + Product Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <aside className="hidden md:block md:col-span-3 p-5 rounded-2xl bg-[#F3EDE2] border border-[#2C221E]/10 sticky top-20">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#2C221E]/10">
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2C221E]">
              Filters
            </span>
            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={onClearFilters}
                className="text-xs underline text-[#382B25] hover:text-[#2C221E] cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>
          <FilterControls />
        </aside>

        <div className="md:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#F3EDE2] border border-[#2C221E]/10 text-center">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#2C221E]">
                No Matching Jewellery Found
              </h2>
              <p className="mt-2 text-sm text-[#382B25]/85 max-w-md mx-auto">
                No pieces matched your current filter combination. Clear your active filters to explore the complete catalog or request a bespoke design.
              </p>
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="btn-luxury btn-luxury-primary"
                >
                  CLEAR ALL FILTERS
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-product">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onOpenProduct={onOpenProduct}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-[#2C221E]/50"
            onClick={() => setMobileFilterOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[86%] max-w-sm bg-[#F8F5EF] h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2C221E]/12">
              <span className="font-serif-luxury text-2xl font-medium text-[#2C221E]">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#EAE2D6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterControls />
            </div>
            <div className="p-4 border-t border-[#2C221E]/12 bg-[#F3EDE2] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClearFilters}
                className="btn-luxury btn-luxury-secondary"
              >
                CLEAR ALL
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="btn-luxury btn-luxury-primary"
              >
                SHOW ({filteredProducts.length})
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
};
