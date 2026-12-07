import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, Sparkles, ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to popular 3-month duration
    await addToCart(product._id, 3, 1);
  };

  const primaryImage = product.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
      
      {/* Image Container with Badges */}
      <Link to={`/products/${product.slug || product._id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={primaryImage}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Condition Tag */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow-sm">
            <Sparkles className="w-3 h-3 text-brand-500" />
            {product.condition || 'Mint Condition'}
          </span>
        </div>

        {/* Category Pill */}
        {product.category?.name && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900/75 backdrop-blur-md text-white">
              {product.category.name}
            </span>
          </div>
        )}

        {/* Out of stock overlay if applicable */}
        {(!product.isAvailable || product.stock === 0) && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-4 py-2 bg-rose-600 text-white text-xs font-bold uppercase rounded-lg shadow-lg">
              Currently Unavailable
            </span>
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Delivery Info */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
              <span>{product.rating || '4.8'}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount || '24'})</span>
            </div>
            <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
              {product.deliveryDays || '2-3 Days'}
            </span>
          </div>

          {/* Product Title */}
          <Link to={`/products/${product.slug || product._id}`}>
            <h3 className="font-semibold text-slate-900 text-base line-clamp-2 hover:text-brand-600 transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-4 mt-4 border-t border-slate-100 flex items-end justify-between gap-2">
          <div>
            <div className="text-xs text-slate-400 font-medium">Monthly Rent</div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-slate-900">₹{product.monthlyRent}</span>
              <span className="text-xs text-slate-500 font-normal">/mo</span>
            </div>
            <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3 h-3 text-slate-400" />
              <span>₹{product.securityDeposit} deposit</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/products/${product.slug || product._id}`}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition"
              title="View Details"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={handleQuickAdd}
              disabled={!product.isAvailable || product.stock === 0}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-95 disabled:bg-slate-300 text-white text-xs font-semibold shadow-sm transition"
              title="Add to Cart (3 months tenure)"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Rent</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
