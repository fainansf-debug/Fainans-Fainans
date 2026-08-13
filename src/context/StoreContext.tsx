import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  Category,
  CartItem,
  Order,
  OrderStatus,
  UserProfile,
  Address,
  Coupon,
  FilterOptions,
  PaymentMethod,
  Review
} from '../types';
import {
  MOCK_PRODUCTS,
  MOCK_CATEGORIES,
  MOCK_ORDERS,
  MOCK_USER,
  MOCK_COUPONS,
  MOCK_REVIEWS
} from '../data/mockData';

export type AppView =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'account'
  | 'admin'
  | 'policy-about'
  | 'policy-contact'
  | 'policy-privacy'
  | 'policy-terms';

interface Toast {
  id: string;
  text: string;
  type: 'success' | 'info' | 'error';
}

interface StoreContextType {
  products: Product[];
  categories: Category[];
  orders: Order[];
  user: UserProfile;
  cart: CartItem[];
  wishlist: string[];
  appliedCoupon: Coupon | null;
  reviews: Review[];
  
  // Navigation & View State
  currentView: AppView;
  selectedProductId: string | null;
  selectedOrderId: string | null;
  policyTab?: string;
  
  // Filters
  filterOptions: FilterOptions;
  setFilterOptions: React.Dispatch<React.SetStateAction<FilterOptions>>;
  resetFilters: () => void;
  
  // Toast
  toast: Toast | null;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  deliveryCharges: number;
  discountAmount: number;
  finalTotal: number;
  
  // Coupon Actions
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  // Wishlist Action
  toggleWishlist: (productId: string) => void;
  
  // Navigation helper
  navigateTo: (view: AppView, params?: { productId?: string; orderId?: string; policyTab?: string }) => void;
  
  // Order Actions
  placeOrder: (
    customerInfo: { fullName: string; email: string; mobile: string },
    deliveryAddress: Address,
    paymentMethod: PaymentMethod
  ) => Order;
  cancelOrder: (orderId: string) => void;
  
  // Admin Actions
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'slug'>) => void;
  editProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (category: Omit<Category, 'id' | 'slug'>) => void;
  deleteCategory: (categoryId: string) => void;
  
  // User Actions
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (addressId: string) => void;
  addReview: (productId: string, rating: number, comment: string, userName: string) => void;
  
  // Quick View Modal
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'apexcart_products_v1',
  CATEGORIES: 'apexcart_categories_v1',
  ORDERS: 'apexcart_orders_v1',
  CART: 'apexcart_cart_v1',
  USER: 'apexcart_user_v1',
  WISHLIST: 'apexcart_wishlist_v1',
  REVIEWS: 'apexcart_reviews_v1',
};

const DEFAULT_FILTERS: FilterOptions = {
  searchQuery: '',
  category: 'All',
  brand: 'All',
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,
  inStockOnly: false,
  codOnly: false,
  sortBy: 'popularity',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // LocalStorage initializations
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return saved ? JSON.parse(saved) : MOCK_CATEGORIES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return saved ? JSON.parse(saved) : MOCK_ORDERS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : MOCK_USER;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
    return saved ? JSON.parse(saved) : ['prod-1', 'prod-3'];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : MOCK_REVIEWS;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Navigation State
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [policyTab, setPolicyTab] = useState<string>('about');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Filter state
  const [filterOptions, setFilterOptions] = useState<FilterOptions>(DEFAULT_FILTERS);

  // Toast notification
  const [toast, setToast] = useState<Toast | null>(null);

  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToast({ id, text, type });
    setTimeout(() => {
      setToast(prev => (prev?.id === id ? null : prev));
    }, 3500);
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  // Cart calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Delivery charges: Free over $50, else $5.00 (or $0 if empty)
  const deliveryCharges = cart.length === 0 ? 0 : cartSubtotal >= 50 ? 0 : 5.0;

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent > 0) {
      discountAmount = (cartSubtotal * appliedCoupon.discountPercent) / 100;
      if (appliedCoupon.maxDiscount > 0) {
        discountAmount = Math.min(discountAmount, appliedCoupon.maxDiscount);
      }
    }
  }

  const finalTotal = Math.max(0, cartSubtotal + deliveryCharges - discountAmount);

  // Actions
  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
      );
      if (existingIndex > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex].quantity = Math.min(newQty, product.stock);
        return updated;
      } else {
        return [...prevCart, { product, quantity, selectedColor: color, selectedSize: size }];
      }
    });
    showToast(`Added "${product.name}" to shopping cart!`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast('Item removed from cart.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCouponCode = (code: string) => {
    const cleaned = code.trim().toUpperCase();
    const found = MOCK_COUPONS.find(c => c.code === cleaned);
    if (!found) {
      return { success: false, message: 'Invalid coupon code.' };
    }
    if (cartSubtotal < found.minOrderValue) {
      return {
        success: false,
        message: `Coupon "${cleaned}" requires a minimum subtotal of $${found.minOrderValue.toFixed(2)}.`,
      };
    }
    setAppliedCoupon(found);
    showToast(`Coupon "${found.code}" applied successfully!`, 'success');
    return { success: true, message: `Coupon ${found.code} applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed.', 'info');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added to wishlist!', 'success');
        return [...prev, productId];
      }
    });
  };

  const resetFilters = () => {
    setFilterOptions(DEFAULT_FILTERS);
  };

  const navigateTo = (
    view: AppView,
    params?: { productId?: string; orderId?: string; policyTab?: string }
  ) => {
    setCurrentView(view);
    if (params?.productId) setSelectedProductId(params.productId);
    if (params?.orderId) setSelectedOrderId(params.orderId);
    if (params?.policyTab) setPolicyTab(params.policyTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeOrder = (
    customerInfo: { fullName: string; email: string; mobile: string },
    deliveryAddress: Address,
    paymentMethod: PaymentMethod
  ): Order => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const newOrderId = `ORD-${randomNum}`;

    // Calculate delivery date 3 days from now
    const deliveryDateObj = new Date();
    deliveryDateObj.setDate(deliveryDateObj.getDate() + 3);
    const estDeliveryDate = deliveryDateObj.toISOString().split('T')[0];

    const newOrder: Order = {
      id: newOrderId,
      createdAt: new Date().toISOString(),
      customerInfo,
      deliveryAddress,
      items: cart.map(item => ({
        product: item.product,
        quantity: item.quantity,
        priceAtPurchase: item.product.price,
      })),
      subtotal: cartSubtotal,
      deliveryCharges,
      discountAmount,
      totalAmount: finalTotal,
      paymentMethod,
      status: 'Pending',
      statusHistory: [
        {
          status: 'Pending',
          timestamp: new Date().toISOString(),
          note: paymentMethod === 'cod' ? 'Order placed with Cash on Delivery option.' : 'Order placed and payment processed.',
        },
      ],
      estimatedDeliveryDate: estDeliveryDate,
      trackingNumber: `TRK-${Math.floor(100000000 + Math.random() * 900000000)}`,
      couponCode: appliedCoupon?.code,
    };

    // Update Product stocks
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        const cartItem = cart.find(c => c.product.id === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      });
    });

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setSelectedOrderId(newOrderId);
    setCurrentView('order-confirmation');
    showToast(`Order ${newOrderId} placed successfully!`, 'success');
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev =>
      prev.map(ord => {
        if (ord.id === orderId) {
          const updatedHistory = [
            ...ord.statusHistory,
            { status: 'Cancelled' as OrderStatus, timestamp: new Date().toISOString(), note: 'Cancelled by customer' },
          ];
          return { ...ord, status: 'Cancelled', statusHistory: updatedHistory };
        }
        return ord;
      })
    );
    showToast(`Order ${orderId} has been cancelled.`, 'info');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, note?: string) => {
    setOrders(prev =>
      prev.map(ord => {
        if (ord.id === orderId) {
          const updatedHistory = [
            ...ord.statusHistory,
            { status, timestamp: new Date().toISOString(), note: note || `Order status updated to ${status}` },
          ];
          return { ...ord, status, statusHistory: updatedHistory };
        }
        return ord;
      })
    );
    showToast(`Order ${orderId} status set to ${status}`, 'success');
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'slug'>) => {
    const id = `prod-${Date.now()}`;
    const slug = productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newProduct: Product = {
      ...productData,
      id,
      slug,
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`Product "${productData.name}" added successfully!`, 'success');
  };

  const editProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p)));
    showToast(`Product "${updatedProduct.name}" updated!`, 'success');
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product deleted.', 'info');
  };

  const addCategory = (categoryData: Omit<Category, 'id' | 'slug'>) => {
    const id = `cat-${Date.now()}`;
    const slug = categoryData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setCategories(prev => [...prev, { ...categoryData, id, slug }]);
    showToast(`Category "${categoryData.name}" added!`, 'success');
  };

  const deleteCategory = (categoryId: string) => {
    setCategories(prev => prev.filter(c => c.id !== categoryId));
    showToast('Category deleted.', 'info');
  };

  const addAddress = (addressData: Omit<Address, 'id'>) => {
    const id = `addr-${Date.now()}`;
    const newAddress: Address = { ...addressData, id };
    setUser(prev => ({
      ...prev,
      addresses: [...prev.addresses, newAddress],
    }));
    showToast('Delivery address saved!', 'success');
  };

  const deleteAddress = (addressId: string) => {
    setUser(prev => ({
      ...prev,
      addresses: prev.addresses.filter(a => a.id !== addressId),
    }));
    showToast('Address removed.', 'info');
  };

  const addReview = (productId: string, rating: number, comment: string, userName: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
    };
    setReviews(prev => [newReview, ...prev]);

    // Update rating score on product
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const prodReviews = [...reviews.filter(r => r.productId === productId), newReview];
          const avgRating = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
          return {
            ...p,
            rating: Number(avgRating.toFixed(1)),
            reviewCount: prodReviews.length,
          };
        }
        return p;
      })
    );
    showToast('Thank you for submitting your review!', 'success');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        orders,
        user,
        cart,
        wishlist,
        appliedCoupon,
        reviews,
        currentView,
        selectedProductId,
        selectedOrderId,
        policyTab,
        filterOptions,
        setFilterOptions,
        resetFilters,
        toast,
        showToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        deliveryCharges,
        discountAmount,
        finalTotal,
        applyCouponCode,
        removeCoupon,
        toggleWishlist,
        navigateTo,
        placeOrder,
        cancelOrder,
        updateOrderStatus,
        addProduct,
        editProduct,
        deleteProduct,
        addCategory,
        deleteCategory,
        addAddress,
        deleteAddress,
        addReview,
        quickViewProduct,
        setQuickViewProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
