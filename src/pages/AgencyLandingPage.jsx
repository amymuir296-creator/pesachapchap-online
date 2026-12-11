import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowUpRight, 
  Layers, 
  Palette, 
  Code2, 
  TrendingUp, 
  Users, 
  Calendar, 
  Check, 
  ArrowRight,
  Globe2,
  Award,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AgencyLandingPage() {
  const [selectedServices, setSelectedServices] = useState(['Product Design (UI/UX)']);
  const [projectBudget, setProjectBudget] = useState(25000);
  const [submittedBooking, setSubmittedBooking] = useState(false);

  const toggleService = (svc) => {
    if (selectedServices.includes(svc)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== svc));
      }
    } else {
      setSelectedServices([...selectedServices, svc]);
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
      });
    } catch (err) {}
    setSubmittedBooking(true);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Studio Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-amber-400 flex items-center justify-center font-black text-white text-xs">
              ✦
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-white">
              AURA<span className="text-violet-400">STUDIO</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-zinc-400">
            <a href="#work" className="hover:text-white transition-colors">Selected Work</a>
            <a href="#services" className="hover:text-white transition-colors">Capabilities</a>
            <a href="#estimator" className="hover:text-white transition-colors">Cost Estimator</a>
            <a href="#contact" className="hover:text-white transition-colors">Start a Project</a>
          </nav>

          <a
            href="#estimator"
            className="px-5 py-2 rounded-full border border-violet-500/50 bg-violet-500/10 hover:bg-violet-500 hover:text-white text-violet-300 font-bold text-xs transition-all tracking-wider uppercase"
          >
            Estimate Project
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        {/* Glow orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-r from-violet-600/20 via-fuchsia-600/15 to-amber-500/15 blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 text-xs font-mono uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Booking for Q1 / Q2 Sprints
          </div>

          <h1 className="text-4xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.05] max-w-5xl mx-auto">
            We Design Products That{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-amber-300 bg-clip-text text-transparent">
              Define Categories
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">
            An elite design and engineering collective partnering with high-velocity venture-backed startups and modern brands.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#estimator"
              className="px-8 py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-extrabold text-sm shadow-xl shadow-white/10 transition-all flex items-center gap-2"
            >
              <span>Build With Us</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="px-8 py-4 rounded-full border border-white/20 hover:border-white/40 text-white font-semibold text-sm transition-all"
            >
              Explore Case Studies (24)
            </a>
          </div>

          {/* Social proof metric badges */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/10">
            <div>
              <div className="text-3xl font-black font-mono text-white">$450M+</div>
              <div className="text-xs text-zinc-400 mt-1">Client Capital Raised</div>
            </div>
            <div>
              <div className="text-3xl font-black font-mono text-violet-400">12x</div>
              <div className="text-xs text-zinc-400 mt-1">Average Conversion Lift</div>
            </div>
            <div>
              <div className="text-3xl font-black font-mono text-fuchsia-400">18</div>
              <div className="text-xs text-zinc-400 mt-1">Awwwards & FWA Honors</div>
            </div>
            <div>
              <div className="text-3xl font-black font-mono text-amber-300">99.2%</div>
              <div className="text-xs text-zinc-400 mt-1">Client Retention Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Case Studies */}
      <section id="work" className="py-24 border-t border-white/10 bg-zinc-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-bold">Featured Projects</span>
              <h2 className="text-3xl sm:text-5xl font-black text-white mt-1">Proven Category Leaders</h2>
            </div>
            <div className="text-xs font-mono text-zinc-400">Showing 4 of 24 Case Studies</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1 - Large Bento */}
            <div className="md:col-span-8 rounded-3xl p-8 bg-zinc-900/60 border border-white/10 hover:border-violet-500/50 transition-all group flex flex-col justify-between min-h-[380px]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  Fintech & Autonomous Trading
                </span>
                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>

              <div className="my-6">
                <h3 className="text-2xl sm:text-4xl font-black text-white group-hover:text-violet-300 transition-colors">
                  Vortex Markets — $1.8B Volume Trading Experience
                </h3>
                <p className="text-sm text-zinc-400 mt-2 max-w-xl">
                  Complete brand system, sub-second WebSocket orderbook UI, and responsive charting engine designed for pro institutional crypto traders.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-white/10 text-xs font-mono text-zinc-400">
                <span>Result: <strong className="text-emerald-400">+310% DAU</strong></span>
                <span>Seed to Series A in 9 months</span>
              </div>
            </div>

            {/* Card 2 - Smaller Bento */}
            <div className="md:col-span-4 rounded-3xl p-8 bg-gradient-to-br from-zinc-900 to-violet-950/40 border border-white/10 hover:border-violet-500/50 transition-all group flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">
                  AI SaaS
                </span>
                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-white" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-white mt-4 mb-2">OmniModel</h3>
                <p className="text-xs text-zinc-400">
                  Generative UI tool for prompt engineering with 90,000+ waitlist signups in 3 weeks.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs font-mono text-emerald-400 font-bold">
                Acquired by BigTech in 2025
              </div>
            </div>

            {/* Card 3 - Bento */}
            <div className="md:col-span-5 rounded-3xl p-8 bg-zinc-900/60 border border-white/10 hover:border-violet-500/50 transition-all group flex flex-col justify-between">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 self-start">
                Consumer Mobile
              </span>
              <div className="my-6">
                <h3 className="text-2xl font-black text-white">Lumina Health</h3>
                <p className="text-xs text-zinc-400 mt-2">
                  Personalized metabolic wellness mobile app with 4.9 App Store rating and Apple Design Award nominee.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-400">650k Active Subscribers</div>
            </div>

            {/* Card 4 - Bento */}
            <div className="md:col-span-7 rounded-3xl p-8 bg-zinc-900/60 border border-white/10 hover:border-violet-500/50 transition-all group flex flex-col justify-between">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 self-start">
                Design System & Web App
              </span>
              <div className="my-6">
                <h3 className="text-2xl sm:text-3xl font-black text-white">Quantum Cloud Workspace</h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2">
                  Unified enterprise component library across React and Vue with 400+ production components used across 12 countries.
                </p>
              </div>
              <div className="text-xs font-mono text-violet-400">Design System Architecture</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Project Cost Estimator */}
      <section id="estimator" className="py-24 border-t border-white/10 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-bold">Transparent Scope</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white mt-1">Interactive Project Scope & Cost Estimator</h2>
            <p className="text-sm text-zinc-400 mt-3">Configure your project needs to estimate timeline, team composition, and investment.</p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border border-white/15 space-y-8 shadow-2xl">
            {/* Service Toggle Chips */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-3">
                1. Select Capabilities Needed:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Product Design (UI/UX)',
                  'Full-Stack Web App (React / Node)',
                  'Design System & Component Library',
                  'AI Model & API Integration',
                  'Brand Identity & Motion Design',
                  'Mobile App (iOS & Android)',
                ].map((svc) => {
                  const active = selectedServices.includes(svc);
                  return (
                    <button
                      key={svc}
                      type="button"
                      onClick={() => toggleService(svc)}
                      className={`p-3.5 rounded-xl text-xs font-semibold border text-left transition-all flex items-center justify-between ${
                        active
                          ? 'border-violet-500 bg-violet-500/20 text-white'
                          : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span>{svc}</span>
                      {active && <Check className="w-4 h-4 text-violet-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Slider */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                  2. Target Investment Budget:
                </label>
                <span className="text-2xl font-black font-mono text-violet-400">
                  ${projectBudget.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="15000"
                max="100000"
                step="5000"
                value={projectBudget}
                onChange={(e) => setProjectBudget(Number(e.target.value))}
                className="w-full accent-violet-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-zinc-500 mt-1">
                <span>$15,000 (Sprint)</span>
                <span>$50,000 (MVP)</span>
                <span>$100,000+ (Full Product Suite)</span>
              </div>
            </div>

            {/* Estimated Output */}
            <div className="p-6 rounded-2xl bg-zinc-900/80 border border-violet-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Estimated Sprint Timeline</div>
                <div className="text-xl font-bold text-white mt-1">
                  {selectedServices.length <= 2 ? '4 – 6 Weeks' : '8 – 12 Weeks'} (Dedicated Senior Trio)
                </div>
                <div className="text-xs text-violet-300 mt-0.5">
                  Includes 1 Senior Product Designer + 2 Full-Stack Engineers + Weekly Sprint Reviews
                </div>
              </div>

              <button
                onClick={handleBooking}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-extrabold text-xs shadow-lg shadow-violet-600/30 transition-all whitespace-nowrap"
              >
                {submittedBooking ? '✓ Sprint Reserved' : 'Book Discovery Call'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
