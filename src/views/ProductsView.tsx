import React, { useState } from 'react';
import {
  Filter,
  X,
  SlidersHorizontal,
  ChevronDown,
  Star,
  Truck,
  RotateCcw,
  Search
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductsView: React.FC = () => {
  const { products, categories, filterOptions, setFilterOptions, resetFilters } = useStore();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Derive unique brands from product list
  const allBrands = Array.from(new Set(products.map(p => p.brand)));

  // Filter products algorithm
  const filteredProducts = products.filter(product => {
    // Search Query match
    if (filterOptions.searchQuery) {
      const q = filterOptions.searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      const matchBrand = product.brand.toLowerCase().includes(q);
      const matchTag = product.tags.some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchCat && !matchBrand && !matchTag) return false;
    }

    // Category match
    if (filterOptions.category !== 'All' && product.category !== filterOptions.category) {
      return false;
    }

    // Brand match
    if (filterOptions.brand !== 'All' && product.brand !== filterOptions.brand) {
      return false;
    }

    // Price range match
    if (product.price < filterOptions.minPrice || product.price > filterOptions.maxPrice) {
      return false;
    }

    // Rating match
    if (filterOptions.minRating > 0 && product.rating < filterOptions.minRating) {
      return false;
    }

    // In Stock match
    if (filterOptions.inStockOnly && product.stock <= 0) {
      return false;
    }

    // Cash on Delivery match
    if (filterOptions.codOnly && !product.isCOD) {
      return false;
    }

    return true;
  });

  // Sort products algorithm
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (filterOptions.sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'popularity':
      default:
        return b.reviewCount - a.reviewCount;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 bg-[#F9F9F8]">
      {/* Top Title & Active Search Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-6 border-b border-black/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/40 block mb-1">
            Curated Catalogue
          </span>
          <h1 className="text-3xl font-serif italic font-bold text-[#1A1A1A]">
            Product Collections
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Showing {sortedProducts.length} of {products.length} archived items
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-2 px-3.5 py-2 border border-black/10 bg-white text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>

          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-black/10 text-xs">
            <span className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">Sort By:</span>
            <select
              value={filterOptions.sortBy}
              onChange={e =>
                setFilterOptions(prev => ({
                  ...prev,
                  sortBy: e.target.value as any,
                }))
              }
              className="bg-transparent text-[#1A1A1A] font-bold text-xs focus:outline-none cursor-pointer"
            >
              <option value="popularity">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Pills Bar */}
      {(filterOptions.searchQuery ||
        filterOptions.category !== 'All' ||
        filterOptions.brand !== 'All' ||
        filterOptions.codOnly ||
        filterOptions.inStockOnly ||
        filterOptions.minRating > 0) && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mr-1">Active Filters:</span>

          {filterOptions.searchQuery && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-[#1A1A1A] text-[10px] font-bold border border-black/10">
              Search: "{filterOptions.searchQuery}"
              <X
                className="w-3 h-3 cursor-pointer hover:opacity-75"
                onClick={() => setFilterOptions(p => ({ ...p, searchQuery: '' }))}
              />
            </span>
          )}

          {filterOptions.category !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-[#1A1A1A] text-[10px] font-bold border border-black/10">
              Category: {filterOptions.category}
              <X
                className="w-3 h-3 cursor-pointer hover:opacity-75"
                onClick={() => setFilterOptions(p => ({ ...p, category: 'All' }))}
              />
            </span>
          )}

          {filterOptions.brand !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-[#1A1A1A] text-[10px] font-bold border border-black/10">
              Brand: {filterOptions.brand}
              <X
                className="w-3 h-3 cursor-pointer hover:opacity-75"
                onClick={() => setFilterOptions(p => ({ ...p, brand: 'All' }))}
              />
            </span>
          )}

          {filterOptions.codOnly && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A] text-white text-[10px] font-bold">
              COD Available Only
              <X
                className="w-3 h-3 cursor-pointer hover:opacity-75"
                onClick={() => setFilterOptions(p => ({ ...p, codOnly: false }))}
              />
            </span>
          )}

          <button
            onClick={resetFilters}
            className="text-[10px] uppercase tracking-widest text-stone-600 hover:text-black font-bold flex items-center gap-1 ml-2 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset All
          </button>
        </div>
      )}

      {/* Grid Layout with Sidebar */}
      <div className="flex gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden md:block w-64 shrink-0 space-y-6 bg-white p-5 border border-black/10 h-fit sticky top-28">
          <div className="flex items-center justify-between pb-3 border-b border-black/5">
            <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-black" />
              Filter Options
            </h3>
            <button
              onClick={resetFilters}
              className="text-[9px] uppercase tracking-widest text-stone-500 hover:text-black font-bold cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Cash on Delivery Filter Switch */}
          <div className="p-3 bg-stone-50 border border-black/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-stone-700 shrink-0" />
              <div>
                <span className="text-[11px] font-bold text-[#1A1A1A] block">COD Available</span>
                <span className="text-[9px] text-stone-500 block">Cash on Delivery</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={filterOptions.codOnly}
              onChange={e => setFilterOptions(p => ({ ...p, codOnly: e.target.checked }))}
              className="w-4 h-4 accent-black cursor-pointer"
            />
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-3">
              Categories
            </h4>
            <div className="space-y-1 text-xs">
              <button
                onClick={() => setFilterOptions(p => ({ ...p, category: 'All' }))}
                className={`w-full text-left px-3 py-1.5 transition-colors cursor-pointer text-xs ${
                  filterOptions.category === 'All'
                    ? 'bg-[#1A1A1A] text-white font-bold'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilterOptions(p => ({ ...p, category: cat.name }))}
                  className={`w-full text-left px-3 py-1.5 transition-colors cursor-pointer text-xs ${
                    filterOptions.category === cat.name
                      ? 'bg-[#1A1A1A] text-white font-bold'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div>
            <h4 className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-3">
              Brand / House
            </h4>
            <select
              value={filterOptions.brand}
              onChange={e => setFilterOptions(p => ({ ...p, brand: e.target.value }))}
              className="w-full p-2 bg-stone-50 border border-black/10 text-xs text-[#1A1A1A] focus:outline-none cursor-pointer"
            >
              <option value="All">All Brands</option>
              {allBrands.map(b => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                Max Price
              </h4>
              <span className="text-xs font-bold text-[#1A1A1A]">
                ${filterOptions.maxPrice}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="20"
              value={filterOptions.maxPrice}
              onChange={e =>
                setFilterOptions(p => ({ ...p, maxPrice: Number(e.target.value) }))
              }
              className="w-full accent-black cursor-pointer"
            />
          </div>

          {/* Minimum Rating */}
          <div>
            <h4 className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2">
              Rating
            </h4>
            <div className="space-y-1 text-xs">
              {[0, 4.0, 4.5].map(rating => (
                <button
                  key={rating}
                  onClick={() => setFilterOptions(p => ({ ...p, minRating: rating }))}
                  className={`w-full text-left px-3 py-1.5 flex items-center justify-between transition-colors cursor-pointer ${
                    filterOptions.minRating === rating
                      ? 'bg-stone-100 text-[#1A1A1A] font-bold border border-black/10'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <span>{rating === 0 ? 'All Ratings' : `${rating} Stars & Above`}</span>
                  {rating > 0 && <Star className="w-3.5 h-3.5 fill-black text-black" />}
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Checkbox */}
          <div className="pt-2 border-t border-black/5 flex items-center justify-between text-xs">
            <span className="text-[#1A1A1A] font-medium">In Stock Only</span>
            <input
              type="checkbox"
              checked={filterOptions.inStockOnly}
              onChange={e => setFilterOptions(p => ({ ...p, inStockOnly: e.target.checked }))}
              className="w-4 h-4 accent-black cursor-pointer"
            />
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="flex-1">
          {sortedProducts.length === 0 ? (
            <div className="bg-white p-12 text-center border border-black/10 my-8">
              <div className="w-12 h-12 border border-black/10 bg-stone-50 text-stone-600 flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-lg mb-1">No collections found</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto mb-6">
                We couldn't find any products matching your active filter criteria.
              </p>
              <button
                onClick={resetFilters}
                className="bg-[#1A1A1A] hover:bg-black text-white font-bold py-2.5 px-6 text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs md:hidden">
          <div className="w-full max-w-xs bg-white h-full p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-black/10">
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">Filter Products</h3>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1 hover:bg-stone-100 text-stone-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cash on Delivery Filter Switch */}
            <div className="p-3 bg-stone-50 border border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-stone-800 shrink-0" />
                <span className="text-xs font-bold text-[#1A1A1A]">COD Available Only</span>
              </div>
              <input
                type="checkbox"
                checked={filterOptions.codOnly}
                onChange={e => setFilterOptions(p => ({ ...p, codOnly: e.target.checked }))}
                className="w-4 h-4 accent-black cursor-pointer"
              />
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-[10px] font-bold text-stone-500 uppercase tracking-widest mb-2">
                Categories
              </h4>
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => {
                    setFilterOptions(p => ({ ...p, category: 'All' }));
                    setIsMobileFilterOpen(false);
                  }}
                  className="w-full text-left py-1.5 font-medium text-stone-800"
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setFilterOptions(p => ({ ...p, category: cat.name }));
                      setIsMobileFilterOpen(false);
                    }}
                    className="w-full text-left py-1.5 text-stone-600"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full bg-[#1A1A1A] text-white font-bold py-3 text-[10px] uppercase tracking-widest cursor-pointer"
            >
              Show Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
