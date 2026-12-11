import React from 'react';
import { Star, CheckCircle, Quote, Smartphone, Users, Award } from 'lucide-react';

export default function TalaTestimonials() {
  const testimonials = [
    {
      name: 'Grace Wanjiku',
      location: 'Nairobi (Gikomba Market)',
      role: 'Fashion Boutique Owner',
      amount: 'Ksh 25,000 Loan',
      quote: 'Tala has been my go-to partner for emergency stock replenishment. Whenever a fresh shipment arrives and my cash is tied up, I receive the money in M-Pesa in literally 3 minutes.',
      rating: 5,
    },
    {
      name: 'Kevin Omondi',
      location: 'Mombasa (Nyali)',
      role: 'Freelance Graphic Designer',
      amount: 'Ksh 35,000 Loan',
      quote: 'What I appreciate most is the absolute transparency. You see the repayment fee upfront, no hidden deductions or confusing jargon. Repaying via 851900 is totally stress-free.',
      rating: 5,
    },
    {
      name: 'Sarah Chebet',
      location: 'Eldoret',
      role: 'Dairy Farmer & Agribusiness',
      amount: 'Ksh 18,000 Loan',
      quote: 'I started with an initial limit of Ksh 3,000 three years ago. By paying back on time, my limit steadily grew to over Ksh 40,000. Tala is truly reliable when school fees or farm inputs are due.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-[#FF5500] text-xs font-bold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5" />
            10,000,000+ Kenyans Trust Tala
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2e0b51] tracking-tight mb-4">
            Real Stories From Real Borrowers
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            See how small business owners, farmers, and professionals across Kenya use Tala to bridge cash flow gaps.
          </p>
        </div>

        {/* Rating Metrics Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-12 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="text-5xl font-black text-[#2e0b51]">4.8</div>
            <div>
              <div className="flex text-amber-400 gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-500">
                Over 150,000+ Play Store Reviews
              </span>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#2e0b51] flex items-center justify-center font-bold">
              10M+
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-slate-900">Total Borrowers</div>
              <div className="text-xs text-slate-500">Across Kenya since 2014</div>
            </div>
          </div>

          <div className="h-8 w-px bg-slate-200 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF5500] flex items-center justify-center font-bold">
              5 Min
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-slate-900">Average Speed</div>
              <div className="text-xs text-slate-500">From sign-up to M-Pesa cash</div>
            </div>
          </div>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="bg-white border border-slate-200/90 rounded-3xl p-7 shadow-sm flex flex-col justify-between hover:border-[#FF5500]/50 hover:shadow-xl transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-[#FF5500] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">
                    {t.amount}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-purple-200 mb-2" />

                <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#2e0b51]">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role} • {t.location}</p>
                </div>
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
