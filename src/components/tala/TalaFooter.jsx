import React from 'react';
import TalaLogo from './TalaLogo';
import { ShieldCheck, Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function TalaFooter({ onOpenApply }) {
  return (
    <footer className="bg-[#1b052f] text-slate-300 pt-16 pb-12 border-t border-purple-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-purple-900/50">
          
          {/* Brand & Regulatory Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white inline-block px-3 py-1.5 rounded-2xl shadow-sm">
              <TalaLogo />
            </div>

            <p className="text-xs text-purple-200/80 leading-relaxed max-w-sm">
              Tala is Kenya’s pioneering digital financial service offering fast, collateral-free credit directly to M-Pesa. Empowering millions of Kenyans with transparent, accessible financial tools since 2014.
            </p>

            <div className="flex items-center gap-2 p-3 bg-white/5 border border-white/10 rounded-2xl text-xs text-purple-100 max-w-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Licensed and regulated by the <strong>Central Bank of Kenya (CBK)</strong> as an authorized Digital Credit Provider.
              </span>
            </div>
          </div>

          {/* Column 2: Loan Products */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Loan Products
            </h4>
            <ul className="space-y-2.5 text-xs text-purple-200/70">
              <li>
                <button onClick={() => onOpenApply()} className="hover:text-white transition-colors text-left">First-Time Loans (Up to 10k)</button>
              </li>
              <li>
                <button onClick={() => onOpenApply()} className="hover:text-white transition-colors text-left">Personal Credit Limit (Up to 50k)</button>
              </li>
              <li>
                <button onClick={() => onOpenApply()} className="hover:text-white transition-colors text-left">Flexible Terms (2 Months Term)</button>
              </li>
              <li>
                <button onClick={() => onOpenApply()} className="hover:text-white transition-colors text-left">Instant M-Pesa Disbursement</button>
              </li>
              <li>
                <button
                  onClick={() => onOpenApply()}
                  className="text-[#FF5500] font-bold hover:underline cursor-pointer"
                >
                  Apply Online Now →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Repayment & Paybill */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              M-Pesa Repayment
            </h4>
            <ul className="space-y-2.5 text-xs text-purple-200/70">
              <li>
                <span>Lipa na M-Pesa Paybill:</span>
                <span className="block font-mono font-bold text-white text-sm mt-0.5">851900</span>
              </li>
              <li>
                <span>Account Number:</span>
                <span className="block font-semibold text-white">Your Registered Phone</span>
              </li>
              <li>
                <span className="text-purple-300">Step-by-step Paybill 851900</span>
              </li>
              <li>
                <span className="text-purple-300">Early Repayment Discounts</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Customer Support
            </h4>
            <div className="space-y-3 text-xs text-purple-200/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF5500] shrink-0 mt-0.5" />
                <span>Eden Square, Chiromo Road, Westlands, Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF5500] shrink-0" />
                <a href="mailto:support@tala.co.ke" className="hover:text-white transition-colors">
                  support@tala.co.ke
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF5500] shrink-0" />
                <span>+254 700 000 851</span>
              </div>
              <div className="text-[11px] text-purple-300/60 pt-1">
                Mon - Sat: 8:00 AM - 6:00 PM
              </div>
            </div>
          </div>

        </div>

        {/* Regulatory & Legal Fine Print */}
        <div className="py-6 border-b border-purple-900/30 text-[11px] text-purple-300/60 leading-relaxed space-y-2">
          <p>
            * Disclaimer: Loan amounts, interest rates, and loan terms are subject to eligibility checks and risk scoring in accordance with Tala credit policies. First-time customers can access limits of up to Ksh 10,000, with established repeat borrowers qualifying for limits up to Ksh 50,000. Interest and one-time service fees range between 5% and 21% flat depending on the selected repayment tenure (21 to 90 days), with zero hidden disbursement fees.
          </p>
          <p>
            Tala is committed to ethical lending practices and consumer protection. We do not engage in unauthorized debt shaming, excessive penalty compounding, or aggressive collection practices.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-300/60 gap-4">
          <p>© {new Date().getFullYear()} Inventure Mobile Limited (Tala Kenya). All rights reserved.</p>
          
          <div className="flex items-center space-x-6 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">CBK Regulations</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
