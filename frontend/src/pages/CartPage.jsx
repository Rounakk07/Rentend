import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  ShoppingBag,
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/EmptyState';

const CartPage = () => {
  const { cart, updateCartItem, removeCartItem, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your Rental Cart is Empty"
          description="You haven't added any furniture or appliances to your cart yet. Explore our catalog and pick your favorites with flexible monthly plans."
          actionText="Browse Furniture & Appliances"
          actionLink="/catalog"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shopping Cart</h1>
        <p className="text-slate-500 text-sm mt-1">
          Review your selected items, adjust your rental durations, and proceed to doorstep checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.items.map((item) => {
            const product = item.product || {};
            const itemMonthlyTotal = (item.monthlyRent || 0) * (item.quantity || 1);
            const itemDepositTotal = (item.securityDeposit || 0) * (item.quantity || 1);
            const primaryImage = product.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80';

            return (
              <div
                key={item._id}
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
              >
                {/* Product Thumbnail & Details */}
                <div className="flex items-center gap-4 flex-1">
                  <Link
                    to={`/products/${product.slug || product._id}`}
                    className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100"
                  >
                    <img
                      src={primaryImage}
                      alt={product.name || 'Rental item'}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />
                  </Link>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                      {product.type || 'Rental'}
                    </span>
                    <Link to={`/products/${product.slug || product._id}`}>
                      <h3 className="font-bold text-slate-900 text-base hover:text-brand-600 transition leading-snug line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span>₹{item.securityDeposit} refundable deposit / unit</span>
                    </div>
                  </div>
                </div>

                {/* Duration & Quantity Adjusters */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  
                  {/* Duration Selector */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 font-medium">Tenure:</span>
                    <select
                      value={item.duration}
                      onChange={(e) => updateCartItem(item._id, { duration: Number(e.target.value) })}
                      className="text-xs font-bold bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-brand-500 cursor-pointer"
                    >
                      <option value="1">1 Month</option>
                      <option value="3">3 Months</option>
                      <option value="6">6 Months</option>
                      <option value="12">12 Months</option>
                    </select>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                      <button
                        onClick={() => updateCartItem(item._id, { quantity: item.quantity - 1 })}
                        className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 transition"
                        title="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => updateCartItem(item._id, { quantity: item.quantity + 1 })}
                        className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 transition"
                        title="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeCartItem(item._id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <div className="text-sm font-extrabold text-slate-900">
                      ₹{itemMonthlyTotal} <span className="text-xs font-normal text-slate-500">/mo</span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Order Summary Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-sm space-y-6 sticky top-28">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Total Monthly Rent:</span>
              <span className="font-bold text-slate-900">₹{cart.totalMonthlyRent} / mo</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span className="flex items-center gap-1">
                <span>Security Deposit:</span>
                <ShieldCheck className="w-4 h-4 text-emerald-500" title="100% Refundable" />
              </span>
              <span className="font-semibold text-slate-700">₹{cart.totalSecurityDeposit}</span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Delivery & Assembly:</span>
              <span className="font-bold text-emerald-600 uppercase text-xs tracking-wider">FREE</span>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-base">
              <div>
                <div className="font-extrabold text-slate-900">Estimated Total Payable</div>
                <div className="text-[11px] text-slate-400">(1st Month Rent + 100% Refundable Deposit)</div>
              </div>
              <div className="text-2xl font-black text-brand-600">
                ₹{cart.estimatedFirstMonthPayable}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-brand-50 border border-brand-100 text-xs text-brand-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-brand-700">
              <Sparkles className="w-4 h-4" />
              <span>RentEase Guarantee</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Deposit is 100% refundable upon tenure completion. Free maintenance & on-site repairs included throughout your subscription.
            </p>
          </div>

          <button
            onClick={handleCheckoutClick}
            className="w-full py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-98 text-white font-bold text-base shadow-lg shadow-brand-500/25 transition flex items-center justify-center gap-2"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="text-center">
            <Link to="/catalog" className="text-xs font-semibold text-slate-500 hover:text-brand-600">
              ← Continue Shopping
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default CartPage;
