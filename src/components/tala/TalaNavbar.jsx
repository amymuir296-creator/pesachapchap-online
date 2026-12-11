import React, { useState } from 'react';
import { Phone, Menu, X, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import TalaLogo from './TalaLogo';

export default function TalaNavbar({ onOpenApply }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  // Exit Website handler
  const handleExitWebsite = () => {
    try {
      window.open('', '_self', '');
      window.close();
    } catch (e) {}
    window.location.href = 'https://www.google.com';
  };

  const navLinks = [
    { label: 'Instant Limit (Ksh 500 - 50k)', href: '#' },
    { label: 'M-Pesa in 5 Min', href: '#' },
    { label: 'CBK Licensed', href: '#' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <a href="#" className="flex items-center group">
            <TalaLogo />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-7">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-semibold text-slate-700 hover:text-[#FF5500] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenApply()}
              className="bg-[#FF5500] hover:bg-[#E04B00] text-white px-5 sm:px-6 py-2.5 rounded-full text-sm font-bold shadow-md shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="p-2 sm:p-2.5 rounded-full text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-all cursor-pointer flex items-center justify-center"
              title="Exit website"
              aria-label="Exit website"
            >
              <X className="w-5 h-5 stroke-[2.4]" />
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-colors"
              title="Exit website"
              aria-label="Exit website"
            >
              <X className="w-5 h-5 stroke-[2.4]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-5 pt-3 pb-6 shadow-xl animate-fade-in">
          <div className="flex flex-col space-y-3.5">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-slate-800 hover:text-[#FF5500] py-1 border-b border-slate-50"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApply();
                }}
                className="w-full bg-[#FF5500] hover:bg-[#E04B00] text-white py-3 rounded-full text-base font-bold shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
              >
                <span>Apply for Instant Loan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowExitModal(true);
                }}
                className="w-full py-2.5 rounded-full text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>Exit Website</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= EXIT WEBSITE CONFIRMATION MODAL ================= */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 text-center animate-scale-up relative">
            <button
              onClick={() => setShowExitModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 mx-auto flex items-center justify-center mb-3.5 shadow-xs">
              <X className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-1.5">Exit Website?</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed mb-5">
              Are you sure you want to exit Tala Loans? Your session will be closed.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="w-1/2 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={handleExitWebsite}
                className="w-1/2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-bold shadow-md shadow-red-500/20 cursor-pointer transition-colors"
              >
                Exit Website
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
