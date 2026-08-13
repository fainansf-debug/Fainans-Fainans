import React, { useState } from 'react';
import {
  Truck,
  ShieldCheck,
  CheckCircle,
  CreditCard,
  MapPin,
  User,
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  Building,
  Home,
  Tag,
  Check
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Address, PaymentMethod } from '../types';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    user,
    cartSubtotal,
    deliveryCharges,
    discountAmount,
    finalTotal,
    appliedCoupon,
    placeOrder,
    navigateTo,
  } = useStore();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State: Customer Info
  const [customerInfo, setCustomerInfo] = useState({
    fullName: user.name || '',
    email: user.email || '',
    mobile: user.mobile || '',
  });

  // Form State: Address
  const defaultAddress = user.addresses[0] || {
    id: 'addr-new',
    fullName: user.name || '',
    mobile: user.mobile || '',
    email: user.email || '',
    house: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  };

  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    user.addresses[0]?.id || 'new'
  );

  const [addressForm, setAddressForm] = useState<Address>(defaultAddress);

  // Payment Method state - Cash on Delivery (COD) is default!
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center bg-[#F9F9F8]">
        <div className="w-12 h-12 border border-black/10 bg-white text-stone-800 flex items-center justify-center mx-auto mb-4">
          <Truck className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-serif italic font-bold text-[#1A1A1A] mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-xs text-stone-500 mb-6">
          Please add items to your bag before proceeding to checkout.
        </p>
        <button
          onClick={() => navigateTo('products')}
          className="bg-[#1A1A1A] hover:bg-black text-white font-bold py-3 px-8 text-[10px] uppercase tracking-widest cursor-pointer"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectSavedAddress = (addr: Address) => {
    setSelectedAddressId(addr.id);
    setAddressForm(addr);
  };

  const handleFinalPlaceOrder = () => {
    const finalAddress =
      selectedAddressId === 'new'
        ? addressForm
        : user.addresses.find(a => a.id === selectedAddressId) || addressForm;

    placeOrder(customerInfo, finalAddress, paymentMethod);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 bg-[#F9F9F8]">
      {/* Checkout Progress Stepper Bar */}
      <div className="mb-8">
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/40 block mb-1">
          Express Checkout
        </span>
        <h1 className="text-3xl font-serif italic font-bold text-[#1A1A1A] tracking-tight mb-6">
          Order Placement
        </h1>

        <div className="flex items-center justify-between max-w-2xl mx-auto relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-black/10 -z-10 -translate-y-1/2" />
          
          {[
            { step: 1, label: 'Customer' },
            { step: 2, label: 'Destination' },
            { step: 3, label: 'Payment' },
          ].map(s => (
            <div key={s.step} className="flex flex-col items-center bg-[#F9F9F8] px-3">
              <div
                className={`w-8 h-8 flex items-center justify-center font-bold text-[10px] border transition-all ${
                  currentStep >= s.step
                    ? 'bg-[#1A1A1A] text-white border-black'
                    : 'bg-white text-stone-400 border-black/10'
                }`}
              >
                {currentStep > s.step ? <Check className="w-3.5 h-3.5" /> : s.step}
              </div>
              <span
                className={`text-[9px] uppercase tracking-widest font-bold mt-2 ${
                  currentStep >= s.step ? 'text-[#1A1A1A]' : 'text-stone-400'
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Form Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* STEP 1: Customer Information */}
          {currentStep === 1 && (
            <form
              onSubmit={handleNextStep}
              className="bg-white p-6 sm:p-8 border border-black/10 space-y-5"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-black/10">
                <User className="w-4 h-4 text-black" />
                <h2 className="font-serif italic font-bold text-[#1A1A1A] text-base">Step 1: Customer Information</h2>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={customerInfo.fullName}
                    onChange={e =>
                      setCustomerInfo(prev => ({ ...prev, fullName: e.target.value }))
                    }
                    className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-black/10 text-xs font-medium text-[#1A1A1A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={customerInfo.mobile}
                      onChange={e =>
                        setCustomerInfo(prev => ({ ...prev, mobile: e.target.value }))
                      }
                      className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-black/10 text-xs font-medium text-[#1A1A1A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={customerInfo.email}
                      onChange={e =>
                        setCustomerInfo(prev => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-black/10 text-xs font-medium text-[#1A1A1A] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A1A1A] hover:bg-black text-white font-bold py-3.5 px-4 text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Proceed to Address
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          {/* STEP 2: Delivery Address */}
          {currentStep === 2 && (
            <form
              onSubmit={handleNextStep}
              className="bg-white p-6 sm:p-8 border border-black/10 space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-black/10">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-black" />
                  <h2 className="font-serif italic font-bold text-[#1A1A1A] text-base">Step 2: Delivery Address</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-[9px] uppercase tracking-widest font-bold text-stone-500 hover:text-black"
                >
                  Edit Step 1
                </button>
              </div>

              {/* Saved Addresses Selector */}
              {user.addresses.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block">
                    Saved Addresses:
                  </span>
                  <div className="space-y-2">
                    {user.addresses.map(addr => (
                      <div
                        key={addr.id}
                        onClick={() => handleSelectSavedAddress(addr)}
                        className={`p-4 border cursor-pointer transition-all flex items-start gap-3 ${
                          selectedAddressId === addr.id
                            ? 'border-black bg-stone-50'
                            : 'border-black/10 hover:border-black/30'
                        }`}
                      >
                        <input
                          type="radio"
                          name="savedAddress"
                          checked={selectedAddressId === addr.id}
                          onChange={() => handleSelectSavedAddress(addr)}
                          className="mt-1 accent-black"
                        />
                        <div className="text-xs">
                          <p className="font-bold text-[#1A1A1A]">{addr.fullName}</p>
                          <p className="text-stone-600">
                            {addr.house}, {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                          </p>
                          <p className="text-stone-400 text-[10px] mt-0.5">Phone: {addr.mobile}</p>
                        </div>
                      </div>
                    ))}
                    <div
                      onClick={() => {
                        setSelectedAddressId('new');
                        setAddressForm({
                          id: 'addr-new',
                          fullName: customerInfo.fullName,
                          mobile: customerInfo.mobile,
                          email: customerInfo.email,
                          house: '',
                          street: '',
                          city: '',
                          state: '',
                          pincode: '',
                        });
                      }}
                      className={`p-3 border border-dashed cursor-pointer text-[10px] uppercase tracking-widest font-bold text-center transition-all ${
                        selectedAddressId === 'new'
                          ? 'border-black text-[#1A1A1A] bg-stone-50'
                          : 'border-black/20 text-stone-500 hover:bg-stone-50'
                      }`}
                    >
                      + Add New Delivery Address
                    </div>
                  </div>
                </div>
              )}

              {/* Address Form Inputs */}
              {(selectedAddressId === 'new' || user.addresses.length === 0) && (
                <div className="space-y-4 pt-2 border-t border-black/10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                        Building / Flat No. *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Apt 4B, Grand Horizon"
                        value={addressForm.house}
                        onChange={e =>
                          setAddressForm(prev => ({ ...prev, house: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                        Street / Area *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 742 Evergreen Terrace"
                        value={addressForm.street}
                        onChange={e =>
                          setAddressForm(prev => ({ ...prev, street: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Springfield"
                        value={addressForm.city}
                        onChange={e =>
                          setAddressForm(prev => ({ ...prev, city: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Illinois"
                        value={addressForm.state}
                        onChange={e =>
                          setAddressForm(prev => ({ ...prev, state: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">
                        PIN / ZIP Code *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="62704"
                        value={addressForm.pincode}
                        onChange={e =>
                          setAddressForm(prev => ({ ...prev, pincode: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 bg-stone-50 border border-black/10 text-xs font-bold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-3 border border-black/20 text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold hover:bg-stone-100"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#1A1A1A] hover:bg-black text-white font-bold py-3.5 px-4 text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Proceed to Payment
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Payment Method & Review */}
          {currentStep === 3 && (
            <div className="bg-white p-6 sm:p-8 border border-black/10 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-black/10">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-black" />
                  <h2 className="font-serif italic font-bold text-[#1A1A1A] text-base">Step 3: Payment Method</h2>
                </div>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="text-[9px] uppercase tracking-widest font-bold text-stone-500 hover:text-black"
                >
                  Edit Address
                </button>
              </div>

              {/* Cash on Delivery (COD) Option Box */}
              <div
                onClick={() => setPaymentMethod('cod')}
                className={`p-5 border cursor-pointer transition-all space-y-3 ${
                  paymentMethod === 'cod'
                    ? 'border-black bg-stone-50'
                    : 'border-black/10 hover:border-black/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-black w-4 h-4"
                    />
                    <div>
                      <span className="font-bold text-[#1A1A1A] text-sm block">
                        Cash on Delivery (COD)
                      </span>
                      <span className="text-xs text-stone-500">
                        Pay cash when the package is delivered
                      </span>
                    </div>
                  </div>
                  <Truck className="w-5 h-5 text-black" />
                </div>

                {paymentMethod === 'cod' && (
                  <div className="p-3 bg-white border border-black/10 text-xs text-[#1A1A1A] space-y-1">
                    <p className="font-bold flex items-center gap-1 text-[11px] uppercase tracking-wider">
                      <CheckCircle className="w-3.5 h-3.5 text-black" />
                      No Online Payment Required
                    </p>
                    <p className="text-stone-600 leading-relaxed text-xs">
                      Please keep the exact amount ready: <strong>${finalTotal.toFixed(2)}</strong>. Our courier partner will collect cash upon parcel handoff.
                    </p>
                  </div>
                )}
              </div>

              {/* Online Card Option */}
              <div
                onClick={() => setPaymentMethod('card')}
                className={`p-5 border cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-black bg-stone-50'
                    : 'border-black/10 hover:border-black/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-black w-4 h-4"
                    />
                    <div>
                      <span className="font-bold text-[#1A1A1A] text-sm block">Credit / Debit Card</span>
                      <span className="text-xs text-stone-500">Visa, Mastercard, Amex</span>
                    </div>
                  </div>
                  <CreditCard className="w-5 h-5 text-stone-400" />
                </div>
              </div>

              {/* Place Order CTA */}
              <div className="pt-4 border-t border-black/10 flex gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-3.5 border border-black/20 text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold hover:bg-stone-100"
                >
                  Back
                </button>
                <button
                  onClick={handleFinalPlaceOrder}
                  className="flex-1 bg-[#1A1A1A] hover:bg-black text-white font-bold py-4 px-6 text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Place Order with {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
                  <CheckCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Order Summary Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 border border-black/10 space-y-4 sticky top-28">
            <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base pb-3 border-b border-black/10">
              Bag Summary ({cart.reduce((a, b) => a + b.quantity, 0)} Items)
            </h3>

            {/* Item Thumbnails */}
            <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-black/5">
              {cart.map((item, idx) => (
                <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <img
                      src={item.product.images[0]}
                      alt=""
                      className="w-12 h-12 object-cover bg-stone-100 border border-black/10 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#1A1A1A] truncate">{item.product.name}</p>
                      <p className="text-stone-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-[#1A1A1A] shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-xs text-stone-600 pt-3 border-t border-black/10">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#1A1A1A]">${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-bold text-[#1A1A1A]">
                  {deliveryCharges === 0 ? (
                    <span className="text-black font-bold">COMPLIMENTARY</span>
                  ) : (
                    `$${deliveryCharges.toFixed(2)}`
                  )}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-black font-bold">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-serif italic font-bold text-[#1A1A1A] pt-3 border-t border-black/10">
                <span>Total Due</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* COD Banner */}
            <div className="p-3 bg-stone-100 border border-black/10 text-[10px] uppercase tracking-wider text-[#1A1A1A] flex items-center gap-2 font-bold">
              <Truck className="w-3.5 h-3.5 text-stone-700 shrink-0" />
              <span>Cash on Delivery Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
