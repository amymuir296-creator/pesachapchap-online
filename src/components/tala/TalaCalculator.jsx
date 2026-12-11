import React, { useState } from 'react';
import { Calculator, ArrowRight, Check, ShieldCheck, Sparkles, Smartphone, Calendar, Info } from 'lucide-react';

export default function TalaCalculator({ onOpenApply }) {
  const [loanAmount, setLoanAmount] = useState(10000);
  const [loanDays, setLoanDays] = useState(30);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [checkStatus, setCheckStatus] = useState(null); // null | 'checking' | 'verified'

  const quickAmounts = [1000, 3000, 5000, 10000, 25000, 50000];
  const durationOptions = [
    { days: 21, rate: 0.07, label: '21 Days' },
    { days: 30, rate: 0.09, label: '30 Days' },
    { days: 60, rate: 0.15, label: '60 Days' },
    { days: 90, rate: 0.21, label: '90 Days' },
  ];

  const currentDuration = durationOptions.find((d) => d.days === loanDays) || durationOptions[1];
  const feeAmount = Math.round(loanAmount * currentDuration.rate);
  const totalRepay = loanAmount + feeAmount;

  // Compute estimated due date
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + loanDays);
  const formattedDueDate = dueDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleQuickCheck = (e) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 9) return;
    setCheckStatus('checking');
    setTimeout(() => {
      setCheckStatus('verified');
    }, 1000);
  };

  return (
    <section id="calculator" className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-[#2e0b51] text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-[#FF5500]" />
            Transparent Borrowing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2e0b51] tracking-tight mb-4">
            Customise Your Tala Loan
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Choose how much you want to borrow and when you want to repay. No hidden fees, no compounding surprises.
          </p>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Sliders & Controls */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
            
            {/* Amount Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold text-slate-700">
                  Select Loan Amount
                </label>
                <div className="text-2xl font-black text-[#2e0b51]">
                  Ksh {loanAmount.toLocaleString()}
                </div>
              </div>

              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#FF5500]"
              />

              <div className="flex justify-between text-xs text-slate-400 font-semibold mt-2">
                <span>Ksh 500</span>
                <span className="text-purple-900 font-bold">First-timer limit: Ksh 10,000</span>
                <span>Ksh 50,000</span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-4">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setLoanAmount(amt)}
                    className={`py-2 px-2 text-xs font-bold rounded-xl transition-all ${
                      loanAmount === amt
                        ? 'bg-[#2e0b51] text-white shadow-md'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    Ksh {amt >= 1000 ? `${amt / 1000}k` : amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Repayment Term Selection */}
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-3">
                Select Repayment Duration
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {durationOptions.map((term) => (
                  <button
                    key={term.days}
                    onClick={() => setLoanDays(term.days)}
                    className={`p-3.5 rounded-2xl border text-center transition-all ${
                      loanDays === term.days
                        ? 'border-[#FF5500] bg-orange-50/50 shadow-sm ring-2 ring-[#FF5500]/20'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="text-base font-extrabold text-[#2e0b51]">
                      {term.label}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      Fixed {(term.rate * 100).toFixed(0)}% fee
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Limit Pre-Qualification Check */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-50 to-orange-50 border border-purple-100/80">
              <div className="flex items-center gap-2 mb-2">
                <Smartphone className="w-4 h-4 text-[#FF5500]" />
                <span className="text-xs font-bold text-[#2e0b51] uppercase tracking-wider">
                  Check Your Safaricom M-Pesa Pre-Qualification
                </span>
              </div>
              <p className="text-xs text-slate-600 mb-3">
                Enter your Safaricom phone number to check your instant eligible credit limit without affecting your credit rating.
              </p>

              <form onSubmit={handleQuickCheck} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    +254
                  </span>
                  <input
                    type="tel"
                    placeholder="712 345 678"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      setCheckStatus(null);
                    }}
                    maxLength={10}
                    className="w-full pl-14 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#FF5500] focus:ring-1 focus:ring-[#FF5500]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={checkStatus === 'checking'}
                  className="bg-[#2e0b51] hover:bg-[#3e116b] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 shrink-0"
                >
                  {checkStatus === 'checking' ? 'Checking...' : 'Check Limit'}
                </button>
              </form>

              {checkStatus === 'verified' && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between animate-fade-in text-xs">
                  <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Number Qualified! You qualify for up to <strong>Ksh 10,000</strong> today.</span>
                  </div>
                  <button
                    onClick={() => onOpenApply(10000, phoneNumber)}
                    className="text-[#FF5500] hover:text-[#E04B00] font-bold underline shrink-0 ml-2"
                  >
                    Claim Limit →
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Loan Summary & Confirmation Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#2e0b51] to-[#1c0634] text-white p-7 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
            {/* Ambient background blur */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF5500]/20 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-200">
                Loan Quotation Summary
              </span>
              <span className="text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                Instant Decision
              </span>
            </div>

            {/* Big Disbursed Amount */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <span className="text-xs text-purple-200/80 block mb-1">
                Amount Sent to Your M-Pesa:
              </span>
              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                Ksh {loanAmount.toLocaleString()}
              </div>
              <span className="text-xs text-emerald-400 font-medium mt-1 inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> 100% full disbursement, zero upfront deductions
              </span>
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-3.5 text-sm mb-6 pb-6 border-b border-white/10">
              <div className="flex justify-between text-purple-100">
                <span>Principal Borrowed</span>
                <span className="font-semibold text-white">Ksh {loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-purple-100">
                <span>Tala Service Fee ({(currentDuration.rate * 100).toFixed(0)}%)</span>
                <span className="font-semibold text-white">Ksh {feeAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-purple-100">
                <span>Repayment Period</span>
                <span className="font-semibold text-white">{loanDays} Days</span>
              </div>
              <div className="flex justify-between text-purple-100">
                <span>Repayment Due Date</span>
                <span className="font-semibold text-[#FFA07A] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {formattedDueDate}
                </span>
              </div>
              <div className="flex justify-between text-purple-100">
                <span>Repayment Method</span>
                <span className="font-mono text-emerald-300 font-bold">Paybill 851900</span>
              </div>
            </div>

            {/* Total Repayment */}
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-purple-300 font-bold block">
                  Total Amount to Repay:
                </span>
                <span className="text-2xl sm:text-3xl font-black text-white">
                  Ksh {totalRepay.toLocaleString()}
                </span>
              </div>
              <div className="text-right text-[11px] text-purple-300">
                Due on {formattedDueDate}
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => onOpenApply(loanAmount, phoneNumber)}
              className="w-full bg-[#FF5500] hover:bg-[#E04B00] active:scale-[0.98] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Ksh {loanAmount.toLocaleString()} in M-Pesa</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-center text-xs text-purple-200/70 mt-4 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Central Bank of Kenya (CBK) Licensed & Safeguarded
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
