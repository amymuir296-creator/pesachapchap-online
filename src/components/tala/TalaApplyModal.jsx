import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, ShieldCheck, Smartphone, Sparkles, Loader2, Award, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TalaApplyModal({ isOpen, onClose, defaultAmount = 10000, defaultPhone = '' }) {
  const [step, setStep] = useState(1); // 1: Info, 2: Loan terms, 3: Evaluating, 4: Approved
  const [fullName, setFullName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [phone, setPhone] = useState(defaultPhone);
  const [amount, setAmount] = useState(defaultAmount);
  const [duration, setDuration] = useState(30);
  const [purpose, setPurpose] = useState('business');
  const [evalProgress, setEvalProgress] = useState(0);

  useEffect(() => {
    if (defaultAmount) setAmount(defaultAmount);
    if (defaultPhone) setPhone(defaultPhone);
  }, [defaultAmount, defaultPhone]);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setEvalProgress(0);
    }
  }, [isOpen]);

  // Simulate evaluation progression
  useEffect(() => {
    let interval;
    if (step === 3) {
      setEvalProgress(10);
      interval = setInterval(() => {
        setEvalProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setStep(4);
              try {
                confetti({
                  particleCount: 100,
                  spread: 70,
                  origin: { y: 0.6 },
                });
              } catch (err) {}
            }, 500);
            return 100;
          }
          return prev + 25;
        });
      }, 400);
    }
    return () => clearInterval(interval);
  }, [step]);

  if (!isOpen) return null;

  const fee = Math.round(amount * (duration === 21 ? 0.07 : duration === 30 ? 0.09 : 0.15));
  const totalRepay = amount + fee;

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + duration);
  const formattedDueDate = dueDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 relative">
        
        {/* Header Bar */}
        <div className="bg-[#2e0b51] px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FF5500] flex items-center justify-center text-white font-bold text-xs">
              T
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">Instant Tala Loan Application</h3>
              <p className="text-[11px] text-purple-200">Central Bank of Kenya (CBK) Licensed</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-purple-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-slate-100 w-full">
          <div
            className="h-full bg-[#FF5500] transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Step 1: Personal & Phone Details */}
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="p-6 sm:p-8 space-y-4 text-slate-800"
          >
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                Step 1 of 3: Identity Verification
              </span>
              <h4 className="text-xl font-extrabold text-[#2e0b51]">Personal Details</h4>
              <p className="text-xs text-slate-500">
                Must match your Safaricom M-Pesa registered line.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Full Legal Name (as per National ID) *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Grace Wanjiku Mwangi"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Kenyan National ID Number *
                </label>
                <input
                  type="text"
                  required
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="e.g. 32456789"
                  maxLength={8}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Safaricom M-Pesa Number *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    +254
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="712 345 678"
                    maxLength={10}
                    className="w-full pl-12 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#FF5500]"
                  />
                </div>
              </div>
            </div>

            <div className="p-3 bg-purple-50 rounded-xl text-xs text-[#2e0b51] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF5500] shrink-0" />
              <span>We never ask for your M-Pesa PIN. Your data is encrypted with 256-bit SSL.</span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#FF5500] hover:bg-[#E04B00] text-white py-3.5 rounded-full font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Loan Customization</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Loan Customization & Purpose */}
        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(3);
            }}
            className="p-6 sm:p-8 space-y-4 text-slate-800"
          >
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                Step 2 of 3: Loan Customization
              </span>
              <h4 className="text-xl font-extrabold text-[#2e0b51]">How Much Do You Need?</h4>
              <p className="text-xs text-slate-500">
                First-time borrowers qualify for up to Ksh 10,000 instantly.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700">Requested Amount</label>
                <span className="text-lg font-black text-[#2e0b51]">Ksh {amount.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#FF5500]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Repayment Term</label>
              <div className="grid grid-cols-3 gap-2">
                {[21, 30, 60].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                      duration === d
                        ? 'border-[#FF5500] bg-orange-50 text-[#FF5500]'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {d} Days
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Loan Purpose</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#FF5500]"
              >
                <option value="business">Small Business / Restocking Inventory</option>
                <option value="school">School Fees / Education</option>
                <option value="emergency">Medical / Emergency Expenses</option>
                <option value="personal">Personal Household Needs</option>
              </select>
            </div>

            {/* Quick summary box */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-600">
                <span>Disbursement:</span>
                <span className="font-bold text-slate-900">Ksh {amount.toLocaleString()} to M-Pesa</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tala Service Fee:</span>
                <span className="font-bold text-slate-900">Ksh {fee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#2e0b51] font-bold pt-1 border-t border-slate-200">
                <span>Total Repayment by {formattedDueDate}:</span>
                <span className="text-[#FF5500]">Ksh {totalRepay.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 border border-slate-300 rounded-full font-bold text-xs text-slate-600 hover:bg-slate-100"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-[#FF5500] hover:bg-[#E04B00] text-white py-3 rounded-full font-bold text-sm shadow-md flex items-center justify-center gap-1.5"
              >
                <span>Submit Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Fast Credit Scoring Simulation */}
        {step === 3 && (
          <div className="p-10 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-[#2e0b51] relative">
              <Loader2 className="w-8 h-8 animate-spin text-[#FF5500]" />
            </div>

            <div>
              <h4 className="text-xl font-extrabold text-[#2e0b51] mb-1">
                Evaluating Credit Application
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Running automated verification against Safaricom M-Pesa and national database...
              </p>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#2e0b51] to-[#FF5500] h-full transition-all duration-300"
                style={{ width: `${evalProgress}%` }}
              />
            </div>

            <div className="text-xs font-mono text-slate-400">
              {evalProgress < 40 && 'Verifying National ID...'}
              {evalProgress >= 40 && evalProgress < 75 && 'Checking M-Pesa transaction score...'}
              {evalProgress >= 75 && 'Generating instant approval code...'}
            </div>
          </div>
        )}

        {/* Step 4: Approved & Disbursed M-Pesa Receipt */}
        {step === 4 && (
          <div className="p-6 sm:p-8 space-y-5 text-slate-800 text-center animate-fade-in">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Loan Approved & Sent!
              </span>
              <h4 className="text-2xl font-black text-[#2e0b51] mt-1">
                Ksh {amount.toLocaleString()} on Its Way
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Your loan has been successfully processed and dispatched to your M-Pesa wallet.
              </p>
            </div>

            {/* M-Pesa Style Receipt Card */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">M-Pesa Reference:</span>
                <span className="font-mono font-bold text-slate-900">RC{Math.floor(10000000 + Math.random() * 90000000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Recipient:</span>
                <span className="font-semibold text-slate-900">{fullName || 'Borrower'} (+254 {phone || '712 345 678'})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Disbursed Amount:</span>
                <span className="font-bold text-emerald-600">Ksh {amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Due Date:</span>
                <span className="font-semibold text-slate-900">{formattedDueDate}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-500">Repay via Lipa na M-Pesa:</span>
                <span className="font-mono font-bold text-[#FF5500]">Paybill 851900</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-[#2e0b51] hover:bg-[#3f106f] text-white py-3.5 rounded-full font-bold text-sm shadow-md transition-all"
            >
              Close & View Tala Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
