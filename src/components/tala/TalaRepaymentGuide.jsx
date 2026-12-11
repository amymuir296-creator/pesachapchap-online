import React, { useState } from 'react';
import { Copy, Check, TrendingUp, ShieldCheck, HelpCircle, ArrowRight, Smartphone } from 'lucide-react';

export default function TalaRepaymentGuide() {
  const [copiedPaybill, setCopiedPaybill] = useState(false);

  const handleCopyPaybill = () => {
    navigator.clipboard.writeText('851900');
    setCopiedPaybill(true);
    setTimeout(() => setCopiedPaybill(false), 2500);
  };

  const steps = [
    {
      num: '1',
      title: 'Open M-Pesa Menu',
      desc: 'Go to your Safaricom SIM Toolkit or M-Pesa App and tap Lipa na M-Pesa.',
    },
    {
      num: '2',
      title: 'Select Paybill',
      desc: 'Choose the Pay Bill option from the menu list.',
    },
    {
      num: '3',
      title: 'Enter Business No. 851900',
      desc: 'Type in Tala’s official business paybill number 851900.',
    },
    {
      num: '4',
      title: 'Account No: Your Phone Number',
      desc: 'Enter the mobile phone number you registered with Tala.',
    },
    {
      num: '5',
      title: 'Enter Amount & M-Pesa PIN',
      desc: 'Input your repayment amount, enter your PIN, and confirm.',
    },
  ];

  return (
    <section id="repayment" className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
            Seamless M-Pesa Repayment
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2e0b51] tracking-tight mb-4">
            How to Repay Your Tala Loan via Paybill
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Repaying on time boosts your credit score and helps you unlock larger credit limits up to <strong className="text-[#2e0b51]">Ksh 50,000</strong> with lower interest.
          </p>
        </div>

        {/* Paybill Highlight Card & Instruction Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Big Paybill Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#2e0b51] to-[#3f106f] text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#FF5500]/25 rounded-full blur-2xl pointer-events-none" />

            <span className="text-xs font-bold uppercase tracking-widest text-[#FFA07A] block mb-2">
              Official Safaricom M-Pesa Paybill
            </span>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 my-4">
              <span className="text-xs text-purple-200 block mb-1">Business Number</span>
              <div className="flex items-center justify-between gap-3">
                <span className="text-4xl sm:text-5xl font-black font-mono tracking-wider text-white">
                  851900
                </span>
                <button
                  onClick={handleCopyPaybill}
                  className={`p-3 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    copiedPaybill
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'bg-[#FF5500] hover:bg-[#E04B00] text-white'
                  }`}
                  title="Copy Paybill Number"
                >
                  {copiedPaybill ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm text-purple-100/90 pt-2">
              <div className="flex items-start gap-2.5">
                <span className="text-[#FF5500] font-bold">•</span>
                <p>
                  <strong>Account Number:</strong> Use the Safaricom phone number registered with your Tala account.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#FF5500] font-bold">•</span>
                <p>
                  <strong>Instant Balance Update:</strong> Tala updates your loan status immediately upon M-Pesa confirmation.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-[#FF5500] font-bold">•</span>
                <p>
                  <strong>Partial Repayments:</strong> You can pay in flexible installments before your due date.
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-purple-950/60 border border-purple-400/20 text-xs text-purple-200 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Borrowers who repay within terms receive up to <strong className="text-white">30% discount</strong> on fees for their next loan.
              </span>
            </div>
          </div>

          {/* Step-by-Step Flow */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-[#2e0b51] mb-2 flex items-center gap-2">
              <span>Step-by-step Repayment Instructions</span>
            </h3>

            <div className="space-y-4">
              {steps.map((st) => (
                <div
                  key={st.num}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-orange-50/40 border border-slate-100 hover:border-orange-200 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-[#2e0b51] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {st.num}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-0.5">{st.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Never send money to personal numbers
              </span>
              <span className="font-semibold text-[#2e0b51]">Paybill 851900 only</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
