import React from 'react';
import { 
  Cpu, 
  Activity, 
  ShieldCheck, 
  Globe, 
  GitBranch, 
  TrendingDown,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { coreFeatures } from '../data/mockData';

const iconMap = {
  Cpu: Cpu,
  Activity: Activity,
  ShieldCheck: ShieldCheck,
  Globe: Globe,
  GitBranch: GitBranch,
  TrendingDown: TrendingDown,
};

export default function Features({ onOpenAuth }) {
  return (
    <section id="features" className="py-24 relative bg-slate-950/70 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Architected for Hyper-Scale
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Everything You Need to Deploy Production AI
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Ditch fragile wrapper scripts and brittle glue code. NexusAI delivers a unified control plane engineered for mission-critical reliability.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreFeatures.map((feat) => {
            const Icon = iconMap[feat.icon] || Cpu;
            return (
              <div
                key={feat.id}
                className="group relative p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:shadow-brand-950/50 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div>
                  {/* Top Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700/60">
                      {feat.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
                </div>

                {/* Footer Metric */}
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-cyan-400">{feat.metrics}</span>
                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="text-xs font-semibold text-slate-400 group-hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Integration Architecture Highlight Banner */}
        <div id="architecture" className="mt-16 rounded-2xl p-8 sm:p-10 bg-gradient-to-r from-slate-900/90 via-brand-950/30 to-slate-900/90 border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="px-3 py-1 rounded-md bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-wider">
              Works with Your Stack
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Two Lines of Code to Switch
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Drop in our SDK or update your OpenAI / Anthropic base URL. No rewrites, no proprietary lock-in. Full backwards-compatible streaming telemetry.
            </p>
          </div>
          <div className="w-full lg:w-auto bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 shadow-2xl">
            <div className="text-slate-500 mb-2"># Install CLI / SDK</div>
            <div className="text-emerald-400">$ npm install @nexusai/sdk</div>
            <div className="text-slate-500 mt-3 mb-1">// Initialize client in 2 lines</div>
            <div className="text-brand-300">import {`{ NexusAI }`} from '@nexusai/sdk';</div>
            <div className="text-slate-300">const client = new NexusAI({`{ apiKey: process.env.NEXUS_KEY }`});</div>
          </div>
        </div>
      </div>
    </section>
  );
}
