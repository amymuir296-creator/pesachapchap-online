import React, { useState } from 'react';
import { Check, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import { pricingPlans } from '../data/mockData';

export default function Pricing({ onOpenAuth }) {
  const [isAnnual, setIsAnnual] = useState(true);
  const [teamSize, setTeamSize] = useState(15);

  // Simple ROI estimation: Average developer salary $140k (~$70/hr).
  // Assuming 6 hours saved per engineer/month on AI infra debugging and prompt optimization
  const monthlySavings = teamSize * 6 * 70;

  return (
    <section id="pricing" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Predictable Plans for Every Stage
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Start with our generous free tier or upgrade to unlock enterprise scale, dedicated edge mesh, and sub-20ms SLAs.
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="mt-8 inline-flex items-center gap-3 p-1 rounded-full bg-slate-900 border border-slate-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                !isAnnual ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all ${
                isAnnual ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.isPopular
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900/90 to-brand-950/40 border-2 border-brand-500 shadow-2xl shadow-brand-500/20 lg:-translate-y-2'
                    : 'bg-slate-900/50 border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Popular Pill */}
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 text-white text-xs font-extrabold tracking-wide uppercase shadow-lg shadow-brand-500/40">
                    Recommended Choice
                  </div>
                )}

                <div>
                  {/* Title & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {plan.badge}
                    </span>
                  </div>

                  <p className="text-sm text-slate-400 mb-6 min-h-[40px]">{plan.description}</p>

                  {/* Price display */}
                  <div className="mb-6 pb-6 border-b border-slate-800">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white font-mono">
                        ${price}
                      </span>
                      <span className="text-sm font-medium text-slate-400">
                        {price === 0 ? 'forever' : isAnnual ? '/mo (billed annually)' : '/month'}
                      </span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
                      Included Capabilities:
                    </div>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onOpenAuth('signup', plan.name)}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-brand-600 via-indigo-600 to-cyan-500 hover:from-brand-500 hover:to-cyan-400 text-white shadow-lg shadow-brand-500/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive ROI Calculator Widget */}
        <div className="mt-16 p-8 rounded-3xl bg-slate-900/60 border border-slate-800 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-md">
              <h3 className="text-xl font-bold text-white">Interactive Team ROI Calculator</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Slide to specify your engineering team size and see how much overhead NexusAI cuts through autonomous workflow and prompt caching.
              </p>
              
              <div className="pt-2">
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Engineers Building with AI:</span>
                  <span className="font-mono text-brand-400 text-sm">{teamSize} developers</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="100"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full accent-brand-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="w-full md:w-auto p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center sm:text-left min-w-[260px]">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Estimated Monthly Value
              </div>
              <div className="text-3xl font-black text-emerald-400 font-mono mt-1 mb-2">
                ${monthlySavings.toLocaleString()} / mo
              </div>
              <div className="text-xs text-slate-400">
                ≈ {(teamSize * 6).toLocaleString()} engineering hours reclaimed
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
