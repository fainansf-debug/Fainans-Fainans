import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingBag,
  User,
  Heart,
  Menu,
  X,
  Sparkles,
  Truck,
  ShieldCheck,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Tag
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NavbarProps {
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart }) => {
  const {
    cart,
    wishlist,
    products,
    categories,
    navigateTo,
    currentView,
    user,
    setFilterOptions,
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Search filtering logic for instant overlay
  const searchResults = searchQuery.trim()
    ? products
        .filter(
          p =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setFilterOptions(prev => ({ ...prev, searchQuery: searchQuery.trim() }));
      setShowSearchDropdown(false);
      navigateTo('products');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F9F8]/95 backdrop-blur-md border-b border-black/10">
      {/* Editorial Top Banner */}
      <div className="bg-[#1A1A1A] text-stone-300 text-[10px] uppercase tracking-widest py-2 px-4">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-stone-200 font-semibold">
              <Truck className="w-3.5 h-3.5 text-stone-400" />
              Cash on Delivery Available
            </span>
            <span className="hidden sm:inline text-stone-600">|</span>
            <span className="hidden sm:inline text-stone-400">
              Complimentary Express Shipping on orders $50+
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigateTo('policy-contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Support
            </button>
            <span className="text-stone-700">|</span>
            <button
              onClick={() => navigateTo('admin')}
              className={`flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                currentView === 'admin'
                  ? 'text-white underline underline-offset-4'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-6">
        {/* Brand Title (Serif Italic) */}
        <div
          onClick={() => navigateTo('home')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-8 h-8 bg-[#1A1A1A] text-white flex items-center justify-center font-serif italic text-lg font-bold">
            A
          </div>
          <div>
            <h1 className="text-2xl font-serif italic tracking-tight font-bold text-[#1A1A1A] group-hover:opacity-80 transition-opacity">
              ApexCart
            </h1>
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-black/40 block -mt-1">
              Curated Store
            </span>
          </div>
        </div>

        {/* Search & Categories Navigation */}
        <div className="hidden md:flex items-center gap-3 flex-1 max-w-xl mx-6">
          <div className="relative">
            <button
              onClick={() => setShowCategoryMenu(!showCategoryMenu)}
              className="flex items-center gap-1.5 px-3.5 py-2 border border-black/10 bg-white/50 text-[#1A1A1A] text-[11px] uppercase tracking-widest font-medium hover:bg-white transition-colors cursor-pointer"
            >
              <span>Categories</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-50" />
            </button>

            {showCategoryMenu && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl border border-black/10 py-2 z-50">
                <button
                  onClick={() => {
                    setFilterOptions(prev => ({ ...prev, category: 'All' }));
                    setShowCategoryMenu(false);
                    navigateTo('products');
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-[#1A1A1A] hover:bg-stone-100 transition-colors"
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setFilterOptions(prev => ({ ...prev, category: cat.name }));
                      setShowCategoryMenu(false);
                      navigateTo('products');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Editorial Search Bar */}
          <div ref={searchRef} className="relative flex-1">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search collections..."
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setShowSearchDropdown(true);
                }}
                onFocus={() => setShowSearchDropdown(true)}
                className="w-full pl-9 pr-20 py-2 bg-black/5 focus:bg-white border border-transparent focus:border-black/20 outline-none text-xs text-[#1A1A1A] placeholder-black/40 transition-all"
              />
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-black/40" />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#1A1A1A] hover:bg-black text-white text-[9px] uppercase tracking-widest font-bold px-2.5 py-1 transition-colors cursor-pointer"
              >
                Find
              </button>
            </form>

            {/* Search Autocomplete Overlay */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-black/10 shadow-2xl z-50">
                <div className="p-2 text-[9px] uppercase tracking-[0.2em] font-bold text-black/40 bg-stone-50 border-b border-black/5">
                  Matching Products
                </div>
                <div className="divide-y divide-black/5">
                  {searchResults.map(prod => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        setShowSearchDropdown(false);
                        setSearchQuery('');
                        navigateTo('product-detail', { productId: prod.id });
                      }}
                      className="p-3 hover:bg-stone-50 flex items-center gap-3 cursor-pointer transition-colors"
                    >
                      <img
                        src={prod.images[0]}
                        alt=""
                        className="w-10 h-10 object-cover bg-stone-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#1A1A1A] truncate">
                          {prod.name}
                        </p>
                        <p className="text-[10px] font-serif italic text-stone-600">
                          ${prod.price.toFixed(2)} {prod.isCOD && '• COD Eligible'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-4">
          {/* Wishlist */}
          <button
            onClick={() => navigateTo('account')}
            className="p-2 border border-black/10 hover:border-black transition-colors relative cursor-pointer hidden sm:flex items-center justify-center"
            title="Wishlist"
          >
            <Heart className="w-4 h-4 text-[#1A1A1A]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 px-3.5 py-2 bg-[#1A1A1A] hover:bg-black text-white text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-white" />
            <span>Cart</span>
            <span className="w-4 h-4 flex items-center justify-center bg-white text-black text-[9px] font-bold rounded-full">
              {cartItemCount}
            </span>
          </button>

          {/* User Account */}
          <button
            onClick={() => navigateTo('account')}
            className="w-8 h-8 border border-black/10 hover:border-black flex items-center justify-center transition-colors cursor-pointer"
            title="Account"
          >
            <User className="w-4 h-4 text-[#1A1A1A]" />
          </button>

          {/* Mobile Menu */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 border border-black/10 text-[#1A1A1A] md:hidden cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sub-Navigation Links */}
      <nav className="border-t border-black/5 bg-white/50 hidden md:block">
        <div className="max-w-7xl mx-auto px-8 flex items-center gap-8 py-2.5 text-[11px] uppercase tracking-widest font-medium text-stone-600">
          <button
            onClick={() => navigateTo('home')}
            className={`hover:text-black transition-colors ${
              currentView === 'home' ? 'text-black font-bold underline underline-offset-4' : ''
            }`}
          >
            Home
          </button>
          <button
            onClick={() => {
              setFilterOptions(prev => ({ ...prev, category: 'All' }));
              navigateTo('products');
            }}
            className={`hover:text-black transition-colors ${
              currentView === 'products' ? 'text-black font-bold underline underline-offset-4' : ''
            }`}
          >
            All Collections
          </button>
          <button
            onClick={() => {
              setFilterOptions(prev => ({ ...prev, codOnly: true }));
              navigateTo('products');
            }}
            className="text-stone-900 font-bold hover:underline underline-offset-4 flex items-center gap-1.5"
          >
            <Truck className="w-3.5 h-3.5 text-stone-600" />
            Cash on Delivery Deals
          </button>
          <button
            onClick={() => navigateTo('policy-about')}
            className="hover:text-black transition-colors"
          >
            About Us
          </button>
          <button
            onClick={() => navigateTo('policy-contact')}
            className="hover:text-black transition-colors"
          >
            Contact
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-black/10 p-5 space-y-4 animate-fadeIn">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search collections..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-black/5 text-xs text-[#1A1A1A] outline-none"
            />
            <Search className="w-3.5 h-3.5 text-black/40 absolute left-3 top-2.5" />
          </form>

          <div className="pt-2 divide-y divide-black/5 text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">
            <button
              onClick={() => {
                navigateTo('home');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2.5"
            >
              Home
            </button>
            <button
              onClick={() => {
                navigateTo('products');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2.5"
            >
              All Collections
            </button>
            <button
              onClick={() => {
                setFilterOptions(prev => ({ ...prev, codOnly: true }));
                navigateTo('products');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2.5 flex items-center gap-2"
            >
              <Truck className="w-4 h-4 text-stone-600" />
              <span>Cash on Delivery Zone</span>
            </button>
            <button
              onClick={() => {
                navigateTo('account');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2.5"
            >
              My Account & Orders
            </button>
            <button
              onClick={() => {
                navigateTo('admin');
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-2.5 text-stone-700 font-bold"
            >
              Admin Control Panel
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
