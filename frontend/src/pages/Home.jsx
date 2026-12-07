import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Star,
  Package,
  Clock,
  Wrench,
  ThumbsUp
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/SkeletonLoader';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products?featured=true')
        ]);

        if (catRes.data.success) {
          setCategories(catRes.data.data.slice(0, 8));
        }
        if (prodRes.data.success) {
          setFeaturedProducts(prodRes.data.data.slice(0, 8));
        }
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const faqs = [
    {
      q: 'How does the furniture & appliance rental process work?',
      a: 'Select your preferred products, choose your rental duration (1, 3, 6, or 12 months), and place your order. Our team delivers and installs everything at your doorstep within 48 hours for free. When your tenure ends, you can choose to extend, return, or upgrade!'
    },
    {
      q: 'Is the security deposit completely refundable?',
      a: 'Yes! 100% of your security deposit is refunded directly to your bank account within 5-7 business days after standard pickup and quality check.'
    },
    {
      q: 'What if a rented appliance or furniture breaks down?',
      a: 'RentEase provides 100% free routine maintenance and repairs! Simply open a support ticket from your Customer Dashboard, and our certified technician will visit your location free of charge.'
    },
    {
      q: 'Can I relocate to a new apartment within the city?',
      a: 'Yes, we offer free relocation assistance once every 12 months for active subscriptions. Our logistics team will safely disassemble, transport, and reassemble everything in your new home.'
    },
    {
      q: 'What documents are required to rent?',
      a: 'Just basic KYC: a valid government ID (Aadhaar or Passport) and proof of current residential address or employment/college ID. Verification takes less than 2 hours!'
    }
  ];

  const testimonials = [
    {
      name: 'Aditya Verma',
      role: 'Software Engineer',
      city: 'Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      comment: 'Moving to Bengaluru for my job was stressful until I discovered RentEase. I furnished my entire 2BHK with a double bed, sofa, and refrigerator in under an hour. Delivery was prompt and setup was completely free!',
      rating: 5
    },
    {
      name: 'Sneha Patel',
      role: 'Product Designer',
      city: 'Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      comment: 'The quality of the furniture is outstanding! The solid Sheesham wood bed and ergonomic chair look brand new. Way better than spending thousands upfront on furniture you might need to sell later.',
      rating: 5
    },
    {
      name: 'Rohan & Ananya Sengupta',
      role: 'Startup Founders',
      city: 'Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
      comment: 'We rented appliances for our new studio including a washing machine and smart TV. When we had a minor water inlet issue, the RentEase technician arrived the next morning and resolved it for zero rupees. Exceptional service!',
      rating: 5
    }
  ];

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/60 text-brand-700 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                <span>Rent Smart. Live Better.</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Everything You Need, <br className="hidden sm:inline" />
                <span className="text-brand-500">Without Buying.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
                Furnish your complete home with premium furniture and smart appliances on flexible monthly rentals. Zero down payment, free doorstep delivery, and routine maintenance included.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/catalog"
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-base shadow-lg shadow-brand-500/25 transition flex items-center justify-center gap-2"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  to="/catalog?type=appliances"
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-base transition flex items-center justify-center gap-2"
                >
                  <span>Rent Appliances</span>
                </Link>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Free Delivery & Assembly</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>100% Refundable Deposit</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Free Relocation Support</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Card */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-[4/3] relative">
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
                    alt="Premium Furnished Living Room"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <span className="px-2.5 py-1 rounded-md bg-brand-500 text-xs font-bold uppercase tracking-wider">
                        Popular Choice
                      </span>
                      <h3 className="text-lg font-bold mt-2">Living Room Ensembles</h3>
                      <p className="text-xs text-slate-300">Starting from ₹799/month with free doorstep setup</p>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 1: Rent Starting */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg">
                    ₹
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Rentals starting from</div>
                    <div className="text-lg font-extrabold text-slate-900">₹299 / month</div>
                  </div>
                </div>

                {/* Floating Badge 2: Delivery */}
                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Lightning Fast</div>
                    <div className="text-sm font-bold text-slate-900">48-Hr Delivery</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-brand-400">15,000+</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Happy Subscribers</div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-brand-400">48 Hours</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Doorstep Delivery & Setup</div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-brand-400">₹0 Cost</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Free On-site Maintenance</div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-brand-400">100%</div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">Refundable Deposit</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-brand-500 font-semibold text-xs uppercase tracking-wider mb-1">
              Top Categories
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore by Category
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/catalog?category=${cat.slug}`}
              className="group bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm hover:shadow-xl hover:border-brand-300 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-4 relative">
                <img
                  src={cat.image || 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80'}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/70 text-white text-[10px] font-semibold uppercase tracking-wider">
                  {cat.type}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 text-base group-hover:text-brand-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                  {cat.description || `Browse quality ${cat.name.toLowerCase()} for rent.`}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs text-brand-600 font-medium pt-2 border-t border-slate-100">
                  <span>{cat.itemCount || 'Available'} products</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-brand-500 font-semibold text-xs uppercase tracking-wider mb-1">
              Handpicked Essentials
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Rental Products
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 group"
          >
            <span>See Entire Catalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-slate-100/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-brand-500 font-semibold text-xs uppercase tracking-wider">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              How RentEase Works
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Furnishing your home should be effortless. No credit card blockages, no heavy moving, just flexible living.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 relative">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-extrabold text-xl mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Choose Products</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Browse our curated selection of modern beds, sofas, study desks, refrigerators, washing machines, and smart TVs.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 relative">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-extrabold text-xl mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Select Duration</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Rent for 1, 3, 6, or 12+ months. The longer your tenure, the higher your monthly savings (up to 25% off)!
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 relative">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-extrabold text-xl mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Free Delivery & Setup</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Our logistics experts safely deliver, unpack, assemble, and test your furniture and appliances within 48 hours.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 relative">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-extrabold text-xl mb-4">
                4
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Extend, Upgrade or Return</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Loved it? Easily extend with one click. Moving or done? Schedule a pickup and receive your full security deposit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose RentEase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-brand-500 font-semibold text-xs uppercase tracking-wider">
              The RentEase Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Why Spend Lakhs Upfront <br />
              When You Can Rent Smart?
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Buying furniture binds you with huge capital expense, depreciating assets, and moving headaches. RentEase liberates you with complete flexibility, free relocation, and complimentary upgrades.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Quality Checked</h4>
                  <p className="text-xs text-slate-500">Every item undergoes rigorous 7-point hygiene check.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-brand-50 text-brand-600 shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">₹0 Maintenance</h4>
                  <p className="text-xs text-slate-500">Complimentary routine repairs and servicing.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Free Relocation</h4>
                  <p className="text-xs text-slate-500">Moving within the city? We transport your rentals free.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Easy Returns</h4>
                  <p className="text-xs text-slate-500">Fast security deposit refund within 5-7 days.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
                alt="Living room furniture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-brand-400 font-semibold text-xs uppercase tracking-wider">
              Customer Stories
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-1">
              Loved by Students & Professionals
            </h2>
            <p className="text-slate-400 text-xs mt-2 italic">
              (Sample customer reviews for demonstration)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-800/80 backdrop-blur rounded-2xl p-6 border border-slate-700 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    "{t.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-700/60">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-600"
                  />
                  <div>
                    <h4 className="font-semibold text-white text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.role} • {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-brand-500 font-semibold text-xs uppercase tracking-wider">
            Got Questions?
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition shadow-sm"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-900 hover:text-brand-600 transition"
                >
                  <span className="text-base">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-brand-600' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-600 to-brand-500 p-8 sm:p-12 text-white text-center shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Upgrade Your Living Space?
            </h2>
            <p className="text-brand-100 text-sm sm:text-base">
              Join thousands of happy customers renting high-end furniture and appliances with zero lock-in commitment.
            </p>
            <div className="pt-2">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-brand-600 font-bold text-sm shadow-md transition active:scale-95"
              >
                <span>Browse Products Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
