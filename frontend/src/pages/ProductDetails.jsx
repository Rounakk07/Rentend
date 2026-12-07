import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Wrench,
  Check,
  ChevronRight,
  ShoppingCart,
  Sparkles,
  Heart,
  Share2,
  Clock,
  Info
} from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/SkeletonLoader';

const ProductDetails = () => {
  const { slugOrId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedDuration, setSelectedDuration] = useState(3);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/products/${slugOrId}`);
        if (res.data.success) {
          setProduct(res.data.data);
          setRelated(res.data.related || []);
          setSelectedImageIndex(0);
        }
      } catch (err) {
        console.error('Failed to load product details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slugOrId]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-[4/3] bg-slate-200 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-8 bg-slate-200 rounded w-3/4" />
            <div className="h-6 bg-slate-200 rounded w-1/4" />
            <div className="h-24 bg-slate-200 rounded" />
            <div className="h-14 bg-slate-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-slate-500 mt-2 mb-6">The item you are looking for may have been removed or relocated.</p>
        <Link to="/catalog" className="px-6 py-2.5 bg-brand-500 text-white rounded-xl font-semibold">
          Return to Catalog
        </Link>
      </div>
    );
  }

  // Calculate rent for selected duration
  const currentRent = product.durationPricing?.[selectedDuration] || product.monthlyRent;
  const base1MonthRent = product.durationPricing?.[1] || Math.round(product.monthlyRent * 1.2);
  const monthlySavings = base1MonthRent > currentRent ? base1MonthRent - currentRent : 0;
  const percentageSavings = base1MonthRent > currentRent ? Math.round(((base1MonthRent - currentRent) / base1MonthRent) * 100) : 0;

  const handleAddToCart = async () => {
    setAddingToCart(true);
    const result = await addToCart(product._id, selectedDuration, 1);
    setAddingToCart(false);
    if (result?.requireLogin) {
      navigate('/login');
    }
  };

  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'];

  const durations = [
    { months: 1, label: '1 Month', tag: 'Standard' },
    { months: 3, label: '3 Months', tag: 'Popular' },
    { months: 6, label: '6 Months', tag: 'Save 15%' },
    { months: 12, label: '12 Months', tag: 'Best Value' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-slate-800">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/catalog" className="hover:text-slate-800">Catalog</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/catalog?type=${product.type}`} className="capitalize hover:text-slate-800">{product.type}</Link>
        {product.category?.name && (
          <>
            <ChevronRight className="w-3 h-3" />
            <Link to={`/catalog?category=${product.category.slug}`} className="hover:text-slate-800">{product.category.name}</Link>
          </>
        )}
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-800 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm">
            <img
              src={images[selectedImageIndex] || images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                {product.condition || 'Mint Condition'}
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900/80 backdrop-blur-md text-white">
                {product.category?.name}
              </span>
            </div>
          </div>

          {/* Thumbnails if multiple images */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImageIndex === idx ? 'border-brand-500 ring-2 ring-brand-500/20' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Value Props Strip */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <Truck className="w-5 h-5 text-brand-500 shrink-0" />
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">Free Setup</div>
                <div className="text-slate-500">In 48 Hours</div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <Wrench className="w-5 h-5 text-brand-500 shrink-0" />
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">₹0 Repairs</div>
                <div className="text-slate-500">Free Maintenance</div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100">
              <RotateCcw className="w-5 h-5 text-brand-500 shrink-0" />
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">Easy Return</div>
                <div className="text-slate-500">Full Deposit Refund</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Pricing, Rental Tenure, and Action Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Title & Rating */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                  <span>{product.rating || '4.8'}</span>
                </div>
                <span className="text-xs text-slate-400">({product.reviewCount || '24'} verified reviews)</span>
              </div>

              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {product.name}
              </h1>
            </div>

            {/* Rental Duration Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Select Rental Duration
                </span>
                {percentageSavings > 0 && (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Save {percentageSavings}% off monthly
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {durations.map((d) => {
                  const isSelected = selectedDuration === d.months;
                  const price = product.durationPricing?.[d.months] || product.monthlyRent;
                  return (
                    <button
                      key={d.months}
                      onClick={() => setSelectedDuration(d.months)}
                      className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-between relative ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/50 ring-2 ring-brand-500/20 text-brand-900'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span className="text-xs font-bold">{d.label}</span>
                      <span className="text-sm font-extrabold mt-1 text-slate-900">₹{price}</span>
                      <span className="text-[10px] text-slate-400">/month</span>
                      <span className={`mt-1.5 text-[9px] font-semibold px-1.5 py-0.2 rounded ${
                        isSelected ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {d.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Breakdown Card */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Monthly Rent ({selectedDuration} Mo tenure):</span>
                <span className="font-bold text-slate-900 text-base">₹{currentRent} / mo</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 flex items-center gap-1">
                  <span>Refundable Security Deposit:</span>
                  <Info className="w-3.5 h-3.5 text-slate-400" title="100% refunded when you return the item" />
                </span>
                <span className="font-semibold text-slate-700">₹{product.securityDeposit}</span>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-800">Total Due at Delivery (1st Mo + Deposit):</span>
                <span className="font-extrabold text-brand-600 text-lg">
                  ₹{currentRent + product.securityDeposit}
                </span>
              </div>
              <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1.5 bg-emerald-50/80 p-2 rounded-xl">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero delivery fees. Next monthly billing starts after 30 days.</span>
              </div>
            </div>

            {/* Availability & Actions */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Availability:</span>
                {product.isAvailable && product.stock > 0 ? (
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    In Stock ({product.stock} units available)
                  </span>
                ) : (
                  <span className="text-rose-600 font-bold">Currently Out of Stock</span>
                )}
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.isAvailable || product.stock === 0 || addingToCart}
                className="w-full py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-98 disabled:bg-slate-300 text-white font-bold text-base shadow-lg shadow-brand-500/25 transition flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>{addingToCart ? 'Adding to Cart...' : `Rent Now (${selectedDuration} Months)`}</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Description & Specifications Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Description & Benefits */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Product Description</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">
              Included with Every Rental
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Sanitized & Deep Cleaned</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Free In-Home Installation & Assembly</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Free Relocation after 6+ months</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Easy tenure extension anytime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Specifications</h3>
          
          {product.specifications && product.specifications.length > 0 ? (
            <div className="divide-y divide-slate-100 text-xs">
              {product.specifications.map((spec, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500 font-medium">{spec.label}</span>
                  <span className="font-semibold text-slate-900 text-right">{spec.value}</span>
                </div>
              ))}
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-medium">Condition</span>
                <span className="font-semibold text-slate-900">{product.condition}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-medium">Estimated Delivery</span>
                <span className="font-semibold text-emerald-600">{product.deliveryDays}</span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">Standard manufacturer specifications apply.</p>
          )}
        </div>

      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">You May Also Like</h3>
            <Link to="/catalog" className="text-xs font-semibold text-brand-600 hover:text-brand-700">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetails;
