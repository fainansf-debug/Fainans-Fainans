import React, { useState } from 'react';
import {
  User,
  Package,
  MapPin,
  Heart,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Plus,
  Trash2,
  ChevronRight,
  ShieldAlert,
  LayoutDashboard
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';

export const AccountView: React.FC = () => {
  const {
    user,
    orders,
    wishlist,
    products,
    cancelOrder,
    addAddress,
    deleteAddress,
    navigateTo,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist'>('orders');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // New Address Form Modal
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: user.name,
    mobile: user.mobile,
    email: user.email,
    house: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.house || !newAddress.street || !newAddress.city || !newAddress.pincode) return;
    addAddress(newAddress);
    setShowAddressModal(false);
    setNewAddress({
      fullName: user.name,
      mobile: user.mobile,
      email: user.email,
      house: '',
      street: '',
      city: '',
      state: '',
      pincode: '',
    });
  };

  const statusBadgeColors: Record<OrderStatus, string> = {
    Pending: 'bg-stone-100 text-stone-800 border-black/10',
    Confirmed: 'bg-stone-100 text-stone-800 border-black/10',
    Processing: 'bg-stone-100 text-stone-800 border-black/10',
    Shipped: 'bg-stone-100 text-stone-800 border-black/10',
    'Out for Delivery': 'bg-stone-100 text-stone-800 border-black/10',
    Delivered: 'bg-stone-900 text-white border-black',
    Cancelled: 'bg-stone-200 text-stone-500 border-black/10 line-through',
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8 bg-[#F9F9F8]">
      {/* Profile Header Banner */}
      <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 border border-black flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-white text-[#1A1A1A] font-serif italic font-bold text-2xl flex items-center justify-center border border-black/10">
            {user.name[0]}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-serif italic font-bold tracking-tight">{user.name}</h1>
            <p className="text-xs text-stone-300 mt-0.5">{user.email} • {user.mobile}</p>
            <span className="inline-block mt-2 text-[9px] uppercase tracking-widest font-bold text-stone-300 border border-stone-700 px-2.5 py-0.5">
              Verified Patron Account
            </span>
          </div>
        </div>

        <button
          onClick={() => navigateTo('admin')}
          className="bg-white hover:bg-stone-100 text-[#1A1A1A] font-bold px-5 py-2.5 text-[10px] uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer border border-black"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          Admin Dashboard
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-black/10 gap-8 text-[11px] uppercase tracking-widest font-bold">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'orders'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <Package className="w-4 h-4" />
          My Orders ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'addresses'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Saved Addresses ({user.addresses.length})
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`pb-3 flex items-center gap-2 cursor-pointer transition-colors border-b-2 ${
            activeTab === 'wishlist'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          <Heart className="w-4 h-4" />
          Saved Wishlist ({wishlistedProducts.length})
        </button>
      </div>

      {/* TAB 1: Order History */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white p-12 text-center border border-black/10">
              <Package className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">No orders placed yet</h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto mb-4">
                Explore our store and place your first order with Cash on Delivery!
              </p>
              <button
                onClick={() => navigateTo('products')}
                className="bg-[#1A1A1A] text-white font-bold py-2.5 px-6 text-[10px] uppercase tracking-widest"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            orders.map(order => (
              <div
                key={order.id}
                className="bg-white p-5 sm:p-6 border border-black/10 space-y-4 hover:border-black/30 transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-black/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#1A1A1A] text-sm">
                        {order.id}
                      </span>
                      <span
                        className={`text-[9px] uppercase tracking-wider font-bold px-2.5 py-0.5 border ${
                          statusBadgeColors[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-stone-400">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-[#1A1A1A] block">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-stone-700 bg-stone-100 px-2 py-0.5 border border-black/10">
                      {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Prepaid'}
                    </span>
                  </div>
                </div>

                {/* Items Thumbnails */}
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 shrink-0 bg-stone-50 p-1.5 border border-black/10"
                    >
                      <img
                        src={item.product.images[0]}
                        alt=""
                        className="w-10 h-10 object-cover bg-white border border-black/10"
                      />
                      <div className="text-xs pr-2">
                        <p className="font-semibold text-[#1A1A1A] text-[11px] truncate max-w-[120px]">
                          {item.product.name}
                        </p>
                        <p className="text-stone-400 text-[10px]">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="text-xs text-stone-500">
                    Est. Delivery: <strong className="text-[#1A1A1A]">{order.estimatedDeliveryDate}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    {['Pending', 'Confirmed'].includes(order.status) && (
                      <button
                        onClick={() => cancelOrder(order.id)}
                        className="text-stone-600 hover:text-black text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 border border-black/20 hover:bg-stone-50 transition-colors cursor-pointer"
                      >
                        Cancel Order
                      </button>
                    )}

                    <button
                      onClick={() => navigateTo('order-confirmation', { orderId: order.id })}
                      className="bg-[#1A1A1A] hover:bg-black text-white font-bold text-[10px] uppercase tracking-widest px-4 py-1.5 transition-colors cursor-pointer flex items-center gap-1"
                    >
                      Track Order
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: Saved Delivery Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm">Your Saved Addresses</h3>
            <button
              onClick={() => setShowAddressModal(true)}
              className="bg-[#1A1A1A] hover:bg-black text-white font-bold px-4 py-2 text-[10px] uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Address
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.addresses.map(addr => (
              <div
                key={addr.id}
                className="bg-white p-5 border border-black/10 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-[#1A1A1A] text-xs">{addr.fullName}</span>
                    {addr.isDefault && (
                      <span className="text-[9px] uppercase tracking-wider font-bold text-stone-800 bg-stone-100 px-2 py-0.5 border border-black/10">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {addr.house}, {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-[10px] text-stone-400 mt-1">Phone: {addr.mobile}</p>
                </div>

                <div className="pt-3 border-t border-black/10 flex justify-end">
                  <button
                    onClick={() => deleteAddress(addr.id)}
                    className="text-stone-500 hover:text-black text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Address Modal */}
          {showAddressModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
              <form
                onSubmit={handleCreateAddress}
                className="bg-white p-6 sm:p-8 max-w-md w-full border border-black shadow-2xl space-y-4"
              >
                <h3 className="font-serif italic font-bold text-[#1A1A1A] text-lg">New Address</h3>

                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                    House / Building No.
                  </label>
                  <input
                    type="text"
                    required
                    value={newAddress.house}
                    onChange={e => setNewAddress(p => ({ ...p, house: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                    Street / Area
                  </label>
                  <input
                    type="text"
                    required
                    value={newAddress.street}
                    onChange={e => setNewAddress(p => ({ ...p, street: e.target.value }))}
                    className="w-full px-3 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={newAddress.city}
                      onChange={e => setNewAddress(p => ({ ...p, city: e.target.value }))}
                      className="w-full px-2 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">State</label>
                    <input
                      type="text"
                      required
                      value={newAddress.state}
                      onChange={e => setNewAddress(p => ({ ...p, state: e.target.value }))}
                      className="w-full px-2 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">PIN/ZIP</label>
                    <input
                      type="text"
                      required
                      value={newAddress.pincode}
                      onChange={e => setNewAddress(p => ({ ...p, pincode: e.target.value }))}
                      className="w-full px-2 py-2 bg-stone-50 border border-black/10 text-xs font-bold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddressModal(false)}
                    className="flex-1 py-2.5 border border-black/20 text-[10px] uppercase tracking-widest font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#1A1A1A] text-white py-2.5 text-[10px] uppercase tracking-widest font-bold"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Wishlist */}
      {activeTab === 'wishlist' && (
        <div>
          {wishlistedProducts.length === 0 ? (
            <div className="bg-white p-12 text-center border border-black/10">
              <Heart className="w-10 h-10 text-stone-300 mx-auto mb-3" />
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">Your Wishlist is Empty</h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto mb-4">
                Heart items as you browse to save them for later!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {wishlistedProducts.map(p => (
                <div
                  key={p.id}
                  onClick={() => navigateTo('product-detail', { productId: p.id })}
                  className="bg-white p-4 border border-black/10 hover:border-black/30 transition-all cursor-pointer space-y-3"
                >
                  <img src={p.images[0]} alt="" className="w-full aspect-square object-cover bg-stone-50" />
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A] text-xs truncate">{p.name}</h4>
                    <p className="font-bold text-[#1A1A1A] text-sm">${p.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
