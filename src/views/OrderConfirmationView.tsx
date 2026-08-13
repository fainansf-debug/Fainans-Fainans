import React from 'react';
import {
  CheckCircle2,
  Truck,
  Package,
  Calendar,
  MapPin,
  Clock,
  Printer,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Phone
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

export const OrderConfirmationView: React.FC = () => {
  const { orders, selectedOrderId, navigateTo } = useStore();

  const order = orders.find(o => o.id === selectedOrderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center bg-[#F9F9F8]">
        <h2 className="text-xl font-serif italic font-bold text-[#1A1A1A]">No order found</h2>
        <button
          onClick={() => navigateTo('home')}
          className="mt-4 bg-[#1A1A1A] text-white px-6 py-2.5 text-[10px] uppercase tracking-widest font-bold"
        >
          Return Home
        </button>
      </div>
    );
  }

  const TRACKING_STEPS: OrderStatus[] = [
    'Pending',
    'Confirmed',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
  ];

  const currentStepIndex = TRACKING_STEPS.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8 bg-[#F9F9F8]">
      {/* Success Hero Header */}
      <div className="bg-[#1A1A1A] text-white p-8 sm:p-10 text-center space-y-4 relative overflow-hidden border border-black">
        <div className="w-12 h-12 bg-white text-[#1A1A1A] flex items-center justify-center mx-auto border border-black/10">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-stone-300 border border-stone-700 px-3.5 py-1 inline-block">
          Order Confirmed
        </span>

        <h1 className="text-2xl sm:text-4xl font-serif italic font-bold tracking-tight">
          Thank You, {order.customerInfo.fullName.split(' ')[0]}!
        </h1>

        <p className="text-stone-300 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          Your order reference is <strong className="text-white font-mono">{order.id}</strong>. A confirmation document has been sent to {order.customerInfo.email}.
        </p>

        {/* Clear COD Instruction Banner */}
        {order.paymentMethod === 'cod' && (
          <div className="bg-white/5 p-4 border border-white/20 max-w-lg mx-auto text-xs text-stone-200 text-left flex items-start gap-3">
            <Truck className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white text-[10px] uppercase tracking-wider mb-0.5">Cash on Delivery Notice:</p>
              <p className="leading-snug text-stone-300 text-xs">
                Your order is confirmed. Please prepare the exact amount of <strong>${order.totalAmount.toFixed(2)}</strong> in cash for collection upon parcel handoff.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Order Status Tracking Timeline */}
      <div className="bg-white p-6 sm:p-8 border border-black/10 space-y-6">
        <div className="flex items-center justify-between border-b border-black/10 pb-4">
          <div>
            <h2 className="font-serif italic font-bold text-[#1A1A1A] text-base flex items-center gap-2">
              <Package className="w-4 h-4 text-black" />
              Order Status & Real-Time Tracking
            </h2>
            <p className="text-xs text-stone-500">Tracking Ref: {order.trackingNumber}</p>
          </div>
          <span className="bg-stone-100 text-black font-bold text-[10px] uppercase tracking-widest px-3 py-1 border border-black/10">
            {order.status}
          </span>
        </div>

        {/* Stepper Timeline */}
        <div className="py-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {TRACKING_STEPS.map((status, idx) => {
              const isPassed = idx <= currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div
                  key={status}
                  className={`p-3 border text-center transition-all ${
                    isCurrent
                      ? 'border-black bg-stone-50'
                      : isPassed
                      ? 'border-black/20 bg-stone-50'
                      : 'border-black/10 bg-white opacity-40'
                  }`}
                >
                  <div
                    className={`w-6 h-6 mx-auto mb-2 flex items-center justify-center font-bold text-[10px] border ${
                      isPassed ? 'bg-[#1A1A1A] text-white border-black' : 'bg-stone-100 text-stone-400 border-black/10'
                    }`}
                  >
                    {isPassed ? '✓' : idx + 1}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A] block leading-tight">
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer & Address Details */}
        <div className="bg-white p-6 border border-black/10 space-y-4">
          <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm pb-2 border-b border-black/10">
            Delivery Information
          </h3>

          <div className="space-y-3 text-xs text-stone-700">
            <div>
              <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Customer Name</span>
              <span className="font-bold text-[#1A1A1A]">{order.customerInfo.fullName}</span>
            </div>

            <div>
              <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Delivery Address</span>
              <span className="font-semibold text-stone-800 leading-snug block">
                {order.deliveryAddress.house}, {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
              </span>
            </div>

            <div className="flex gap-6">
              <div>
                <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Mobile Number</span>
                <span className="font-semibold">{order.customerInfo.mobile}</span>
              </div>
              <div>
                <span className="text-stone-400 block text-[10px] uppercase tracking-wider">Estimated Delivery</span>
                <span className="font-bold text-black">{order.estimatedDeliveryDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Breakdown */}
        <div className="bg-white p-6 border border-black/10 space-y-4">
          <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm pb-2 border-b border-black/10">
            Payment Breakdown
          </h3>

          <div className="space-y-2 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Payment Method:</span>
              <span className="font-bold uppercase text-[#1A1A1A] bg-stone-100 px-2 py-0.5 border border-black/10 text-[10px]">
                {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-bold text-[#1A1A1A]">${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge:</span>
              <span className="font-bold text-[#1A1A1A]">
                {order.deliveryCharges === 0 ? 'COMPLIMENTARY' : `$${order.deliveryCharges.toFixed(2)}`}
              </span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-black font-bold">
                <span>Discount:</span>
                <span>-${order.discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-serif italic font-bold text-[#1A1A1A] pt-2 border-t border-black/10">
              <span>Total Amount:</span>
              <span>${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ordered Items Breakdown */}
      <div className="bg-white p-6 border border-black/10 space-y-4">
        <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm pb-2 border-b border-black/10">
          Ordered Items ({order.items.length})
        </h3>

        <div className="divide-y divide-black/5">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 first:pt-0 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={item.product.images[0]}
                  alt=""
                  className="w-12 h-12 object-cover bg-stone-100 border border-black/10 shrink-0"
                />
                <div>
                  <p className="font-bold text-[#1A1A1A]">{item.product.name}</p>
                  <p className="text-stone-400">Qty: {item.quantity} × ${item.priceAtPurchase.toFixed(2)}</p>
                </div>
              </div>
              <span className="font-bold text-[#1A1A1A]">
                ${(item.quantity * item.priceAtPurchase).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-between items-center pt-4">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2.5 border border-black/20 text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold hover:bg-stone-100 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          Print Invoice
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => navigateTo('account')}
            className="px-5 py-2.5 bg-white border border-black text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer"
          >
            View in Account
          </button>
          <button
            onClick={() => navigateTo('products')}
            className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-black text-white text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            Continue Shopping
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
