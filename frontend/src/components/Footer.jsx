import React from 'react';
import { Link } from 'react-router-dom';
import {
  Armchair,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Mail,
  Phone,
  MapPin,
  Heart
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      {/* Trust badges banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-slate-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Free Delivery & Setup</h4>
              <p className="text-xs text-slate-400">Doorstep setup in 48 hours</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Mint Condition Guarantee</h4>
              <p className="text-xs text-slate-400">Quality-checked & sanitized</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Easy Returns & Refund</h4>
              <p className="text-xs text-slate-400">100% refundable security deposit</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800 text-brand-400 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Free Maintenance</h4>
              <p className="text-xs text-slate-400">Zero cost on-site repairs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-md">
                <Armchair className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">Rent<span className="text-brand-500">Ease</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              India's preferred monthly furniture & home appliance rental platform. Furnish your dream home affordably with zero commitment and maximum flexibility.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
                <span>100 Feet Rd, Indiranagar, Bengaluru, KA 560038</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <span>+91 80 4920 0000 (Mon - Sun, 9am - 8pm)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <span>support@rentease.in</span>
              </div>
            </div>
          </div>

          {/* Furniture links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Furniture Rentals</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/catalog?category=beds" className="hover:text-brand-400 transition">Beds & Mattresses</Link></li>
              <li><Link to="/catalog?category=sofas" className="hover:text-brand-400 transition">Living Room Sofas</Link></li>
              <li><Link to="/catalog?category=tables" className="hover:text-brand-400 transition">Dining & Coffee Tables</Link></li>
              <li><Link to="/catalog?category=chairs" className="hover:text-brand-400 transition">Ergonomic Chairs</Link></li>
              <li><Link to="/catalog?category=wardrobes" className="hover:text-brand-400 transition">Storage Wardrobes</Link></li>
              <li><Link to="/catalog?category=study-tables" className="hover:text-brand-400 transition">Study & WFH Desks</Link></li>
            </ul>
          </div>

          {/* Appliances links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Appliances</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/catalog?category=refrigerators" className="hover:text-brand-400 transition">Refrigerators</Link></li>
              <li><Link to="/catalog?category=washing-machines" className="hover:text-brand-400 transition">Washing Machines</Link></li>
              <li><Link to="/catalog?category=televisions" className="hover:text-brand-400 transition">Smart LED Televisions</Link></li>
              <li><Link to="/catalog?category=air-conditioners" className="hover:text-brand-400 transition">Inverter Air Conditioners</Link></li>
              <li><Link to="/catalog?category=microwaves" className="hover:text-brand-400 transition">Convection Microwaves</Link></li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">RentEase</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/how-it-works" className="hover:text-brand-400 transition">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-brand-400 transition">About Us</Link></li>
              <li><Link to="/dashboard" className="hover:text-brand-400 transition">Customer Portal</Link></li>
              <li><Link to="/login" className="hover:text-brand-400 transition">Login / Register</Link></li>
              <li><Link to="/admin" className="hover:text-brand-400 transition">Admin Console</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 RentEase Inc. All rights reserved. "Rent Smart. Live Better."</p>
        <p className="flex items-center gap-1">
          Designed with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for modern living.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
