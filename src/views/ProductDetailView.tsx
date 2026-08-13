import React, { useState } from 'react';
import {
  Star,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Heart,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  ThumbsUp,
  MessageSquarePlus,
  Share2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailView: React.FC = () => {
  const {
    products,
    selectedProductId,
    addToCart,
    navigateTo,
    reviews,
    addReview,
    toggleWishlist,
    wishlist,
  } = useStore();

  const product = products.find(p => p.id === selectedProductId) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeCheckResult, setPincodeCheckResult] = useState<string | null>(null);

  // Review submission state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewerName, setReviewerName] = useState('');

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const productReviews = reviews.filter(r => r.productId === product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length >= 4) {
      setPincodeCheckResult(
        `COD & Express Delivery available for PIN/ZIP ${pincode}! Estimated arrival in 2-3 business days.`
      );
    } else {
      setPincodeCheckResult('Please enter a valid PIN/ZIP code.');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !reviewerName.trim()) return;
    addReview(product.id, newRating, newComment, reviewerName);
    setNewComment('');
    setReviewerName('');
    setShowReviewForm(false);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigateTo('checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-12 bg-[#F9F9F8]">
      {/* Breadcrumb Navigation */}
      <nav className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 flex items-center gap-2">
        <button onClick={() => navigateTo('home')} className="hover:text-black">
          Index
        </button>
        <span>/</span>
        <button
          onClick={() => navigateTo('products')}
          className="hover:text-black"
        >
          {product.category}
        </button>
        <span>/</span>
        <span className="text-[#1A1A1A] font-bold truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 sm:p-10 border border-black/10">
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden bg-stone-100 border border-black/10 group">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-[#1A1A1A] text-white font-bold text-[9px] uppercase tracking-[0.2em] px-3 py-1">
                -{product.discountPercent}% OFF
              </span>
            )}
            {product.isCOD && (
              <span className="absolute bottom-4 left-4 bg-[#1A1A1A]/90 text-stone-200 font-bold text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 flex items-center gap-1.5 border border-white/20">
                <Truck className="w-3.5 h-3.5 text-stone-300" />
                Cash on Delivery Available
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 overflow-hidden border shrink-0 cursor-pointer transition-all ${
                    activeImageIndex === idx
                      ? 'border-black opacity-100'
                      : 'border-black/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Purchase Controls */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-500">
                {product.brand}
              </span>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-2 border transition-all cursor-pointer ${
                  isWishlisted
                    ? 'border-black bg-black text-white'
                    : 'border-black/10 hover:border-black text-black'
                }`}
                title={isWishlisted ? 'Saved' : 'Save Item'}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif italic font-bold text-[#1A1A1A] tracking-tight leading-snug">
              {product.name}
            </h1>

            {/* Rating & Review Counter */}
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-stone-100 border border-black/10 px-2.5 py-1">
                <Star className="w-3.5 h-3.5 fill-black text-black mr-1" />
                <span className="text-xs font-bold text-[#1A1A1A]">{product.rating}</span>
              </div>
              <span className="text-xs text-stone-500 font-medium">
                ({product.reviewCount} Verified Customer Evaluations)
              </span>
            </div>

            {/* Price Box */}
            <div className="p-5 bg-stone-50 border border-black/10 space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#1A1A1A]">
                  ${product.price.toFixed(2)}
                </span>
                {product.discountPercent > 0 && (
                  <>
                    <span className="text-base text-stone-400 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black border border-black/20 px-2 py-0.5">
                      Save ${(product.originalPrice - product.price).toFixed(2)} ({product.discountPercent}%)
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-stone-500">Inclusive of all local taxes & complimentary standard dispatch above $50.</p>
            </div>

            {/* Cash on Delivery Highlighted Banner */}
            <div className="p-4 bg-[#1A1A1A] text-white border border-black/10 flex items-start gap-3">
              <div className="w-9 h-9 border border-white/20 bg-stone-900 text-white flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif italic font-bold text-white text-sm">Cash on Delivery Available</h4>
                <p className="text-xs text-stone-300 leading-snug mt-0.5">
                  Order without upfront online payment. Inspect parcel upon courier arrival, then pay in cash.
                </p>
              </div>
            </div>

            {/* Delivery Pincode Checker */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block">
                Verify Courier Logistics & COD Eligibility:
              </label>
              <form onSubmit={handlePincodeCheck} className="flex gap-2 max-w-xs">
                <div className="relative flex-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Enter PIN / ZIP"
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#1A1A1A] hover:bg-black text-white font-bold text-[10px] uppercase tracking-widest px-4 py-2 transition-colors cursor-pointer"
                >
                  Check
                </button>
              </form>
              {pincodeCheckResult && (
                <p className="text-xs font-medium text-stone-800 bg-stone-100 p-2.5 border border-black/10">
                  {pincodeCheckResult}
                </p>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-stone-600">Quantity:</span>
              <div className="flex items-center border border-black/20 bg-stone-50">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-stone-600 hover:bg-stone-200 cursor-pointer font-bold text-xs"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-[#1A1A1A]">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="px-3 py-1.5 text-stone-600 hover:bg-stone-200 cursor-pointer font-bold text-xs"
                >
                  +
                </button>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-stone-500">
                In Stock ({product.stock} units)
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-4 border-t border-black/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                className="bg-white hover:bg-stone-100 text-[#1A1A1A] font-bold py-3.5 px-6 border border-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="bg-[#1A1A1A] hover:bg-black text-white font-bold py-3.5 px-6 border border-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Buy Now with COD
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Description Section */}
      <div className="bg-white p-6 sm:p-10 border border-black/10 space-y-8">
        <div>
          <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A] mb-3">Product Overview</h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-4xl">
            {product.description}
          </p>
        </div>

        <div>
          <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A] mb-4">Technical Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between p-3 bg-stone-50 border border-black/10 text-xs"
              >
                <span className="font-medium text-stone-600">{key}</span>
                <span className="font-bold text-[#1A1A1A]">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Reviews & Ratings */}
      <div className="bg-white p-6 sm:p-10 border border-black/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A]">Customer Evaluations</h3>
            <p className="text-xs text-stone-500">Real feedback from verified purchasers</p>
          </div>
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="bg-[#1A1A1A] text-white font-bold px-4 py-2 text-[10px] uppercase tracking-widest flex items-center gap-1.5 cursor-pointer w-fit"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            Write a Review
          </button>
        </div>

        {/* Review Form Drawer */}
        {showReviewForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="p-6 bg-stone-50 border border-black/10 space-y-4 max-w-2xl"
          >
            <h4 className="font-serif italic font-bold text-[#1A1A1A] text-base">Write Your Review</h4>

            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Michael Smith"
                value={reviewerName}
                onChange={e => setReviewerName(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-black/10 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= newRating ? 'fill-black text-black' : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Comment</label>
              <textarea
                required
                rows={3}
                placeholder="Share your experience with this item..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-black/10 text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-[#1A1A1A] text-white font-bold py-2.5 px-6 text-[10px] uppercase tracking-widest cursor-pointer"
            >
              Submit Review
            </button>
          </form>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {productReviews.length === 0 ? (
            <p className="text-xs text-stone-500 italic">No reviews yet. Be the first to evaluate this item!</p>
          ) : (
            productReviews.map(rev => (
              <div key={rev.id} className="p-4 bg-stone-50 border border-black/10 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A1A1A] text-xs">{rev.userName}</span>
                    {rev.verifiedPurchase && (
                      <span className="bg-stone-200 text-[#1A1A1A] text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-black" />
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-stone-400">{rev.date}</span>
                </div>

                <div className="flex text-black">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? 'fill-black' : 'text-stone-300'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs text-stone-700 leading-relaxed">{rev.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6">
          <h3 className="text-xl font-serif italic font-bold text-[#1A1A1A]">Related Selections</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
