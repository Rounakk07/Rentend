import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle2,
  Calendar,
  Lock,
  ArrowRight,
  ChevronLeft
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Shipping Form State
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    streetAddress: user?.address?.street || '',
    city: user?.address?.city || 'Bengaluru',
    state: user?.address?.state || 'Karnataka',
    postalCode: user?.address?.postalCode || '560100',
    deliveryDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    deliverySlot: 'Morning (10:00 AM - 1:00 PM)',
    paymentMethod: 'pay_on_delivery',
    notes: ''
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.phone || !formData.streetAddress || !formData.city || !formData.postalCode) {
      addToast('Please fill out all required delivery fields.', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/orders', {
        shippingAddress: {
          fullName: formData.fullName,
          phone: formData.phone,
          streetAddress: formData.streetAddress,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          deliveryDate: formData.deliveryDate
        },
        paymentMethod: formData.paymentMethod,
        notes: `Preferred Slot: ${formData.deliverySlot}. ${formData.notes || ''}`
      });

      if (res.data.success) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });

        addToast('Order placed successfully! Welcome to RentEase.', 'success', 5000);
        // Refresh cart in context
        clearCart();
        // Redirect to dashboard with rentals tab active
        setTimeout(() => {
          navigate('/dashboard?tab=rentals&placed=true');
        }, 1200);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order. Please try again.';
      addToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Your cart is empty</h2>
        <p className="text-slate-500 mt-2 mb-6">Please add rental products to your cart before proceeding to checkout.</p>
        <Link to="/catalog" className="px-6 py-2.5 bg-brand-500 text-white rounded-xl font-semibold">
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="mb-8">
        <Link to="/cart" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 mb-2">
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Rental Checkout</h1>
        <p className="text-slate-500 text-sm mt-1">Provide your delivery address and schedule your free installation.</p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Checkout Steps */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Step 1: Delivery Address */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white font-bold flex items-center justify-center text-sm">
                1
              </div>
              <h2 className="text-lg font-bold text-slate-900">Delivery & KYC Information</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. John Doe"
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Contact Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 98765 43210"
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Street Address & Flat / House No <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="streetAddress"
                  value={formData.streetAddress}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Flat 402, Sunshine Residency, 12th Main Road"
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  City <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Bengaluru"
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  PIN Code <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 560100"
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Delivery Date & Slot */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white font-bold flex items-center justify-center text-sm">
                2
              </div>
              <h2 className="text-lg font-bold text-slate-900">Schedule Delivery & Free Installation</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-500" />
                  <span>Preferred Delivery Date</span>
                </label>
                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Preferred Time Slot
                </label>
                <select
                  name="deliverySlot"
                  value={formData.deliverySlot}
                  onChange={handleChange}
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                >
                  <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                  <option value="Afternoon (1:00 PM - 5:00 PM)">Afternoon (1:00 PM - 5:00 PM)</option>
                  <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                  Delivery Notes / Landmarks (Optional)
                </label>
                <input
                  type="text"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="e.g. Near HDFC Bank ATM, elevator available up to 4th floor"
                  className="w-full text-sm p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Payment Method */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white font-bold flex items-center justify-center text-sm">
                3
              </div>
              <h2 className="text-lg font-bold text-slate-900">Payment Option (Demo / Test Mode)</h2>
            </div>

            <div className="space-y-3">
              {/* Option A: Pay on Delivery */}
              <label
                className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition ${
                  formData.paymentMethod === 'pay_on_delivery'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="pay_on_delivery"
                  checked={formData.paymentMethod === 'pay_on_delivery'}
                  onChange={handleChange}
                  className="mt-1 text-brand-600 focus:ring-brand-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Banknote className="w-5 h-5 text-brand-600" />
                    <span className="font-bold text-slate-900 text-sm">Pay on Delivery (Recommended)</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Inspect the furniture and appliances upon delivery. Pay via Cash, Card or UPI directly to our delivery personnel after assembly!
                  </p>
                </div>
              </label>

              {/* Option B: Online Card Test */}
              <label
                className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition ${
                  formData.paymentMethod === 'online_card_test'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online_card_test"
                  checked={formData.paymentMethod === 'online_card_test'}
                  onChange={handleChange}
                  className="mt-1 text-brand-600 focus:ring-brand-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-brand-600" />
                    <span className="font-bold text-slate-900 text-sm">Credit / Debit Card (Instant Test Demo)</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Simulates instant Razorpay gateway card authentication for testing.
                  </p>
                </div>
              </label>

              {/* Option C: UPI Test */}
              <label
                className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition ${
                  formData.paymentMethod === 'online_upi_test'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online_upi_test"
                  checked={formData.paymentMethod === 'online_upi_test'}
                  onChange={handleChange}
                  className="mt-1 text-brand-600 focus:ring-brand-500"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-brand-600" />
                    <span className="font-bold text-slate-900 text-sm">UPI / QR (Instant Demo)</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Google Pay, PhonePe, Paytm, or BHIM test verification.
                  </p>
                </div>
              </label>
            </div>
          </div>

        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-6 sticky top-28">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">
            Rental Overview
          </h2>

          {/* Items breakdown list */}
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1 text-xs">
            {cart.items.map((item) => (
              <div key={item._id} className="flex items-center justify-between py-1 border-b border-slate-100 pb-2">
                <div>
                  <div className="font-semibold text-slate-800 line-clamp-1">{item.product?.name}</div>
                  <div className="text-slate-400">
                    Tenure: {item.duration} Mo • Qty: {item.quantity}
                  </div>
                </div>
                <div className="text-right font-bold text-slate-900">
                  ₹{item.monthlyRent * item.quantity}/mo
                </div>
              </div>
            ))}
          </div>

          {/* Pricing calculations */}
          <div className="space-y-2.5 text-sm pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-slate-600">
              <span>Monthly Rent (Recurring):</span>
              <span className="font-bold text-slate-900">₹{cart.totalMonthlyRent} / mo</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Security Deposit:</span>
              <span className="font-semibold text-slate-800">₹{cart.totalSecurityDeposit}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Delivery & Assembly:</span>
              <span className="font-bold text-emerald-600 uppercase text-xs">FREE</span>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-extrabold text-slate-900 text-sm">Payable at Delivery</div>
                <div className="text-[10px] text-slate-400">(Rent + Refundable Deposit)</div>
              </div>
              <div className="text-2xl font-black text-brand-600">
                ₹{cart.estimatedFirstMonthPayable}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-98 disabled:bg-slate-300 text-white font-bold text-base shadow-lg shadow-brand-500/25 transition flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            <span>{submitting ? 'Confirming Order...' : 'Place Rental Order'}</span>
          </button>

          <div className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Encrypted & secure rental agreement</span>
          </div>
        </div>

      </form>

    </div>
  );
};

export default CheckoutPage;
