import React, { useState } from 'react';
import {
  DollarSign,
  ShoppingBag,
  Truck,
  AlertCircle,
  Plus,
  Trash2,
  Edit2,
  Search,
  Filter,
  CheckCircle,
  Clock,
  LayoutGrid,
  TrendingUp,
  Package,
  Layers,
  X,
  Eye
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, OrderStatus, Category } from '../types';

export const AdminDashboardView: React.FC = () => {
  const {
    products,
    categories,
    orders,
    addProduct,
    editProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    updateOrderStatus,
    navigateTo,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'categories' | 'analytics'>(
    'products'
  );

  // Filters & Search State
  const [productSearch, setProductSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');
  const [codOnlyOrdersFilter, setCodOnlyOrdersFilter] = useState(false);

  // Add/Edit Product Modal State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: 99.99,
    originalPrice: 120.00,
    discountPercent: 15,
    category: categories[0]?.name || 'Electronics & Audio',
    brand: 'ApexTech',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    ],
    rating: 4.8,
    reviewCount: 12,
    stock: 25,
    isCOD: true,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    specifications: { Warranty: '1 Year' },
    tags: ['admin-added'],
  });

  // Add Category Modal
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  // Selected Order for Modal View
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  // Metrics calculations
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalOrdersCount = orders.length;
  const codOrdersCount = orders.filter(o => o.paymentMethod === 'cod').length;
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;
  const lowStockCount = products.filter(p => p.stock <= 10).length;

  const handleOpenNewProductModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      description: '',
      price: 99.99,
      originalPrice: 120.00,
      discountPercent: 15,
      category: categories[0]?.name || 'Electronics & Audio',
      brand: 'ApexTech',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      ],
      rating: 4.8,
      reviewCount: 1,
      stock: 20,
      isCOD: true,
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      specifications: { Warranty: '1 Year' },
      tags: ['new'],
    });
    setShowProductModal(true);
  };

  const handleEditProductClick = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({ ...prod });
    setShowProductModal(true);
  };

  const handleProductFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim()) return;

    if (editingProduct) {
      editProduct({ ...editingProduct, ...productForm });
    } else {
      addProduct(productForm);
    }
    setShowProductModal(false);
  };

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategory({
      name: newCatName.trim(),
      icon: 'Tag',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    });
    setNewCatName('');
    setShowCatModal(false);
  };

  // Filtered Products for Admin Table
  const filteredAdminProducts = products.filter(
    p =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.brand.toLowerCase().includes(productSearch.toLowerCase())
  );

  // Filtered Orders for Admin Table
  const filteredAdminOrders = orders.filter(ord => {
    if (orderStatusFilter !== 'All' && ord.status !== orderStatusFilter) return false;
    if (codOnlyOrdersFilter && ord.paymentMethod !== 'cod') return false;
    return true;
  });

  const ORDER_STATUS_OPTIONS: OrderStatus[] = [
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8 bg-[#F9F9F8]">
      {/* Admin Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#1A1A1A] text-white font-bold text-[9px] uppercase tracking-widest px-2.5 py-1">
              Store Manager
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] tracking-tight">
              Catalogue & Fulfilment Control
            </h1>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Manage inventory, update Cash on Delivery orders, edit categories, and review performance.
          </p>
        </div>

        <button
          onClick={() => navigateTo('home')}
          className="bg-white hover:bg-stone-100 text-[#1A1A1A] border border-black font-bold px-5 py-2.5 text-[10px] uppercase tracking-widest transition-colors cursor-pointer w-fit"
        >
          Customer Storefront
        </button>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 border border-black/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500">Gross Sales</span>
            <DollarSign className="w-4 h-4 text-black" />
          </div>
          <p className="text-2xl font-serif italic font-bold text-[#1A1A1A]">${totalRevenue.toFixed(2)}</p>
          <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold">Fulfilled orders</span>
        </div>

        <div className="bg-white p-5 border border-black/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500">Orders Total</span>
            <ShoppingBag className="w-4 h-4 text-black" />
          </div>
          <p className="text-2xl font-serif italic font-bold text-[#1A1A1A]">{totalOrdersCount}</p>
          <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold">Lifetime count</span>
        </div>

        <div className="bg-stone-50 p-5 border border-black/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">COD Orders</span>
            <Truck className="w-4 h-4 text-black" />
          </div>
          <p className="text-2xl font-serif italic font-bold text-[#1A1A1A]">{codOrdersCount}</p>
          <span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold">Cash on delivery</span>
        </div>

        <div className="bg-stone-50 p-5 border border-black/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Pending Action</span>
            <Clock className="w-4 h-4 text-black" />
          </div>
          <p className="text-2xl font-serif italic font-bold text-[#1A1A1A]">{pendingOrdersCount}</p>
          <span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold">Needs dispatch</span>
        </div>

        <div className="bg-stone-100 p-5 border border-black/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Low Stock</span>
            <AlertCircle className="w-4 h-4 text-black" />
          </div>
          <p className="text-2xl font-serif italic font-bold text-[#1A1A1A]">{lowStockCount}</p>
          <span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold">Under 10 remaining</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-black/10 gap-8 text-[11px] uppercase tracking-widest font-bold">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'products'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <Package className="w-4 h-4" />
          Catalogue ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'orders'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <Truck className="w-4 h-4" />
          Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'categories'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          Categories ({categories.length})
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'analytics'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Analytics
        </button>
      </div>

      {/* TAB 1: PRODUCTS MANAGER */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search products by title, category, or brand..."
                value={productSearch}
                onChange={e => setProductSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-black/10 text-xs focus:outline-none"
              />
            </div>

            <button
              onClick={handleOpenNewProductModal}
              className="bg-[#1A1A1A] hover:bg-black text-white font-bold px-5 py-2.5 text-[10px] uppercase tracking-widest flex items-center gap-2 cursor-pointer w-fit"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </button>
          </div>

          <div className="bg-white border border-black/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-stone-50 border-b border-black/10 uppercase font-bold text-[9px] tracking-widest text-stone-500">
                  <tr>
                    <th className="p-4">Product Info</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price / Discount</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">COD Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {filteredAdminProducts.map(prod => (
                    <tr key={prod.id} className="hover:bg-stone-50/80 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={prod.images[0]}
                            alt=""
                            className="w-12 h-12 object-cover bg-stone-100 border border-black/10 shrink-0"
                          />
                          <div>
                            <p className="font-bold text-[#1A1A1A]">{prod.name}</p>
                            <p className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">{prod.brand}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 font-medium">{prod.category}</td>

                      <td className="p-4">
                        <div className="font-bold text-[#1A1A1A]">${prod.price.toFixed(2)}</div>
                        {prod.discountPercent > 0 && (
                          <div className="text-[9px] text-stone-500 font-bold uppercase tracking-wider">
                            -{prod.discountPercent}% (${prod.originalPrice.toFixed(2)})
                          </div>
                        )}
                      </td>

                      <td className="p-4">
                        <span
                          className={`font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                            prod.stock <= 10
                              ? 'bg-stone-200 text-stone-900 border-black/20'
                              : 'bg-stone-50 text-stone-700 border-black/10'
                          }`}
                        >
                          {prod.stock} left
                        </span>
                      </td>

                      <td className="p-4">
                        {prod.isCOD ? (
                          <span className="text-black bg-stone-100 border border-black/10 px-2 py-0.5 font-bold text-[9px] uppercase tracking-wider">
                            COD Eligible
                          </span>
                        ) : (
                          <span className="text-stone-400 text-[9px] uppercase tracking-wider">Prepaid Only</span>
                        )}
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditProductClick(prod)}
                            className="p-2 border border-black/10 hover:border-black text-stone-700 hover:text-black transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteProduct(prod.id)}
                            className="p-2 border border-black/10 hover:border-black text-stone-700 hover:text-black transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGER */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 border border-black/10">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-widest font-bold text-stone-600">Filter Status:</span>
              <select
                value={orderStatusFilter}
                onChange={e => setOrderStatusFilter(e.target.value)}
                className="px-3 py-1.5 bg-stone-50 border border-black/10 text-xs font-semibold focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {ORDER_STATUS_OPTIONS.map(st => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] bg-stone-100 px-3 py-1.5 border border-black/10 cursor-pointer">
              <input
                type="checkbox"
                checked={codOnlyOrdersFilter}
                onChange={e => setCodOnlyOrdersFilter(e.target.checked)}
                className="accent-black"
              />
              <Truck className="w-3.5 h-3.5 text-black" />
              COD Orders Only
            </label>
          </div>

          <div className="bg-white border border-black/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-stone-50 border-b border-black/10 uppercase font-bold text-[9px] tracking-widest text-stone-500">
                  <tr>
                    <th className="p-4">Order Ref & Date</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Payment Method</th>
                    <th className="p-4">Total Amount</th>
                    <th className="p-4">Update Status</th>
                    <th className="p-4 text-right">Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {filteredAdminOrders.map(ord => (
                    <tr key={ord.id} className="hover:bg-stone-50/80 transition-colors">
                      <td className="p-4">
                        <span className="font-mono font-bold text-[#1A1A1A] block">{ord.id}</span>
                        <span className="text-[10px] text-stone-400 uppercase tracking-wider">
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      <td className="p-4">
                        <p className="font-bold text-[#1A1A1A]">{ord.customerInfo.fullName}</p>
                        <p className="text-[10px] text-stone-400">{ord.customerInfo.mobile}</p>
                      </td>

                      <td className="p-4">
                        <span className="font-bold uppercase text-[9px] tracking-wider bg-stone-100 text-[#1A1A1A] px-2.5 py-1 border border-black/10">
                          {ord.paymentMethod === 'cod' ? 'Cash on Delivery' : ord.paymentMethod}
                        </span>
                      </td>

                      <td className="p-4 font-bold text-[#1A1A1A]">${ord.totalAmount.toFixed(2)}</td>

                      <td className="p-4">
                        <select
                          value={ord.status}
                          onChange={e =>
                            updateOrderStatus(ord.id, e.target.value as OrderStatus)
                          }
                          className="px-3 py-1.5 bg-stone-50 border border-black/10 text-xs font-bold text-[#1A1A1A] focus:outline-none cursor-pointer"
                        >
                          {ORDER_STATUS_OPTIONS.map(st => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="p-4 text-right">
                        <button
                          onClick={() => setSelectedOrder(ord)}
                          className="p-2 border border-black/10 hover:border-black text-[#1A1A1A] transition-colors cursor-pointer"
                          title="View Invoice Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CATEGORIES MANAGER */}
      {activeTab === 'categories' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm">Product Categories</h3>
            <button
              onClick={() => setShowCatModal(true)}
              className="bg-[#1A1A1A] hover:bg-black text-white font-bold px-4 py-2 text-[10px] uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Category
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map(cat => (
              <div
                key={cat.id}
                className="bg-white p-4 border border-black/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={cat.image}
                    alt=""
                    className="w-12 h-12 object-cover bg-stone-100 border border-black/10 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-[#1A1A1A] text-xs">{cat.name}</h4>
                    <p className="text-[10px] text-stone-400 font-mono">ID: {cat.id}</p>
                  </div>
                </div>

                <button
                  onClick={() => deleteCategory(cat.id)}
                  className="p-2 text-stone-400 hover:text-black cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SALES STATS */}
      {activeTab === 'analytics' && (
        <div className="bg-white p-8 border border-black/10 space-y-6">
          <h3 className="font-serif italic font-bold text-[#1A1A1A] text-lg">Sales & Inventory Analytics</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-stone-50 border border-black/10 space-y-3">
              <h4 className="font-serif italic font-bold text-[#1A1A1A] text-sm">Payment Method Distribution</h4>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1 font-bold text-[10px] uppercase tracking-wider">
                    <span>Cash on Delivery (COD)</span>
                    <span>
                      {Math.round((codOrdersCount / Math.max(1, totalOrdersCount)) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-stone-200 h-1.5 overflow-hidden">
                    <div
                      className="bg-black h-full"
                      style={{
                        width: `${Math.round(
                          (codOrdersCount / Math.max(1, totalOrdersCount)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 font-bold text-[10px] uppercase tracking-wider">
                    <span>Prepaid Card / Online</span>
                    <span>
                      {100 - Math.round((codOrdersCount / Math.max(1, totalOrdersCount)) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-stone-200 h-1.5 overflow-hidden">
                    <div
                      className="bg-stone-500 h-full"
                      style={{
                        width: `${
                          100 -
                          Math.round((codOrdersCount / Math.max(1, totalOrdersCount)) * 100)
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-stone-50 border border-black/10 space-y-3">
              <h4 className="font-serif italic font-bold text-[#1A1A1A] text-sm">Category Stock Summary</h4>
              <div className="space-y-2 text-xs">
                {categories.map(cat => {
                  const catProducts = products.filter(p => p.category === cat.name);
                  const totalStock = catProducts.reduce((sum, p) => sum + p.stock, 0);
                  return (
                    <div key={cat.id} className="flex justify-between border-b border-black/10 pb-1">
                      <span className="text-stone-600 font-medium">{cat.name}</span>
                      <span className="font-bold text-[#1A1A1A]">{totalStock} units</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Add/Edit Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <form
            onSubmit={handleProductFormSubmit}
            className="bg-white p-6 sm:p-8 max-w-xl w-full border border-black shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-lg">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="p-1 text-stone-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                Product Title *
              </label>
              <input
                type="text"
                required
                value={productForm.name}
                onChange={e => setProductForm(p => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Brand</label>
                <input
                  type="text"
                  value={productForm.brand}
                  onChange={e => setProductForm(p => ({ ...p, brand: e.target.value }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Category</label>
                <select
                  value={productForm.category}
                  onChange={e => setProductForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={productForm.price}
                  onChange={e => setProductForm(p => ({ ...p, price: Number(e.target.value) }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                  Original ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={productForm.originalPrice}
                  onChange={e =>
                    setProductForm(p => ({ ...p, originalPrice: Number(e.target.value) }))
                  }
                  className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Stock</label>
                <input
                  type="number"
                  required
                  value={productForm.stock}
                  onChange={e => setProductForm(p => ({ ...p, stock: Number(e.target.value) }))}
                  className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs font-bold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Description</label>
              <textarea
                rows={3}
                value={productForm.description}
                onChange={e => setProductForm(p => ({ ...p, description: e.target.value }))}
                className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold pt-2">
              <label className="flex items-center gap-1.5 cursor-pointer text-[10px] uppercase tracking-wider font-bold">
                <input
                  type="checkbox"
                  checked={productForm.isCOD}
                  onChange={e => setProductForm(p => ({ ...p, isCOD: e.target.checked }))}
                  className="accent-black"
                />
                COD Eligible
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer text-[10px] uppercase tracking-wider font-bold">
                <input
                  type="checkbox"
                  checked={productForm.isFeatured}
                  onChange={e => setProductForm(p => ({ ...p, isFeatured: e.target.checked }))}
                  className="accent-black"
                />
                Featured Item
              </label>
            </div>

            <div className="flex gap-2 pt-3 border-t border-black/10">
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="flex-1 py-2.5 border border-black/20 text-[10px] uppercase tracking-widest font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#1A1A1A] text-white font-bold py-2.5 text-[10px] uppercase tracking-widest"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Category Modal */}
      {showCatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <form
            onSubmit={handleAddCategorySubmit}
            className="bg-white p-6 max-w-sm w-full border border-black shadow-2xl space-y-4"
          >
            <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">New Category</h3>
            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                Category Name
              </label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={e => setNewCatName(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowCatModal(false)}
                className="flex-1 py-2 border border-black/20 text-[10px] uppercase tracking-widest font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#1A1A1A] text-white font-bold py-2 text-[10px] uppercase tracking-widest"
              >
                Add Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Order Invoice Preview Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white p-6 sm:p-8 max-w-md w-full border border-black shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">Invoice {selectedOrder.id}</h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1 text-stone-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs space-y-2 text-stone-700">
              <p>
                <strong>Customer:</strong> {selectedOrder.customerInfo.fullName} (
                {selectedOrder.customerInfo.mobile})
              </p>
              <p>
                <strong>Payment Method:</strong> {selectedOrder.paymentMethod.toUpperCase()}
              </p>
              <p>
                <strong>Status:</strong> {selectedOrder.status}
              </p>
              <p>
                <strong>Total Amount:</strong> ${selectedOrder.totalAmount.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full bg-[#1A1A1A] text-white font-bold py-2.5 text-[10px] uppercase tracking-widest cursor-pointer"
            >
              Close Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
