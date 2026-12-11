import React from 'react';
import { Check, X, Shield, Clock, FileText, Smartphone, UserCheck, ArrowRight } from 'lucide-react';

export default function TalaRequirements({ onOpenApply }) {
  const requirements = [
    {
      title: 'Valid Kenyan National ID',
      desc: 'You must be a Kenyan citizen of at least 18 years of age with an original National ID.',
      icon: UserCheck,
    },
    {
      title: 'Registered Safaricom M-Pesa Line',
      desc: 'An active Safaricom SIM card in your name with steady M-Pesa transaction activity.',
      icon: Smartphone,
    },
    {
      title: 'Android Phone or Web Access',
      desc: 'Access via our Android app or fast web application to apply from anywhere in Kenya.',
      icon: Clock,
    },
  ];

  return (
    <section id="requirements" className="py-20 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-[#2e0b51] text-xs font-bold uppercase tracking-wider mb-3">
            Eligibility Check
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2e0b51] tracking-tight mb-4">
            Simple Requirements, Zero Hassle
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            No endless documents, no physical collateral, no waiting for committee meetings. If you have an ID and a phone, you're ready.
          </p>
        </div>

        {/* 3 Requirement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {requirements.map((req, idx) => {
            const Icon = req.icon;
            return (
              <div
                key={req.title}
                className="bg-slate-50 border border-slate-200 rounded-3xl p-7 flex flex-col items-start hover:border-[#FF5500]/40 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#2e0b51] text-white flex items-center justify-center mb-5 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#2e0b51] mb-2">{req.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{req.desc}</p>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                  <Check className="w-4 h-4" />
                  <span>100% Digital Verification</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison: Tala vs Traditional Banks */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10">
          <h3 className="text-2xl font-extrabold text-[#2e0b51] text-center mb-8">
            Why Millions of Kenyans Choose Tala Over Traditional Banks
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider">
                  <th className="py-4 px-4">Feature</th>
                  <th className="py-4 px-4 text-[#FF5500] font-black bg-orange-50/70 rounded-t-xl">
                    Tala Kenya
                  </th>
                  <th className="py-4 px-4 text-slate-600">Traditional Bank Loans</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                <tr>
                  <td className="py-4 px-4 font-semibold text-slate-800">Application Speed</td>
                  <td className="py-4 px-4 font-bold text-[#2e0b51] bg-orange-50/40">
                    Under 5 Minutes
                  </td>
                  <td className="py-4 px-4 text-slate-600">3 to 14 Business Days</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-slate-800">Physical Paperwork</td>
                  <td className="py-4 px-4 font-bold text-emerald-600 bg-orange-50/40">
                    Zero Paperwork
                  </td>
                  <td className="py-4 px-4 text-slate-600">Payslips, utility bills, photos</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-slate-800">Guarantors / Collateral</td>
                  <td className="py-4 px-4 font-bold text-emerald-600 bg-orange-50/40">
                    None Required
                  </td>
                  <td className="py-4 px-4 text-slate-600">2-3 guarantors or title deed / logbook</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-slate-800">Disbursement Channel</td>
                  <td className="py-4 px-4 font-bold text-[#FF5500] bg-orange-50/40">
                    Instant M-Pesa Wallet
                  </td>
                  <td className="py-4 px-4 text-slate-600">Bank account clearing (1-3 days)</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-slate-800">First-Time Limit</td>
                  <td className="py-4 px-4 font-bold text-[#2e0b51] bg-orange-50/40 rounded-b-xl">
                    Up to Ksh 10,000
                  </td>
                  <td className="py-4 px-4 text-slate-600">Often requires 6-month bank statement</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onOpenApply()}
              className="bg-[#2e0b51] hover:bg-[#3f106f] text-white px-8 py-3.5 rounded-full text-sm font-bold shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Apply for Quick Pre-Approval</span>
              <ArrowRight className="w-4 h-4 text-[#FF5500]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
