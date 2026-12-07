import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Calendar,
  Truck,
  RotateCcw,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const HowItWorksPage = () => {
  const steps = [
    {
      num: '01',
      title: 'Explore & Choose Items',
      desc: 'Browse our catalog of high quality beds, sofas, study tables, refrigerators, washing machines, and Android TVs. Compare specifications and photos.',
      icon: Package
    },
    {
      num: '02',
      title: 'Pick Tenure & Add to Cart',
      desc: 'Select 1, 3, 6, or 12 months. Enjoy progressive tenure discounts — save up to 25% on longer plans. Your refundable deposit is clearly broken down.',
      icon: Calendar
    },
    {
      num: '03',
      title: 'Doorstep Delivery & Free Setup',
      desc: 'Our certified logistics team brings everything to your doorstep within 48 hours, unpacks, and completely installs each product at zero cost.',
      icon: Truck
    },
    {
      num: '04',
      title: 'Live Comfortably, Extend or Return',
      desc: 'Enjoy routine maintenance and free relocation. When your lease ends, extend with one click, swap for newer models, or return for a 100% deposit refund.',
      icon: RotateCcw
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-brand-500 font-semibold text-xs uppercase tracking-wider">Simple & Transparent</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          How RentEase Works
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Furnishing your home should be as easy as ordering a meal online. Learn how RentEase makes renting simple, affordable, and flexible.
        </p>
      </div>

      {/* 4 Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="bg-white rounded-3xl border border-slate-200/80 p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black text-slate-200">{s.num}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{s.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Guarantees Grid */}
      <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold">The RentEase Service Guarantee</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2">We treat your comfort as our highest priority.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-2">
            <ShieldCheck className="w-6 h-6 text-brand-400" />
            <h4 className="font-bold text-white">Quality Checked Items</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Each unit is meticulously inspected, cleaned, and sanitized before delivery.</p>
          </div>
          <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-2">
            <Wrench className="w-6 h-6 text-brand-400" />
            <h4 className="font-bold text-white">Complimentary Maintenance</h4>
            <p className="text-xs text-slate-400 leading-relaxed">No unexpected plumber or technician bills. We cover regular repairs 100%.</p>
          </div>
          <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-2">
            <RotateCcw className="w-6 h-6 text-brand-400" />
            <h4 className="font-bold text-white">Hassle-Free Deposit Refund</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Direct bank deposit refunds within 5-7 working days following product return.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-bold shadow-lg shadow-brand-500/25 transition active:scale-95"
        >
          <span>Get Started Now</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

    </div>
  );
};

export default HowItWorksPage;
