import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Zap,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Tag,
  Star,
  Award
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const HomeView: React.FC = () => {
  const { products, categories, navigateTo, setFilterOptions } = useStore();

  // Hero carousel slides with editorial themes
  const HERO_SLIDES = [
    {
      id: 1,
      title: 'The Poetry of Audio & Form',
      subtitle: 'Precision engineered active noise cancellation in handcrafted aluminum and soft leather.',
      discount: 'EDITORIAL EDITION • 2026',
      badge: 'Cash on Delivery Available',
      cta: 'Explore Audio',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      category: 'Electronics & Audio',
    },
    {
      id: 2,
      title: 'Tactile Elegance & Handcrafted Goods',
      subtitle: 'Full-grain Italian leather, refined brass detailing, and timeless silhouettes.',
      discount: 'NEW SEASON RELEASE',
      badge: 'Complimentary Express Dispatch',
      cta: 'View Leathercraft',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
      category: 'Fashion & Apparel',
    },
    {
      id: 3,
      title: 'Minimalist Living & Coffee Rituals',
      subtitle: 'Barista-grade precision extraction, conical grinding, and microfoam texturing.',
      discount: 'CURATED SELECTION',
      badge: 'Pay Cash When Delivered',
      cta: 'Discover Home',
      image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1200&q=80',
      category: 'Home & Living',
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const dealProducts = products.filter(p => p.discountPercent >= 20).slice(0, 4);

  return (
    <div className="space-y-16 pb-16 bg-[#F9F9F8]">
      {/* Hero Carousel Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-4">
        <div className="relative border border-black/10 overflow-hidden bg-[#1A1A1A] text-white min-h-[440px] md:min-h-[500px] flex items-center shadow-sm">
          <div className="absolute inset-0 z-0">
            <img
              src={HERO_SLIDES[activeSlide].image}
              alt=""
              className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity transition-all duration-700 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/90 to-transparent" />
          </div>

          <div className="relative z-10 p-8 sm:p-12 md:p-16 max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 bg-white/5 text-stone-200 text-[9px] uppercase tracking-[0.25em] font-bold">
              <Truck className="w-3.5 h-3.5 text-stone-400" />
              {HERO_SLIDES[activeSlide].badge}
            </div>

            <span className="block text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400">
              {HERO_SLIDES[activeSlide].discount}
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif italic font-bold tracking-tight leading-tight text-white">
              {HERO_SLIDES[activeSlide].title}
            </h1>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-lg">
              {HERO_SLIDES[activeSlide].subtitle}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={() => {
                  setFilterOptions(prev => ({
                    ...prev,
                    category: HERO_SLIDES[activeSlide].category,
                  }));
                  navigateTo('products');
                }}
                className="bg-white text-black hover:bg-stone-200 font-bold py-3 px-8 text-[10px] uppercase tracking-[0.2em] transition-all flex items-center gap-2 cursor-pointer"
              >
                {HERO_SLIDES[activeSlide].cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  setFilterOptions(prev => ({ ...prev, codOnly: true }));
                  navigateTo('products');
                }}
                className="border border-white/30 hover:border-white text-white font-bold py-3 px-6 text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Browse COD Selection
              </button>
            </div>
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={() =>
              setActiveSlide(prev => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
            }
            className="absolute left-4 z-20 p-2 border border-white/20 bg-black/40 hover:bg-black text-white transition-colors cursor-pointer hidden sm:flex"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveSlide(prev => (prev + 1) % HERO_SLIDES.length)}
            className="absolute right-4 z-20 p-2 border border-white/20 bg-black/40 hover:bg-black text-white transition-colors cursor-pointer hidden sm:flex"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-1 transition-all cursor-pointer ${
                  activeSlide === idx ? 'w-8 bg-white' : 'w-3 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-end justify-between mb-8 border-b border-black/10 pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/40 block mb-1">
              Curated Taxonomy
            </span>
            <h2 className="text-2xl font-serif italic font-bold text-[#1A1A1A]">Shop by Category</h2>
          </div>
          <button
            onClick={() => {
              setFilterOptions(prev => ({ ...prev, category: 'All' }));
              navigateTo('products');
            }}
            className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer"
          >
            View All
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map(cat => (
            <div
              key={cat.id}
              onClick={() => {
                setFilterOptions(prev => ({ ...prev, category: cat.name }));
                navigateTo('products');
              }}
              className="group relative border border-black/10 bg-[#E5E2DE]/40 overflow-hidden cursor-pointer aspect-4/5 flex flex-col justify-end p-5 transition-all duration-300 hover:border-black/30"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/30 to-transparent" />
              <div className="relative z-10 space-y-1">
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-stone-400 block">
                  Category
                </span>
                <h3 className="font-serif italic font-bold text-white text-lg leading-tight">
                  {cat.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cash on Delivery Feature Hero Spotlight Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#1A1A1A] text-white border border-black/10 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 text-stone-300 text-[9px] uppercase tracking-[0.25em] font-bold">
              <Truck className="w-3.5 h-3.5 text-stone-400" />
              Risk-Free Nationwide Logistics
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-white">
              Prefer Cash on Delivery?
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Experience total trust. Order any item online without providing payment details upfront. Inspect your delivery, then hand cash to our courier partner.
            </p>
            <ul className="grid grid-cols-2 gap-2 text-[11px] text-stone-400 pt-2 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-stone-200 shrink-0" />
                No credit card required
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-stone-200 shrink-0" />
                Live SMS parcel tracking
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-stone-200 shrink-0" />
                Inspect before paying
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-stone-200 shrink-0" />
                Dispatch within 24 hours
              </li>
            </ul>
          </div>

          <div className="shrink-0 bg-stone-900 border border-stone-800 p-6 text-center space-y-4 max-w-xs w-full">
            <div className="w-10 h-10 border border-stone-700 bg-stone-800 text-white flex items-center justify-center mx-auto">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-serif italic font-bold text-white text-base">Select COD at Checkout</h3>
            <p className="text-[11px] text-stone-400 leading-relaxed">
              Seamless delivery directly to your door in 2-4 business days.
            </p>
            <button
              onClick={() => {
                setFilterOptions(prev => ({ ...prev, codOnly: true }));
                navigateTo('products');
              }}
              className="w-full bg-white text-black hover:bg-stone-200 font-bold py-2.5 px-4 text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
            >
              Shop COD Collection
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-end justify-between mb-8 border-b border-black/10 pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/40 block mb-1">
              Curated Highlights
            </span>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1A1A1A]" />
              <h2 className="text-2xl font-serif italic font-bold text-[#1A1A1A]">Featured Collection</h2>
            </div>
          </div>
          <button
            onClick={() => navigateTo('products')}
            className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer"
          >
            Explore All
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Flash Discount / Deals Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#1A1A1A] border border-black/10 p-8 sm:p-10 text-white shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-stone-800 pb-6">
            <div>
              <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-stone-400 block mb-1">
                Private Discounts
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif italic font-bold">
                Seasonal Offers & Deals
              </h2>
            </div>
            <div className="flex items-center gap-2 border border-stone-700 bg-stone-900 px-4 py-2 text-[10px] uppercase tracking-widest font-bold text-stone-300">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Use Code <strong>APEX10</strong> for extra 10% OFF</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {dealProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-end justify-between mb-8 border-b border-black/10 pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/40 block mb-1">
              Top Endorsements
            </span>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#1A1A1A]" />
              <h2 className="text-2xl font-serif italic font-bold text-[#1A1A1A]">Best Sellers</h2>
            </div>
          </div>
          <button
            onClick={() => navigateTo('products')}
            className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer"
          >
            Explore Best Sellers
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
