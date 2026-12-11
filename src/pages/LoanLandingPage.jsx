import React, { useState } from 'react';
import { 
  Landmark, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  DollarSign, 
  Clock, 
  Percent, 
  TrendingUp, 
  FileText, 
  Star, 
  ChevronRight, 
  HelpCircle, 
  Zap, 
  Building2, 
  Home, 
  Car, 
  Briefcase,
  Lock,
  PhoneCall,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LoanLandingPage() {
  // Hero calculator state
  const [loanAmount, setLoanAmount] = useState(25000);
  const [loanTerm, setLoanTerm] = useState(36);
  const [loanPurpose, setLoanPurpose] = useState('debt-consolidation');
  const [interestRate, setInterestRate] = useState(6.49);

  // Eligibility quiz state
  const [creditTier, setCreditTier] = useState('excellent');
  const [annualIncome, setAnnualIncome] = useState('85000');
  const [employmentStatus, setEmploymentStatus] = useState('employed');
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Application modal state
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyStep, setApplyStep] = useState(1);
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantName, setApplicantName] = useState('');

  // Calculate Monthly Payment: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1]
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment = (
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) /
    (Math.pow(1 + monthlyRate, loanTerm) - 1)
  ).toFixed(2);
  const totalRepayment = (monthlyPayment * loanTerm).toFixed(2);
  const totalInterest = (totalRepayment - loanAmount).toFixed(2);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (err) {}
    setApplyStep(3);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* CrediFlow Top Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Landmark className="w-5 h-5 text-slate-950 font-bold" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Credi<span className="text-emerald-400">Flow</span>
              </span>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
                Lending & Finance
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-300">
            <a href="#calculator" className="hover:text-emerald-400 transition-colors">Loan Calculator</a>
            <a href="#products" className="hover:text-emerald-400 transition-colors">Loan Types</a>
            <a href="#eligibility" className="hover:text-emerald-400 transition-colors">Pre-Qualify</a>
            <a href="#comparison" className="hover:text-emerald-400 transition-colors">Why CrediFlow</a>
            <a href="#reviews" className="hover:text-emerald-400 transition-colors">Reviews</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-300">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>(800) 845-FLOW</span>
            </div>
            <button
              onClick={() => {
                setApplyStep(1);
                setApplyModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition-all"
            >
              Check Your Rate
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section with Live Loan Calculator */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-slate-950 via-emerald-950/20 to-slate-950">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Special Promo: Fixed Rates Starting from 5.49% APR
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.12]">
                Smarter Loans.{' '}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                  Instant Funding.
                </span>{' '}
                Zero Hidden Fees.
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                Borrow from $5,000 up to $100,000 with fixed monthly payments. Checking your personalized rate takes 2 minutes and won't affect your credit score.
              </p>

              {/* Trust Badges */}
              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-300">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Same-Day Payout</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>No Soft Score Impact</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 col-span-2 sm:col-span-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                  <span>4.9 / 5 on Trustpilot</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Loan Calculator Card */}
            <div id="calculator" className="lg:col-span-5">
              <div className="rounded-3xl p-6 sm:p-8 bg-slate-900/90 border border-emerald-500/30 shadow-2xl shadow-emerald-950/60 backdrop-blur-xl relative">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                      Interactive Estimator
                    </span>
                    <h3 className="text-xl font-bold text-white">Monthly Payment Calculator</h3>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-5 pt-5">
                  {/* Purpose Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Loan Purpose:
                    </label>
                    <select
                      value={loanPurpose}
                      onChange={(e) => setLoanPurpose(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="debt-consolidation">Debt Consolidation (Save on interest)</option>
                      <option value="home-renovation">Home Improvement & Renovation</option>
                      <option value="major-purchase">Major Purchase / Medical</option>
                      <option value="business">Business Expansion & Capital</option>
                    </select>
                  </div>

                  {/* Loan Amount Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-semibold text-slate-300">Borrowing Amount:</span>
                      <span className="text-2xl font-black text-emerald-400 font-mono">
                        ${loanAmount.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="1000"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                      <span>$5,000</span>
                      <span>$50,000</span>
                      <span>$100,000</span>
                    </div>
                  </div>

                  {/* Loan Term Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-semibold text-slate-300">Repayment Term:</span>
                      <span className="text-base font-bold text-white font-mono">{loanTerm} Months ({loanTerm / 12} yrs)</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[12, 24, 36, 60].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setLoanTerm(t)}
                          className={`py-2 rounded-xl text-xs font-bold transition-all ${
                            loanTerm === t
                              ? 'bg-emerald-500 text-slate-950 shadow-md font-extrabold'
                              : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                          }`}
                        >
                          {t} mo
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Calculation Result Callout */}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/20 space-y-3">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs text-slate-400">Estimated Monthly Payment:</span>
                      <span className="text-3xl font-black text-white font-mono">${monthlyPayment}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-xs">
                      <div>
                        <span className="text-slate-500">Fixed APR:</span>
                        <div className="font-mono font-bold text-emerald-400">{interestRate}%</div>
                      </div>
                      <div>
                        <span className="text-slate-500">Total Interest:</span>
                        <div className="font-mono font-bold text-slate-300">${Number(totalInterest).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setApplyStep(1);
                      setApplyModalOpen(true);
                    }}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 group"
                  >
                    <span>Apply for ${loanAmount.toLocaleString()} Now</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>256-Bit Bank Encryption • Won't Hurt Your Credit Score</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Products Grid */}
      <section id="products" className="py-24 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              Tailored Financing
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
              Solutions Designed for Every Milestone
            </h2>
            <p className="mt-3 text-slate-400 text-base">
              Whether consolidating high-interest cards or purchasing your dream home, we have flexible options with transparent terms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Personal Loans',
                icon: DollarSign,
                apr: 'From 5.99% APR',
                limit: 'Up to $50,000',
                desc: 'Consolidate debt, fund medical expenses, or cover weddings with predictable fixed installments.',
                tag: 'Most Popular'
              },
              {
                title: 'Home Mortgage',
                icon: Home,
                apr: 'From 6.25% APR',
                limit: 'Up to $1,500,000',
                desc: '15 & 30-year fixed loans with fast digital pre-approval letters to make winning offers on homes.',
                tag: 'Competitive Rates'
              },
              {
                title: 'Business Capital',
                icon: Briefcase,
                apr: 'From 7.20% APR',
                limit: 'Up to $350,000',
                desc: 'Equipment financing, payroll buffering, and inventory lines of credit with revenue-based options.',
                tag: 'Fast Approval'
              },
              {
                title: 'Auto Financing',
                icon: Car,
                apr: 'From 4.89% APR',
                limit: 'Up to $85,000',
                desc: 'Refinance an existing high-rate car payment or secure low-interest funding for new and EV vehicles.',
                tag: 'Low Monthly'
              }
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
                        {p.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{p.title}</h3>
                    <div className="text-xs font-mono font-semibold text-emerald-400 mb-1">{p.apr}</div>
                    <div className="text-xs font-mono text-slate-400 mb-4">{p.limit}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                  </div>
                  <button
                    onClick={() => {
                      setApplyStep(1);
                      setApplyModalOpen(true);
                    }}
                    className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Check Eligibility</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 3-Step Pre-Qualifier Widget */}
      <section id="eligibility" className="py-24 bg-slate-950/70 border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-wider px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20">
              Instant Pre-Screen
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-3">
              Check Your Estimated Borrowing Power
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Select your basic financial profile below to see an instant estimate of your qualification odds.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Credit Range */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Estimated Credit Score:</label>
                <div className="space-y-2">
                  {[
                    { id: 'excellent', label: '740+ (Excellent)' },
                    { id: 'good', label: '680 - 739 (Good)' },
                    { id: 'fair', label: '620 - 679 (Fair)' },
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setCreditTier(tier.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        creditTier === tier.id
                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Annual Income */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Annual Household Income:</label>
                <div className="space-y-2">
                  {[
                    { val: '45000', label: '$40,000 - $60,000' },
                    { val: '85000', label: '$60,000 - $100,000' },
                    { val: '150000', label: '$100,000+' },
                  ].map((inc) => (
                    <button
                      key={inc.val}
                      type="button"
                      onClick={() => setAnnualIncome(inc.val)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        annualIncome === inc.val
                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {inc.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Employment */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Employment Type:</label>
                <div className="space-y-2">
                  {[
                    { id: 'employed', label: 'W2 Employed' },
                    { id: 'self', label: 'Self-Employed / 1099' },
                    { id: 'business', label: 'Business Owner' },
                  ].map((emp) => (
                    <button
                      key={emp.id}
                      type="button"
                      onClick={() => setEmploymentStatus(emp.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        employmentStatus === emp.id
                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {emp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Instant Pre-Qualification Output */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Pre-Qualification Likelihood: High (94%)</div>
                  <div className="text-xs text-slate-400">
                    Estimated Max Limit: <span className="text-emerald-400 font-bold font-mono">${(Number(annualIncome) * 0.45).toLocaleString()}</span> • Rate from <span className="text-emerald-400 font-bold font-mono">{creditTier === 'excellent' ? '5.49%' : '7.89%'}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setApplyStep(1);
                  setApplyModalOpen(true);
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg transition-colors whitespace-nowrap"
              >
                Claim This Rate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: CrediFlow vs Traditional Banks */}
      <section id="comparison" className="py-24 bg-slate-950 border-t border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-white">
              Why 120,000+ Borrowers Switched to CrediFlow
            </h2>
            <p className="text-slate-400 text-sm mt-2">See how our digital lending process beats old-fashioned branch banks.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
                  <th className="p-4 sm:p-5">Feature</th>
                  <th className="p-4 sm:p-5 text-emerald-400 font-bold">CrediFlow Online</th>
                  <th className="p-4 sm:p-5 text-slate-500">Traditional Bank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-xs sm:text-sm">
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-white">Time to Rate Check</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold font-mono">2 Minutes (Soft Pull)</td>
                  <td className="p-4 sm:p-5 text-slate-400">3-5 Days (Hard Pull)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-white">Funds Deposited</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">Same Day / 24 Hours</td>
                  <td className="p-4 sm:p-5 text-slate-400">1 to 2 Weeks</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-white">Origination & Hidden Fees</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">$0 (Zero)</td>
                  <td className="p-4 sm:p-5 text-slate-400">3% to 6% of loan</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-white">Prepayment Penalties</td>
                  <td className="p-4 sm:p-5 text-emerald-400 font-bold">None — Pay early anytime</td>
                  <td className="p-4 sm:p-5 text-slate-400">Common penalty fee</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Customer Reviews & Trust Badges */}
      <section id="reviews" className="py-20 bg-slate-950/80 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'David Reynolds',
                loan: '$38,000 Debt Consolidation',
                quote: 'CrediFlow helped me roll three high-APR credit cards into one single payment, cutting my interest from 23% to 6.2%. Saved me $540 every single month.',
                rating: 5
              },
              {
                name: 'Jessica Miller',
                loan: '$45,000 Kitchen Renovation',
                quote: 'The money was deposited directly into my checking account by the next afternoon. No stacks of paper, no bank appointments. Flawless experience.',
                rating: 5
              },
              {
                name: 'Carlos Mendez',
                loan: '$65,000 Small Business Line',
                quote: 'As a small business owner, traditional banks took weeks to review tax returns. CrediFlow approved my line in under 2 hours. Lifesaver for inventory.',
                rating: 5
              }
            ].map((rev, i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">"{rev.quote}"</p>
                <div className="pt-2 border-t border-slate-800">
                  <div className="font-bold text-white text-xs">{rev.name}</div>
                  <div className="text-[11px] text-emerald-400 font-mono">{rev.loan}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Application Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-emerald-500/40 shadow-2xl p-6 sm:p-8">
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {applyStep === 1 && (
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Step 1 of 2</span>
                </div>
                <h3 className="text-2xl font-black text-white">How much do you need?</h3>
                <p className="text-xs text-slate-400">Lock in your personalized rate without impacting your credit score.</p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Requested Amount ($)</label>
                    <input
                      type="number"
                      defaultValue={loanAmount}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono font-bold focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setApplyStep(2)}
                    className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg transition-colors"
                  >
                    Continue to Income Verification
                  </button>
                </div>
              </div>
            )}

            {applyStep === 2 && (
              <form onSubmit={handleApplySubmit} className="space-y-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Step 2 of 2</span>
                </div>
                <h3 className="text-2xl font-black text-white">Confirm Financial Details</h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Annual Pre-Tax Income ($)</label>
                    <input
                      type="number"
                      defaultValue={annualIncome}
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Monthly Housing Expense (Rent/Mortgage)</label>
                    <input
                      type="number"
                      placeholder="$1,800"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm shadow-lg hover:opacity-90"
                  >
                    Submit & View Instant Rate Offers
                  </button>
                </div>
              </form>
            )}

            {applyStep === 3 && (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white">Pre-Approval Approved!</h3>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Congratulations {applicantName || 'there'}! We have matched you with a fixed rate of <span className="text-emerald-400 font-bold">5.89% APR</span> for ${loanAmount.toLocaleString()}.
                </p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                  Application Reference: #CF-84920-APPROVED
                </div>
                <button
                  onClick={() => setApplyModalOpen(false)}
                  className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm"
                >
                  Return to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
