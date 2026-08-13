import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, Truck, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    deliveryCharges,
    discountAmount,
    finalTotal,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    navigateTo,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;
    const res = applyCouponCode(couponInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  const handleProceedToCheckout = () => {
    onClose();
    navigateTo('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-black"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-black/10 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-black" />
            <h3 className="font-serif italic font-bold text-[#1A1A1A] text-lg">Your Cart</h3>
            <span className="text-[10px] uppercase tracking-widest bg-stone-200 text-black px-2.5 py-0.5 font-bold border border-black/10">
              {cart.reduce((a, b) => a + b.quantity, 0)} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Bar Progress */}
        <div className="px-5 py-3 bg-stone-100 border-b border-black/10">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-stone-800 font-medium flex items-center gap-1.5 text-[11px]">
              <Truck className="w-3.5 h-3.5 text-black shrink-0" />
              {cartSubtotal >= 50 ? (
                <span className="font-bold text-[#1A1A1A] uppercase tracking-wider text-[10px]">Unlocked Complimentary Shipping</span>
              ) : (
                <span>
                  Add <strong>${(50 - cartSubtotal).toFixed(2)}</strong> for Complimentary Delivery
                </span>
              )}
            </span>
            <span className="font-mono font-bold text-[10px] text-black">{Math.min(100, Math.round((cartSubtotal / 50) * 100))}%</span>
          </div>
          <div className="w-full bg-stone-200 h-1.5 overflow-hidden">
            <div
              className="bg-[#1A1A1A] h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (cartSubtotal / 50) * 100)}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-black/5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 bg-stone-100 text-stone-400 flex items-center justify-center mb-4 border border-black/10">
                <ShoppingBag className="w-6 h-6 text-black" />
              </div>
              <h4 className="font-serif italic font-bold text-[#1A1A1A] text-lg mb-1">Your cart is empty</h4>
              <p className="text-xs text-stone-500 max-w-xs mb-6 leading-relaxed">
                Explore our curated collection to discover essential designs.
              </p>
              <button
                onClick={() => {
                  onClose();
                  navigateTo('products');
                }}
                className="bg-[#1A1A1A] hover:bg-black text-white font-bold py-3 px-6 text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="pt-4 first:pt-0 flex gap-3 items-start">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover bg-stone-100 shrink-0 border border-black/10"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-[#1A1A1A] text-xs line-clamp-2 leading-snug">
                    {item.product.name}
                  </h4>
                  <p className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold mt-0.5">
                    ${item.product.price.toFixed(2)} each
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-black/20 bg-stone-50">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-[#1A1A1A] hover:bg-stone-200 text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-2.5 text-xs font-bold text-[#1A1A1A]">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-[#1A1A1A] hover:bg-stone-200 text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-bold text-xs text-[#1A1A1A]">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-stone-400 hover:text-black p-1 transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer / Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-black/10 bg-stone-50 space-y-3">
            {/* Coupon Code Section */}
            <div className="bg-white p-3 border border-black/10">
              {appliedCoupon ? (
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon "{appliedCoupon.code}" Applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-stone-600 hover:text-black font-bold text-[10px] uppercase tracking-wider"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. APEX10)"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-stone-50 border border-black/10 text-xs text-[#1A1A1A] uppercase focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#1A1A1A] hover:bg-black text-white font-bold text-[10px] uppercase tracking-widest px-4 py-1.5 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-[10px] text-stone-600 mt-1 font-semibold">{couponError}</p>}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-stone-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#1A1A1A]">${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Delivery</span>
                <span className="font-bold text-[#1A1A1A]">
                  {deliveryCharges === 0 ? (
                    <span className="text-black font-bold text-[10px] uppercase tracking-wider">COMPLIMENTARY</span>
                  ) : (
                    `$${deliveryCharges.toFixed(2)}`
                  )}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-black font-bold">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-serif italic font-bold text-[#1A1A1A] pt-2 border-t border-black/10">
                <span>Total Amount</span>
                <span className="text-base font-sans not-italic font-bold">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Cash on Delivery Notice Banner */}
            <div className="p-2.5 bg-white border border-black/10 flex items-center gap-2 text-[10px] uppercase tracking-wider text-stone-700 font-bold">
              <Truck className="w-3.5 h-3.5 text-black shrink-0" />
              <span>Cash on Delivery Available at Checkout</span>
            </div>

            {/* Proceed CTA */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-[#1A1A1A] hover:bg-black text-white font-bold py-3.5 px-4 text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
