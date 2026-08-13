import React from 'react';
import { Truck, ShieldCheck, Clock, Headphones, CreditCard, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <footer className="bg-[#1A1A1A] text-stone-300 pt-16 pb-12 border-t border-black/10 mt-20">
      {/* Value Proposition Badges */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-12 border-b border-stone-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4 p-5 bg-stone-900/60 border border-stone-800">
            <div className="w-10 h-10 bg-white/10 text-white flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">Cash on Delivery</h4>
              <p className="text-[11px] text-stone-400">Pay when your parcel arrives safely</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-stone-900/60 border border-stone-800">
            <div className="w-10 h-10 bg-white/10 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">100% Authentic</h4>
              <p className="text-[11px] text-stone-400">Sourced from verified houses</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-stone-900/60 border border-stone-800">
            <div className="w-10 h-10 bg-white/10 text-white flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">Fast Dispatch</h4>
              <p className="text-[11px] text-stone-400">Ships within 24 hours</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-stone-900/60 border border-stone-800">
            <div className="w-10 h-10 bg-white/10 text-white flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">24/7 Support</h4>
              <p className="text-[11px] text-stone-400">Dedicated concierge assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Main Links */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif italic font-bold tracking-tight text-white">
              ApexCart
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-stone-400 block ml-2">
              Collective
            </span>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Curated selection of high-quality electronics, lifestyle essentials, home goods, and apparel with reliable Cash on Delivery nationwide.
          </p>

          <div className="flex gap-4 text-[9px] uppercase tracking-[0.2em] font-bold text-stone-400 pt-2">
            <span>IG</span>
            <span>TW</span>
            <span>PT</span>
            <span>FB</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-4">
            Collections
          </h4>
          <ul className="space-y-2 text-xs text-stone-300">
            <li>
              <button
                onClick={() => navigateTo('home')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('products')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                All Collections
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('account')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                My Account
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('admin')}
                className="hover:text-white text-stone-400 transition-colors cursor-pointer"
              >
                Admin Control
              </button>
            </li>
          </ul>
        </div>

        {/* Support & Policies */}
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-4">
            Information
          </h4>
          <ul className="space-y-2 text-xs text-stone-300">
            <li>
              <button
                onClick={() => navigateTo('policy-about')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('policy-contact')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Contact
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('policy-privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                onClick={() => navigateTo('policy-terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms & Conditions
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-4">
            Newsletter
          </h4>
          <p className="text-xs text-stone-400 mb-3">
            Subscribe for private releases, editorial notes, and COD offers.
          </p>
          <form
            onSubmit={e => {
              e.preventDefault();
              alert('Thank you for subscribing to ApexCart!');
            }}
            className="space-y-2"
          >
            <input
              type="email"
              placeholder="Enter email address..."
              required
              className="w-full px-3 py-2 bg-stone-900 border border-stone-800 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-stone-500"
            />
            <button
              type="submit"
              className="w-full bg-white text-black hover:bg-stone-200 font-bold py-2 text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 border-t border-stone-800 text-[10px] uppercase tracking-widest text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 APEXCART COLLECTIVE LTD.</p>
        <div className="flex items-center gap-3">
          <span className="text-stone-300">Cash on Delivery Guaranteed</span>
          <span>•</span>
          <span className="text-stone-400">Secure Checkout</span>
        </div>
      </div>
    </footer>
  );
};
