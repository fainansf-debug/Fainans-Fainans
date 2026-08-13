import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Eye, Truck, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist, navigateTo, setQuickViewProduct } = useStore();
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div
      className="group relative bg-white border border-black/10 hover:border-black/30 transition-all duration-300 flex flex-col overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Editorial Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {product.discountPercent > 0 && (
          <span className="bg-[#1A1A1A] text-white text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
            -{product.discountPercent}%
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-[#FF6321] text-white text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
            Best Seller
          </span>
        )}
        {product.isNewArrival && !product.isBestSeller && (
          <span className="bg-stone-800 text-white text-[9px] uppercase tracking-widest font-bold px-2 py-0.5">
            New
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={e => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className="absolute top-2.5 right-2.5 z-10 p-2 bg-white/90 backdrop-blur-md border border-black/10 hover:border-black text-[#1A1A1A] transition-all cursor-pointer"
        title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
      </button>

      {/* Image Gallery Container */}
      <div
        onClick={() => navigateTo('product-detail', { productId: product.id })}
        className="relative aspect-square w-full bg-[#E5E2DE]/50 overflow-hidden cursor-pointer"
      >
        <img
          src={
            isHovered && product.images.length > 1
              ? product.images[1]
              : product.images[0]
          }
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* COD Badge Overlay */}
        {product.isCOD && (
          <div className="absolute bottom-2.5 left-2.5 z-10 bg-[#1A1A1A]/90 text-stone-200 text-[9px] uppercase tracking-widest font-semibold px-2 py-0.5 flex items-center gap-1">
            <Truck className="w-3 h-3 text-stone-300" />
            <span>COD Available</span>
          </div>
        )}

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-0 bottom-2.5 px-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
          <button
            onClick={e => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="bg-[#1A1A1A] text-white text-[9px] uppercase tracking-widest font-bold py-2 px-3 flex items-center gap-1 shadow-md hover:bg-black transition-colors cursor-pointer"
          >
            <Eye className="w-3 h-3" />
            Quick View
          </button>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-[10px] text-stone-500 mb-1">
            <span className="font-bold text-black/60 uppercase tracking-widest">
              {product.brand}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-stone-800 text-stone-800" />
              <span className="font-semibold text-black">{product.rating}</span>
            </div>
          </div>

          <h3
            onClick={() => navigateTo('product-detail', { productId: product.id })}
            className="font-serif italic text-[#1A1A1A] text-base leading-snug line-clamp-2 hover:opacity-75 transition-opacity cursor-pointer mb-2 font-bold"
          >
            {product.name}
          </h3>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-black/5 mt-2 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-bold text-[#1A1A1A]">
                ${product.price.toFixed(2)}
              </span>
              {product.discountPercent > 0 && (
                <span className="text-[11px] text-stone-400 line-through font-normal">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-[9px] uppercase tracking-widest text-stone-500 font-semibold block">In Stock</span>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className={`p-2 flex items-center justify-center transition-all cursor-pointer ${
              product.stock > 0
                ? 'bg-[#1A1A1A] hover:bg-black text-white'
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'
            }`}
            title="Add to Cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
