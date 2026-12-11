import React, { useState } from 'react';
import { Sparkles, Landmark, Briefcase, Smartphone, Eye, Zap, ChevronDown, ChevronUp } from 'lucide-react';

export default function DesignSwitcherBar({ activeDesign, onSelectDesign }) {
  const [collapsed, setCollapsed] = useState(false);

  const designs = [
    {
      id: 'tala-signup',
      name: 'Tala Sign-Up',
      tag: 'Exact Screenshot',
      icon: Zap,
      color: 'from-[#FF5500] to-[#2e0b51]',
    },
    {
      id: 'tala-landing',
      name: 'Tala Landing',
      tag: 'Full Website',
      icon: Landmark,
      color: 'from-[#2e0b51] to-[#FF5500]',
    },
    {
      id: 'loan',
      name: 'CrediFlow',
      tag: 'EMI / Finance',
      icon: Landmark,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      id: 'saas',
      name: 'AI SaaS',
      tag: 'Tech / Dark',
      icon: Sparkles,
      color: 'from-brand-500 to-cyan-500',
    },
    {
      id: 'agency',
      name: 'Agency Studio',
      tag: 'Bento Grid',
      icon: Briefcase,
      color: 'from-violet-500 to-fuchsia-500',
    },
    {
      id: 'mobile',
      name: 'Neobank App',
      tag: 'Consumer / Card',
      icon: Smartphone,
      color: 'from-blue-500 to-indigo-500',
    },
  ];

  if (collapsed) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setCollapsed(false)}
          className="bg-slate-900/95 hover:bg-slate-800 text-white border border-slate-700/80 rounded-full px-4 py-2 text-xs font-bold shadow-2xl flex items-center gap-2 transition-all hover:scale-105"
        >
          <Eye className="w-3.5 h-3.5 text-[#FF5500]" />
          <span>Switch Template</span>
          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4 pointer-events-none">
      <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-1.5 shadow-2xl shadow-black/80 flex items-center justify-between gap-1 overflow-x-auto">
        <div className="hidden sm:flex items-center gap-2 pl-3 pr-2 text-xs font-bold text-slate-400 shrink-0">
          <Eye className="w-4 h-4 text-[#FF5500]" />
          <span>Designs:</span>
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          {designs.map((d) => {
            const Icon = d.icon;
            const isActive = activeDesign === d.id;

            return (
              <button
                key={d.id}
                onClick={() => onSelectDesign(d.id)}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r text-white shadow-lg ring-1 ring-white/30 ' + d.color
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{d.name}</span>
                <span
                  className={`hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    isActive ? 'bg-white/20 text-white font-bold' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {d.tag}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setCollapsed(true)}
          className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg ml-1 shrink-0"
          title="Minimize switcher"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
