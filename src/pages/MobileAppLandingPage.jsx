import React, { useState } from 'react';
import { 
  Smartphone, 
  CreditCard, 
  Send, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Zap, 
  Lock, 
  Star, 
  QrCode, 
  Sparkles,
  Check,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MobileAppLandingPage() {
  const [selectedCardColor, setSelectedCardColor] = useState('obsidian');
  const [transferAmount, setTransferAmount] = useState('120');
  const [transferRecipient, setTransferRecipient] = useState('Sarah Chen');
  const [transferComplete, setTransferComplete] = useState(false);

  const cardStyles = {
    obsidian: {
      bg: 'bg-gradient-to-tr from-slate-900 via-zinc-900 to-zinc-800 border-zinc-700',
      label: 'Obsidian Matte',
      chip: 'bg-amber-300'
    },
    neon: {
      bg: 'bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-900 border-cyan-400',
      label: 'Cyber Cyan',
      chip: 'bg-white'
    },
    violet: {
      bg: 'bg-gradient-to-tr from-violet-600 via-purple-700 to-pink-600 border-pink-400',
      label: 'Aurora Violet',
      chip: 'bg-amber-200'
    },
    gold: {
      bg: 'bg-gradient-to-tr from-amber-600 via-yellow-600 to-amber-800 border-amber-300',
      label: 'Titanium Gold',
      chip: 'bg-zinc-900'
    }
  };

  const handleSendMoney = (e) => {
    e.preventDefault();
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (err) {}
    setTransferComplete(true);
    setTimeout(() => setTransferComplete(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* NeoBank Top Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center font-black text-slate-950 text-base shadow-lg shadow-cyan-500/25">
              N
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">
              Nova<span className="text-cyan-400">Pay</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#card" className="hover:text-cyan-400 transition-colors">Virtual Metal Card</a>
            <a href="#transfer" className="hover:text-cyan-400 transition-colors">Instant Pay</a>
            <a href="#security" className="hover:text-cyan-400 transition-colors">Security</a>
            <a href="#download" className="hover:text-cyan-400 transition-colors">Get the App</a>
          </nav>

          <a
            href="#download"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-cyan-500/20 transition-all"
          >
            Download Free
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-violet-600/20 blur-[130px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Zero FX Fees Abroad • 4.85% APY High Yield Savings
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08]">
                Banking Built for the{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                  Next Generation
                </span>
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                Open a modern bank account in 60 seconds from your phone. Send money globally in seconds, invest with zero commission, and earn 4.85% APY on every dollar.
              </p>

              {/* App store download buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm shadow-xl flex items-center gap-3 transition-transform hover:scale-105">
                  <div className="text-xl"></div>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] uppercase font-normal text-slate-600">Download on the</div>
                    <div className="text-xs font-bold">Apple App Store</div>
                  </div>
                </button>

                <button className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-bold text-sm shadow-xl flex items-center gap-3 transition-transform hover:scale-105">
                  <div className="text-xl">▶</div>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] uppercase font-normal text-slate-400">Get it on</div>
                    <div className="text-xs font-bold">Google Play Store</div>
                  </div>
                </button>
              </div>

              {/* Trust point ratings */}
              <div className="pt-4 flex items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span>4.9 / 5 across 85,000+ App Store reviews</span>
              </div>
            </div>

            {/* Right: Interactive Smartphone & Card Preview */}
            <div id="card" className="lg:col-span-5 flex flex-col items-center">
              {/* Virtual Card Color Picker */}
              <div className="flex items-center gap-2 mb-4 bg-slate-900/80 p-1.5 rounded-full border border-slate-800">
                {Object.keys(cardStyles).map((cKey) => (
                  <button
                    key={cKey}
                    onClick={() => setSelectedCardColor(cKey)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      selectedCardColor === cKey
                        ? 'bg-cyan-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {cardStyles[cKey].label}
                  </button>
                ))}
              </div>

              {/* 3D Glass Virtual Card */}
              <div
                className={`w-full max-w-sm h-56 rounded-3xl p-6 border shadow-2xl transition-all duration-500 flex flex-col justify-between relative overflow-hidden ${
                  cardStyles[selectedCardColor].bg
                }`}
              >
                {/* Holographic light reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none" />

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-slate-300 font-bold">NOVAPAY METAL</span>
                  <div className="text-xs font-black tracking-widest text-white">VISA PLATINUM</div>
                </div>

                <div className="w-10 h-7 rounded-md bg-amber-400/90 shadow-inner flex items-center justify-center">
                  <div className="w-6 h-4 border border-amber-800/40 rounded-sm" />
                </div>

                <div>
                  <div className="font-mono text-lg tracking-widest text-white font-bold">
                    •••• •••• •••• 8842
                  </div>
                  <div className="flex justify-between items-baseline mt-2 text-xs font-mono text-slate-300">
                    <span>ALEX MORGAN</span>
                    <span>EXP: 09/30</span>
                  </div>
                </div>
              </div>

              {/* Interactive Transfer Simulator Widget */}
              <div id="transfer" className="w-full max-w-sm mt-6 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
                <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5 text-cyan-400" />
                    Instant P2P Transfer Simulator
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">Zero Fee</span>
                </div>

                <form onSubmit={handleSendMoney} className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400">Recipient:</span>
                    <input
                      type="text"
                      value={transferRecipient}
                      onChange={(e) => setTransferRecipient(e.target.value)}
                      className="bg-transparent font-bold text-xs text-right text-white focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400">Amount:</span>
                    <div className="flex items-center text-cyan-400 font-mono font-bold text-sm">
                      <span>$</span>
                      <input
                        type="number"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        className="bg-transparent w-16 text-right text-cyan-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
                  >
                    {transferComplete ? '✓ Sent in 0.4 seconds!' : `Send $${transferAmount} Instantly`}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
