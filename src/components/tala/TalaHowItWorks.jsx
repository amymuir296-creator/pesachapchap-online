import React from 'react';
import { Smartphone, CheckCircle, Zap, ArrowRight, Shield, Award, Users } from 'lucide-react';

export default function TalaHowItWorks({ onOpenApply }) {
  const steps = [
    {
      step: '01',
      title: 'Sign Up with Safaricom & ID',
      desc: 'Enter your phone number and Kenyan National ID. No collaterals, guarantors, or bank statements required.',
      icon: Smartphone,
      color: 'bg-purple-100 text-[#2e0b51]',
    },
    {
      step: '02',
      title: 'Get Approved in 5 Minutes',
      desc: 'Our automated scoring assesses your credit history in real time and unlocks a personalized limit up to Ksh 50,000.',
      icon: Zap,
      color: 'bg-orange-100 text-[#FF5500]',
    },
    {
      step: '03',
      title: 'Receive M-Pesa Cash Instantly',
      desc: 'Accept the terms and the cash is immediately credited directly into your M-Pesa wallet. 24 hours a day, 7 days a week.',
      icon: CheckCircle,
      color: 'bg-emerald-100 text-emerald-600',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-[#FF5500] text-xs font-bold uppercase tracking-wider mb-3">
            Fast & Paperless
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2e0b51] tracking-tight mb-4">
            How to Get a Tala Loan in 3 Simple Steps
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Say goodbye to endless bank queues, stacks of photocopies, and days of waiting. With Tala, your smartphone is your financial branch.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-slate-50 border border-slate-200/80 rounded-3xl p-8 relative flex flex-col justify-between hover:border-[#FF5500]/50 hover:shadow-xl transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-slate-300 group-hover:text-[#FF5500] transition-colors">
                      {item.step}
                    </span>
                    <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#2e0b51] mb-3 group-hover:text-[#FF5500] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-[#2e0b51]">
                  <span>Step {idx + 1} of 3</span>
                  <ArrowRight className="w-4 h-4 ml-auto text-slate-400 group-hover:text-[#FF5500] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Realistic Interactive Simulation Card: M-Pesa SMS Confirmation */}
        <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-purple-900 to-[#2e0b51] rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-[#FF5500]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFA07A]">
                Instant Notification Experience
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Funds in your M-Pesa before you close the screen.
              </h3>
              <p className="text-purple-200/90 text-sm leading-relaxed">
                When you tap accept, our Safaricom Daraja API integration immediately releases your cash. You'll get the official M-Pesa SMS notification within seconds.
              </p>
              
              <div className="pt-2">
                <button
                  onClick={() => onOpenApply()}
                  className="bg-[#FF5500] hover:bg-[#E04B00] text-white px-7 py-3 rounded-full text-sm font-bold shadow-lg shadow-orange-500/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Experience Fast Approval</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* M-Pesa SMS Message mockup */}
            <div className="md:col-span-5">
              <div className="bg-slate-900/95 border border-purple-500/30 rounded-2xl p-4 sm:p-5 shadow-inner font-mono text-xs text-slate-200">
                <div className="flex items-center justify-between text-[11px] text-emerald-400 border-b border-slate-800 pb-2 mb-3">
                  <span className="font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    MPESA • Just Now
                  </span>
                  <span>Safaricom</span>
                </div>
                <div className="text-slate-100 leading-relaxed text-[11px] sm:text-xs">
                  <p className="mb-2">
                    <strong className="text-emerald-400">RC837X91QP Confirmed.</strong> You have received <strong className="text-white">Ksh10,000.00</strong> from <strong className="text-[#FFA07A]">TALA (INVENTURE MOBILE)</strong> on 30/11/26 at 5:12 PM.
                  </p>
                  <p className="text-slate-400 text-[10px]">
                    New M-PESA balance is Ksh 14,850.00. Transaction cost, Ksh 0.00.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
