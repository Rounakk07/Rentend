import React from 'react';
import { Link } from 'react-router-dom';
import { Armchair, Target, Heart, Award, Users, CheckCircle2 } from 'lucide-react';

const AboutUsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/20 mb-2">
          <Armchair className="w-7 h-7" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          About RentEase
        </h1>
        <p className="text-xl text-brand-600 font-semibold">
          "Rent Smart. Live Better."
        </p>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          RentEase was founded with a singular mission: to make premium furniture and appliances accessible to every student, working professional, and family across India without the burden of buying.
        </p>
      </div>

      {/* Story & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Redefining Urban Living in India
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            In today's fast-moving world, professionals relocate across cities like Bengaluru, Mumbai, and Hyderabad for careers. Buying expensive beds, sofas, and refrigerators means heavy upfront expenses and frantic resale when moving.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            RentEase transforms this model into a seamless monthly subscription. We handle sourcing, logistics, assembly, periodic maintenance, and return pickup. You simply enjoy a beautifully furnished home from day one.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div>
              <div className="text-2xl font-black text-brand-600">15,000+</div>
              <div className="text-xs text-slate-500 font-medium">Delighted Customers</div>
            </div>
            <div>
              <div className="text-2xl font-black text-brand-600">48 Hours</div>
              <div className="text-xs text-slate-500 font-medium">Turnaround Time</div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200">
          <img
            src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80"
            alt="Modern Work & Living Space"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Core Values */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm">
        <h3 className="text-2xl font-extrabold text-slate-900 text-center mb-10">Our Core Principles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-2 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto sm:mx-0">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">Uncompromising Quality</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every bed, sofa, and appliance is seasoned, sanitised, and tested to meet our Mint Condition promise.
            </p>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto sm:mx-0">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">Customer Obsessed</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              From free routine maintenance to prompt 100% deposit refunds, we put our customers first in every policy.
            </p>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto sm:mx-0">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">Zero Hidden Fees</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              What you see is what you pay. Transparent monthly rent, clear security deposit, and free doorstep delivery.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutUsPage;
