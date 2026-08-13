import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ShieldCheck, FileText, Info, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const PolicyPagesView: React.FC = () => {
  const { currentView, policyTab, showToast, navigateTo } = useStore();

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const activeTab = currentView.startsWith('policy-')
    ? currentView.replace('policy-', '')
    : policyTab || 'about';

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.message) return;
    setSubmitted(true);
    showToast('Your message has been sent to ApexCart Support!', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8 bg-[#F9F9F8]">
      {/* Tab Navigation */}
      <div className="flex border-b border-black/10 gap-8 text-[11px] uppercase tracking-widest font-bold">
        <button
          onClick={() => navigateTo('policy-about')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'about'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          About Us
        </button>
        <button
          onClick={() => navigateTo('policy-contact')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'contact'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          Contact Us
        </button>
        <button
          onClick={() => navigateTo('policy-privacy')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'privacy'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          Privacy Policy
        </button>
        <button
          onClick={() => navigateTo('policy-terms')}
          className={`pb-3 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'terms'
              ? 'border-black text-[#1A1A1A]'
              : 'border-transparent text-stone-400 hover:text-stone-800'
          }`}
        >
          Terms & Conditions
        </button>
      </div>

      {/* ABOUT US */}
      {activeTab === 'about' && (
        <div className="bg-white p-6 sm:p-10 border border-black/10 space-y-6">
          <div className="space-y-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A] border border-black/10 px-3 py-1 inline-block">
              Vision & Values
            </span>
            <h1 className="text-2xl sm:text-4xl font-serif italic font-bold text-[#1A1A1A] tracking-tight">
              About ApexCart
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
            ApexCart is a premier digital showcase committed to curating essential design, technology, and lifestyle collections. We connect discerning clientele with exceptional goods, defined by intentional minimalism and verified manufacturing standards.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="p-5 bg-stone-50 border border-black/10 space-y-1">
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">Cash on Delivery First</h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                We believe commerce should rely on trust and physical verification. Our Cash on Delivery protocol guarantees piece-of-mind by deferring payment until hands-on inspection.
              </p>
            </div>

            <div className="p-5 bg-stone-50 border border-black/10 space-y-1">
              <h3 className="font-serif italic font-bold text-[#1A1A1A] text-base">Uncompromising Quality</h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                Every object featured in our catalogue passes stringent material and functional standards, supported by manufacturer warranties.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT US */}
      {activeTab === 'contact' && (
        <div className="bg-white p-6 sm:p-10 border border-black/10 space-y-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] tracking-tight">Contact Concierge</h1>
            <p className="text-xs text-stone-500 mt-1">
              For order inquiries, Cash on Delivery support, or general assistance, our client service team is available around the clock.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-4">
              <div className="p-4 bg-stone-50 border border-black/10 flex items-start gap-3">
                <Mail className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-[#1A1A1A] text-[10px] uppercase tracking-wider">Email Client Care</p>
                  <p className="text-stone-500">support@apexcart.com</p>
                </div>
              </div>

              <div className="p-4 bg-stone-50 border border-black/10 flex items-start gap-3">
                <Phone className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-[#1A1A1A] text-[10px] uppercase tracking-wider">Telephone & Messaging</p>
                  <p className="text-stone-500">+1 (800) 555-APEX</p>
                </div>
              </div>

              <div className="p-4 bg-stone-50 border border-black/10 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-[#1A1A1A] text-[10px] uppercase tracking-wider">Design Studio Headquarters</p>
                  <p className="text-stone-500">100 Tech Plaza, Suite 400, Chicago, IL 60601</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              {submitted ? (
                <div className="p-8 bg-stone-50 border border-black/10 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-black mx-auto" />
                  <h3 className="font-serif italic font-bold text-[#1A1A1A] text-lg">Inquiry Received</h3>
                  <p className="text-xs text-stone-600">
                    Thank you for contacting us. A dedicated customer advisor will respond within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                      className="w-full px-3.5 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                      className="w-full px-3.5 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-stone-600 block mb-1">Inquiry Message</label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                      className="w-full px-3.5 py-2 bg-stone-50 border border-black/10 text-xs focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1A1A1A] hover:bg-black text-white font-bold py-3 text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    Submit Message
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PRIVACY POLICY */}
      {activeTab === 'privacy' && (
        <div className="bg-white p-6 sm:p-10 border border-black/10 space-y-4 text-xs text-stone-600 leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] tracking-tight">Privacy Policy</h1>
          <p>
            At ApexCart, we value your privacy and safeguard your personal data. This statement details our collection, security, and usage practices across our digital store and Cash on Delivery logistics network.
          </p>
          <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm pt-2">Information Handling</h3>
          <p>
            We process client details including legal name, delivery location, contact number, and email solely to fulfill orders, transmit tracking updates, and manage physical transactions. Sensitive financial cards are not captured on our servers.
          </p>
        </div>
      )}

      {/* TERMS & CONDITIONS */}
      {activeTab === 'terms' && (
        <div className="bg-white p-6 sm:p-10 border border-black/10 space-y-4 text-xs text-stone-600 leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] tracking-tight">Terms & Conditions</h1>
          <p>
            Welcome to ApexCart. By purchasing goods on our portal, you agree to the terms set forth below.
          </p>
          <h3 className="font-serif italic font-bold text-[#1A1A1A] text-sm pt-2">Cash on Delivery (COD) Guidelines</h3>
          <p>
            When choosing Cash on Delivery, customers agree to have the exact cash balance ready at the time of courier handoff. Unreasonable refusal of delivery may lead to temporary restriction of COD privileges for subsequent transactions.
          </p>
        </div>
      )}
    </div>
  );
};
