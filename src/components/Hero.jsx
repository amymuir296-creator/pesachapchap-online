import React, { useState } from 'react';
import { ArrowRight, Play, CheckCircle2, Star, Shield, Zap, Terminal, Sparkles } from 'lucide-react';
import { heroStats, clientLogos } from '../data/mockData';

export default function Hero({ onOpenAuth, onWatchDemo }) {
  const [activeTab, setActiveTab] = useState('pipeline');

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial gradients & glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-brand-600/20 via-violet-600/15 to-cyan-500/20 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Top Pill Announcement */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 shadow-inner backdrop-blur-md group cursor-pointer hover:border-brand-500/50 transition-all">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-xs font-semibold text-slate-300">
              <span className="text-cyan-400 font-bold">New Release:</span> Autonomous Multi-Agent Mesh 2.4 is Live
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-cyan-400 transition-all" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12]">
            Build, Ship & Scale{' '}
            <span className="bg-gradient-to-r from-brand-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
              Autonomous AI Systems
            </span>{' '}
            with Zero Friction
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            The enterprise-grade orchestration platform to chain models, enforce sub-millisecond guardrails, and slash GPU inference costs by up to 68%.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-cyan-500 hover:from-brand-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-brand-600/30 hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 group"
            >
              <Sparkles className="w-5 h-5 text-cyan-200" />
              <span>Start Free 14-Day Trial</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onWatchDemo}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 text-slate-200 font-semibold text-base backdrop-blur-md transition-all flex items-center justify-center gap-2.5 group"
            >
              <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-3 h-3 text-brand-400 fill-brand-400" />
              </div>
              <span>Explore Interactive Demo</span>
            </button>
          </div>

          {/* Trust points */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-400 pt-2">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Deploy in under 3 minutes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>SOC2 Type II & HIPAA certified</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive Dashboard Mockup */}
        <div className="mt-14 relative max-w-5xl mx-auto">
          {/* Glass Card Container */}
          <div className="relative rounded-2xl border border-slate-800 bg-slate-950/80 shadow-2xl shadow-brand-950/80 backdrop-blur-xl overflow-hidden p-2 sm:p-4">
            {/* Top Browser Bar */}
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-slate-800/80 bg-slate-900/60 rounded-t-xl mb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-brand-400" />
                  nexus-orchestrator.prod.internal
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Cluster Healthy: 32 Nodes
                </span>
              </div>
            </div>

            {/* Dashboard Content Mock */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-2 sm:p-3">
              {/* Left Column: Flow Nodes */}
              <div className="lg:col-span-2 space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-800/60">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-brand-400" />
                    Live Multi-Agent Execution Graph
                  </h3>
                  <span className="text-xs font-mono text-slate-400">Run ID: #9842a-live</span>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-mono text-xs font-bold">
                        01
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Semantic Intent Ingestion</div>
                        <div className="text-[11px] text-slate-400">Embedding Cache Hit (cosine: 0.982)</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                      2.4ms • Cached
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-800/80 border border-brand-500/40 flex items-center justify-between shadow-lg shadow-brand-500/10">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-300 font-mono text-xs font-bold">
                        02
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                          Autonomous Reasoner & Code Synthesizer
                          <span className="inline-block w-2 h-2 rounded-full bg-brand-400 animate-ping" />
                        </div>
                        <div className="text-[11px] text-slate-400">Streaming tokens via DeepSeek & Claude 3.5</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30">
                      Executing (48 t/s)
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-700/40 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold">
                        03
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-300">Safety, Red-Team & PII Redactor</div>
                        <div className="text-[11px] text-slate-400">Zero policy violations detected</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-700 text-slate-300 font-semibold">
                      Passed Shield
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Metrics */}
              <div className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-cyan-400" />
                    Performance Metrics
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-700/50">
                      <div className="text-[11px] text-slate-400">Global P99 Latency</div>
                      <div className="text-2xl font-black text-cyan-400 font-mono">14.8 ms</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">↓ 64% vs Direct Provider</div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-700/50">
                      <div className="text-[11px] text-slate-400">Monthly FinOps Savings</div>
                      <div className="text-2xl font-black text-emerald-400 font-mono">$19,420</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">Automatic prompt caching</div>
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-brand-950/40 border border-brand-800/40 text-center">
                  <span className="text-[11px] text-brand-300 font-medium">
                    ⚡ 1,248 concurrent requests serving seamlessly
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Glow Accents */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-cyan-500 rounded-2xl blur opacity-20 -z-10 group-hover:opacity-100 transition duration-1000" />
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 backdrop-blur-sm transition-all hover:translate-y-[-2px]"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">{stat.value}</div>
              <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">{stat.label}</div>
              <div className="text-[11px] font-semibold text-brand-400 mt-1">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Client Logos Ribbon */}
        <div className="mt-16 pt-8 border-t border-slate-800/60 text-center">
          <p className="text-xs uppercase tracking-widest font-semibold text-slate-500 mb-6">
            Trusted by fast-moving engineering teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            {clientLogos.map((client) => (
              <span
                key={client.name}
                className="text-base sm:text-lg font-bold font-mono tracking-tight text-slate-400 hover:text-white transition-colors"
              >
                {client.logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
