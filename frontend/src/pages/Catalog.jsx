import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  ChevronRight,
  PackageOpen,
  ArrowUpDown
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state from URL or defaults
  const currentType = searchParams.get('type') || '';
  const currentCategory = searchParams.get('category') || '';
  const currentSearch = searchParams.get('search') || '';
  const currentSort = searchParams.get('sort') || 'featured';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentAvailableOnly = searchParams.get('available') === 'true';

  const [searchInput, setSearchInput] = useState(currentSearch);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Load categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products whenever search params change
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const queryParams = new URLSearchParams();
        if (currentType) queryParams.set('type', currentType);
        if (currentCategory) queryParams.set('category', currentCategory);
        if (currentSearch) queryParams.set('search', currentSearch);
        if (currentSort) queryParams.set('sort', currentSort);
        if (currentMinPrice) queryParams.set('minPrice', currentMinPrice);
        if (currentMaxPrice) queryParams.set('maxPrice', currentMaxPrice);
        if (currentAvailableOnly) queryParams.set('isAvailable', 'true');

        const res = await api.get(`/products?${queryParams.toString()}`);
        if (res.data.success) {
          setProducts(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [
    currentType,
    currentCategory,
    currentSearch,
    currentSort,
    currentMinPrice,
    currentMaxPrice,
    currentAvailableOnly
  ]);

  const updateFilter = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }
    setSearchParams(nextParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilter('search', searchInput.trim());
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const filteredCategories = currentType
    ? categories.filter((c) => c.type === currentType)
    : categories;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header & Breadcrumb */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <span>Home</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-800 font-semibold">Catalog</span>
          {currentType && (
            <>
              <ChevronRight className="w-3 h-3" />
              <span className="capitalize text-brand-600 font-semibold">{currentType}</span>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {currentType
                ? `${currentType.charAt(0).toUpperCase() + currentType.slice(1)} Rentals`
                : 'All Rental Products'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Showing {products.length} products available for immediate doorstep rental
            </p>
          </div>

          {/* Type Switcher Pills */}
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto">
            <button
              onClick={() => updateFilter('type', '')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                !currentType ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => updateFilter('type', 'furniture')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentType === 'furniture' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Furniture
            </button>
            <button
              onClick={() => updateFilter('type', 'appliances')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentType === 'appliances' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Appliances
            </button>
          </div>
        </div>
      </div>

      {/* Top Search & Filter Control Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search bed, sofa, fridge, microwave..."
            className="w-full bg-slate-50 hover:bg-slate-100 focus:bg-white text-slate-800 text-sm pl-10 pr-20 py-2 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none transition"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                updateFilter('search', '');
              }}
              className="absolute right-12 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-1.5 top-1 px-3 py-1 bg-brand-500 hover:bg-brand-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Find
          </button>
        </form>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
          >
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            <span>Filters</span>
          </button>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium whitespace-nowrap hidden sm:inline">Sort by:</span>
            <div className="relative">
              <select
                value={currentSort}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="appearance-none bg-slate-50 text-slate-800 text-xs font-semibold pl-3 pr-8 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 cursor-pointer"
              >
                <option value="featured">Featured / Popular</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">New Arrivals</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout (Sidebar + Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Filters Sidebar */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <Filter className="w-4 h-4 text-brand-500" />
                <span>Filter Products</span>
              </div>
              {(currentCategory || currentMinPrice || currentMaxPrice || currentAvailableOnly || currentSearch) && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-brand-600 hover:text-brand-700 font-semibold"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Categories Filter */}
            <div>
              <h4 className="font-semibold text-xs text-slate-900 uppercase tracking-wider mb-3">Categories</h4>
              <div className="space-y-1">
                <button
                  onClick={() => updateFilter('category', '')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition text-left ${
                    !currentCategory ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>All Categories</span>
                </button>
                {filteredCategories.map((cat) => {
                  const isSelected = currentCategory.toLowerCase() === cat.slug.toLowerCase();
                  return (
                    <button
                      key={cat._id}
                      onClick={() => updateFilter('category', isSelected ? '' : cat.slug)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition text-left ${
                        isSelected ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-slate-400">({cat.itemCount || 0})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="font-semibold text-xs text-slate-900 uppercase tracking-wider mb-3">Monthly Rent (₹)</h4>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={currentMinPrice}
                  onChange={(e) => updateFilter('minPrice', e.target.value)}
                  className="w-full bg-slate-50 text-xs p-2 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-500"
                />
                <span className="text-slate-400 text-xs">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={currentMaxPrice}
                  onChange={(e) => updateFilter('maxPrice', e.target.value)}
                  className="w-full bg-slate-50 text-xs p-2 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Quick Price Buttons */}
              <div className="grid grid-cols-2 gap-1.5 mt-3">
                <button
                  onClick={() => {
                    updateFilter('minPrice', '');
                    updateFilter('maxPrice', '600');
                  }}
                  className="px-2 py-1 text-[11px] bg-slate-50 hover:bg-slate-100 rounded-md text-slate-600 text-center"
                >
                  Under ₹600/mo
                </button>
                <button
                  onClick={() => {
                    updateFilter('minPrice', '600');
                    updateFilter('maxPrice', '1200');
                  }}
                  className="px-2 py-1 text-[11px] bg-slate-50 hover:bg-slate-100 rounded-md text-slate-600 text-center"
                >
                  ₹600 - ₹1200
                </button>
                <button
                  onClick={() => {
                    updateFilter('minPrice', '1200');
                    updateFilter('maxPrice', '');
                  }}
                  className="px-2 py-1 text-[11px] bg-slate-50 hover:bg-slate-100 rounded-md text-slate-600 text-center col-span-2"
                >
                  Above ₹1200/mo
                </button>
              </div>
            </div>

            {/* In-Stock Toggle */}
            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={currentAvailableOnly}
                  onChange={(e) => updateFilter('available', e.target.checked ? 'true' : '')}
                  className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                />
                <span className="text-xs font-semibold text-slate-700">In Stock / Available Only</span>
              </label>
            </div>

          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={PackageOpen}
              title="No products matched your criteria"
              description="Try adjusting or clearing your filters to see more available rental items."
              actionText="Reset All Filters"
              actionLink="/catalog"
            />
          )}
        </main>
      </div>

      {/* Mobile Filters Slide-over / Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />

          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-base">Filters</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile categories */}
              <div className="py-4">
                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Category</h4>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  <button
                    onClick={() => {
                      updateFilter('category', '');
                      setMobileFilterOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs ${
                      !currentCategory ? 'bg-brand-50 text-brand-600 font-bold' : 'text-slate-600'
                    }`}
                  >
                    All Categories
                  </button>
                  {filteredCategories.map((cat) => (
                    <button
                      key={cat._id}
                      onClick={() => {
                        updateFilter('category', cat.slug);
                        setMobileFilterOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs ${
                        currentCategory.toLowerCase() === cat.slug.toLowerCase()
                          ? 'bg-brand-50 text-brand-600 font-bold'
                          : 'text-slate-600'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile price */}
              <div className="py-4 border-t border-slate-100">
                <h4 className="font-bold text-xs uppercase text-slate-500 mb-2">Price Range (₹/mo)</h4>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={currentMinPrice}
                    onChange={(e) => updateFilter('minPrice', e.target.value)}
                    className="w-1/2 p-2 border rounded-lg text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={currentMaxPrice}
                    onChange={(e) => updateFilter('maxPrice', e.target.value)}
                    className="w-1/2 p-2 border rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => {
                  clearAllFilters();
                  setMobileFilterOpen(false);
                }}
                className="w-1/2 py-2.5 border border-slate-200 text-slate-700 text-xs font-semibold rounded-xl"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-1/2 py-2.5 bg-brand-500 text-white text-xs font-semibold rounded-xl shadow-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Catalog;
