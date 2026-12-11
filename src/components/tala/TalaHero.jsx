import React from 'react';
import { ArrowRight, Zap, ShieldCheck, Clock, CheckCircle2, Sparkles, Smartphone } from 'lucide-react';

export default function TalaHero({ onOpenApply }) {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden bg-gradient-to-b from-[#2a0849] via-[#3a1062] to-[#22053c] text-white">
      {/* Decorative ambient glowing background highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-purple-600/25 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Subtle background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Top Trust Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-purple-100 mb-6 sm:mb-8 animate-fade-in shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-[#FF5500] animate-ping" />
          <span className="text-white font-medium">Kenya’s #1 Trusted Mobile Credit Provider</span>
          <span className="text-purple-200/60">•</span>
          <span className="text-[#FFA07A] font-bold">CBK Regulated</span>
        </div>

        {/* Hero Main Heading - Exactly Matching User Image */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight text-white max-w-4xl leading-[1.12] mb-5 sm:mb-6">
          Instant Cash When You Need It
        </h1>

        {/* Hero Subtitle - Exactly Matching User Image */}
        <p className="text-base sm:text-lg md:text-xl text-purple-100/90 max-w-2xl leading-relaxed mb-8 sm:mb-10 font-normal">
          Get M-Pesa loans in minutes with our fast, secure, and paperless application process. No hidden fees, no unnecessary paperwork.
        </p>

        {/* Hero CTA Button - Exactly Matching User Image */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-14 sm:mb-16">
          <button
            onClick={() => onOpenApply()}
            className="group inline-flex items-center justify-center gap-3 bg-[#FF5500] hover:bg-[#E04B00] active:scale-[0.98] text-white px-9 sm:px-11 py-4 rounded-full text-base sm:text-lg font-bold shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-200 cursor-pointer"
          >
            <span>Apply Now</span>
            <span className="text-xl leading-none transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>

          <button
            onClick={() => onOpenApply()}
            className="text-sm font-semibold text-purple-200 hover:text-white underline underline-offset-4 decoration-purple-300/40 hover:decoration-white transition-all py-2 cursor-pointer"
          >
            Check Instant Eligibility & Limits
          </button>
        </div>

        {/* Feature Cards Showcase */}
        <div className="w-full max-w-3xl mt-2 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch text-slate-800">
          
          {/* Card 1: Instant Limit Card */}
          <div className="bg-white rounded-3xl p-7 sm:p-8 border-2 border-[#FF5500] shadow-2xl shadow-black/25 flex flex-col items-center text-center relative transform md:-translate-y-2 hover:-translate-y-3 transition-transform duration-300">
            {/* Top highlight badge */}
            <div className="absolute -top-3.5 bg-[#FF5500] text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-0.5 rounded-full shadow-md">
              Instant Limit
            </div>

            {/* Title: Ksh 500 - 50,000 */}
            <div className="text-[#2e0b51] font-black text-3xl sm:text-4xl tracking-tight leading-tight mb-4">
              <div>Ksh 500 -</div>
              <div>50,000</div>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Flexible loan amounts with competitive rates. First-time borrowers qualify for up to Ksh 10,000.
            </p>

            <div className="mt-6 pt-5 border-t border-slate-100 w-full flex items-center justify-between text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1 text-[#2e0b51]">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5500]" />
                Zero collateral
              </span>
              <span className="text-emerald-600 font-bold">No paperwork</span>
            </div>
          </div>

          {/* Card 2: Instant M-Pesa Disbursement */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-7 sm:p-8 border border-white/20 shadow-xl shadow-black/20 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 shadow-sm">
              <Zap className="w-6 h-6 fill-current" />
            </div>

            <div className="text-[#2e0b51] font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight mb-3">
              M-Pesa in <br />
              5 Minutes
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Direct cash disbursement straight to your Safaricom line 24/7. No bank visits, queues, or delays.
            </p>

            <div className="mt-6 pt-5 border-t border-slate-100 w-full flex items-center justify-between text-xs font-semibold text-slate-500">
              <span className="text-slate-700">M-Pesa Verified</span>
              <span className="text-emerald-600 font-bold">24/7 Instant</span>
            </div>
          </div>

        </div>

        {/* Micro reassurance badges below hero cards */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-purple-200/90 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Over 10M+ Kenyans Trust Tala</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Central Bank of Kenya (CBK) Licensed</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>256-bit Bank Grade Security</span>
          </div>
        </div>

      </div>
    </section>
  );
}
