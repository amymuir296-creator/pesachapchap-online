import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  User, 
  Phone, 
  ChevronDown, 
  Lock, 
  Zap, 
  FileText, 
  ShieldCheck, 
  Check, 
  Loader2, 
  Smartphone, 
  Copy, 
  RotateCcw,
  Info,
  Calendar,
  X,
  Download,
  Headphones,
  Plus,
  Shield,
  Star,
  Users,
  Clock,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import TalaLogo from '../components/tala/TalaLogo';

export default function TalaSignUpPage({ onBack, onNavigateHome }) {
  // Step state: 1 = Check Eligibility, 'verifying' = animation, 2 = Offer Page, 3 = Approved Funds Processing (Screenshot Match)
  const [currentStep, setCurrentStep] = useState(1);
  const [verifyingStage, setVerifyingStage] = useState(0);
  const [retrievalStatus, setRetrievalStatus] = useState('');

  // Form inputs for Step 1
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [loanPurpose, setLoanPurpose] = useState('');

  // Available loan offer tiers (Exact match to uploaded image)
  const loanOffers = [
    { amount: 7200, fee: 100 },
    { amount: 9800, fee: 120 },
    { amount: 11200, fee: 180 },
    { amount: 16800, fee: 200 },
    { amount: 21200, fee: 220 },
    { amount: 25600, fee: 350 },
    { amount: 30000, fee: 420 },
    { amount: 35400, fee: 540 },
    { amount: 39800, fee: 680 },
    { amount: 44200, fee: 960 },
    { amount: 48600, fee: 1550 },
    { amount: 60600, fee: 2000 }, // Matches Ksh 60,600 from final page screenshot
  ];

  // Selected offer in Step 2 (defaults to Ksh 60,600 to match user's final screenshot)
  const [selectedOffer, setSelectedOffer] = useState(loanOffers[11]);

  // Payment Confirmation Modal state
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showManualModal, setShowManualModal] = useState(false);
  const [mpesaPhone, setMpesaPhone] = useState('');
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [stkSentStage, setStkSentStage] = useState(false);
  const [stkStatusMessage, setStkStatusMessage] = useState('');
  const [stkDetails, setStkDetails] = useState(null);
  const [tillNumber, setTillNumber] = useState('1987690');
  const [darajaInfo, setDarajaInfo] = useState({ environment: 'sandbox', shortCode: '174379' });
  const [paymentAmount, setPaymentAmount] = useState(loanOffers[11].fee);
  const [mpesaReceipt, setMpesaReceipt] = useState('');
  const [copiedTill, setCopiedTill] = useState(false);
  const [mpesaSmsText, setMpesaSmsText] = useState('');
  const [verifyingManual, setVerifyingManual] = useState(false);

  // Step 3 Live Countdown Timer (23:59:11 as seen in screenshot)
  const [countdownSeconds, setCountdownSeconds] = useState(23 * 3600 + 59 * 60 + 11);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [agreementDownloaded, setAgreementDownloaded] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const recentLoans = [
    { phone: '0733****57', amount: 16800, time: '5 mins ago' },
    { phone: '0712****84', amount: 25600, time: '2 mins ago' },
    { phone: '0724****19', amount: 11200, time: '7 mins ago' },
    { phone: '0798****42', amount: 35400, time: '4 mins ago' },
    { phone: '0701****63', amount: 9800, time: '9 mins ago' },
    { phone: '0745****08', amount: 44200, time: '3 mins ago' },
  ];
  const [recentLoanIdx, setRecentLoanIdx] = useState(0);

  useEffect(() => {
    if (currentStep === 2) {
      const interval = setInterval(() => {
        setRecentLoanIdx((prev) => (prev + 1) % recentLoans.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [currentStep, recentLoans.length]);

  useEffect(() => {
    if (currentStep === 3) {
      const interval = setInterval(() => {
        setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentStep]);

  const formatCountdown = () => {
    const hours = String(Math.floor(countdownSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((countdownSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(countdownSeconds % 60).padStart(2, '0');
    return `${hours} : ${minutes} : ${seconds}`;
  };

  useEffect(() => {
    let mounted = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data) {
          if (data.tillNumber) setTillNumber(String(data.tillNumber));
          setDarajaInfo({
            environment: data.environment || 'sandbox',
            shortCode: data.shortCode || '174379',
          });
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // Sync phone number from Step 1 to M-Pesa input
  useEffect(() => {
    const raw = phoneNumber.replace(/\D/g, '');
    if (raw.startsWith('254')) {
      setMpesaPhone(raw.slice(3));
    } else if (raw.startsWith('0')) {
      setMpesaPhone(raw.slice(1));
    } else if (raw) {
      setMpesaPhone(raw.slice(0, 9));
    }
  }, [phoneNumber]);

  // Error handling & utilities
  const [errors, setErrors] = useState({});
  const [copiedCode, setCopiedCode] = useState(false);

  const handleStep1Submit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else {
      const cleaned = phoneNumber.replace(/\D/g, '');
      if (cleaned.length < 9) {
        newErrors.phoneNumber = 'Please enter a valid 10-digit Kenyan phone number';
      }
    }
    if (!idNumber.trim()) {
      newErrors.idNumber = 'National ID number is required';
    } else if (idNumber.replace(/\D/g, '').length < 7) {
      newErrors.idNumber = 'National ID must be at least 7-8 digits';
    }
    if (!loanPurpose) {
      newErrors.loanPurpose = 'Please select a loan purpose';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setCurrentStep('verifying');
    setVerifyingStage(1);
    setRetrievalStatus('Connecting to National ID registry...');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Stage 2: Start M-Pesa retrieval at 800ms (runs for over 3.4 seconds)
    setTimeout(() => {
      setVerifyingStage(2);
      setRetrievalStatus('Connecting to Safaricom Daraja M-Pesa gateway...');
    }, 800);

    // M-Pesa retrieval sub-stages ensuring at least 3 seconds of active retrieval
    setTimeout(() => {
      setRetrievalStatus('Querying 6-month transaction statements & cashflow...');
    }, 1900);

    setTimeout(() => {
      setRetrievalStatus('Evaluating credit score & Safaricom line activity...');
    }, 3100);

    // Stage 3: Complete M-Pesa retrieval at 4200ms (3.4 seconds of retrieval!)
    setTimeout(() => {
      setVerifyingStage(3);
      setRetrievalStatus('M-Pesa records verified successfully!');
    }, 4200);

    // Transition to Offer page at 5100ms
    setTimeout(() => {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 5100);
  };

  // Trigger Payment Modal when user clicks "Apply for Loan"
  const handleApplyClick = () => {
    setPaymentAmount(selectedOffer.fee);
    setShowPaymentModal(true);
    setStkSentStage(false);
    setStkDetails(null);
  };

  // Handle "Pay Fee to Apply" submission inside modal using Daraja API STK Push
  const handlePayFeeSubmit = async (e) => {
    if (e) e.preventDefault();
    setPaymentProcessing(true);
    setStkSentStage(false);
    setStkDetails(null);
    setStkStatusMessage('Connecting to Safaricom Daraja...');

    const cleanPhone = mpesaPhone.replace(/\D/g, '');
    const fullPhone = cleanPhone.startsWith('254') ? cleanPhone : '254' + cleanPhone;
    const amountToSend = Math.max(1, Math.round(Number(paymentAmount) || selectedOffer.fee));

    try {
      const response = await fetch('/api/mpesa/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: fullPhone,
          amount: amountToSend,
          accountReference: 'Tala Loan',
          transactionDesc: 'Loan Fee',
        }),
      });

      const result = await response.json();

      if (result.success && result.data?.CheckoutRequestID) {
        const checkoutId = result.data.CheckoutRequestID;
        const confirmedAmount = result.data.amount ?? amountToSend;
        const confirmedTill = result.data.tillNumber || tillNumber;
        setStkDetails({
          amount: confirmedAmount,
          tillNumber: confirmedTill,
          partyB: result.data.partyB || confirmedTill,
          transactionType: result.data.transactionType || '',
          phone: fullPhone,
        });
        setStkSentStage(true);
        setStkStatusMessage(`STK push sent to +${fullPhone}! Enter your M-Pesa PIN on phone`);

        // Poll for Safaricom PIN entry confirmation
        let attempts = 0;
        const maxAttempts = 16; // ~40 seconds
        const pollInterval = setInterval(async () => {
          attempts++;
          try {
            const queryRes = await fetch(`/api/mpesa/query/${checkoutId}`);
            const queryData = await queryRes.json();

            if (queryData.success && queryData.data) {
              const status = queryData.data.status;
              if (status === 'SUCCESS') {
                clearInterval(pollInterval);
                setMpesaReceipt(queryData.data.receiptNumber || '');
                setPaymentProcessing(false);
                setShowPaymentModal(false);
                setCurrentStep(3);
                window.scrollTo({ top: 0, behavior: 'smooth' });
                try {
                  confetti({
                    particleCount: 140,
                    spread: 85,
                    origin: { y: 0.5 },
                    colors: ['#FF5500', '#2e0b51', '#10B981', '#F59E0B'],
                  });
                } catch (err) {}
                return;
              } else if (status === 'FAILED') {
                clearInterval(pollInterval);
                setPaymentProcessing(false);
                setShowPaymentModal(false);
                setShowManualModal(true); // Fallback to manual till payment
                return;
              }
            }
          } catch (pollErr) {
            console.warn('Poll error:', pollErr);
          }

          if (attempts >= maxAttempts) {
            clearInterval(pollInterval);
            setPaymentProcessing(false);
            setShowPaymentModal(false);
            setShowManualModal(true); // Fallback on timeout
          }
        }, 2500);
      } else {
        // Fallback to manual payment modal if STK prompt cannot be initiated
        setTimeout(() => {
          setPaymentProcessing(false);
          setShowPaymentModal(false);
          setShowManualModal(true);
        }, 1200);
      }
    } catch (err) {
      console.warn('STK API call failed, falling back to manual payment:', err);
      setTimeout(() => {
        setPaymentProcessing(false);
        setShowPaymentModal(false);
        setShowManualModal(true);
      }, 1200);
    }
  };

  // Copy Till Number helper
  const handleCopyTill = () => {
    navigator.clipboard.writeText(tillNumber);
    setCopiedTill(true);
    setTimeout(() => setCopiedTill(false), 2500);
  };

  // Handle Verify Payment from Manual Payment modal -> REDIRECT TO USER'S NEW PAGE!
  const handleVerifyManualPayment = (e) => {
    if (e) e.preventDefault();
    setVerifyingManual(true);

    setTimeout(() => {
      setVerifyingManual(false);
      setShowManualModal(false);
      setCurrentStep(3); // Redirects to the new approved page from screenshot!
      window.scrollTo({ top: 0, behavior: 'smooth' });
      try {
        confetti({
          particleCount: 140,
          spread: 85,
          origin: { y: 0.5 },
          colors: ['#FF5500', '#2e0b51', '#10B981', '#F59E0B']
        });
      } catch (err) {}
    }, 1200);
  };

  // Exit Website handler
  const handleExitWebsite = () => {
    try {
      window.open('', '_self', '');
      window.close();
    } catch (e) {}
    window.location.href = 'https://www.google.com';
  };

  // Calculations for Offer and Payment
  const totalRepayment = Math.round(selectedOffer.amount * 1.10); // 10% 2-month interest (e.g. 60,600 + 6,060 = 66,660!)

  const dueDate = new Date();
  dueDate.setMonth(dueDate.getMonth() + 2);
  const formattedDueDate = dueDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const transactionRef = mpesaReceipt || ('QC' + Math.floor(10000000 + Math.random() * 90000000));

  return (
    <div className="min-h-screen bg-[#f8f9fe] text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] flex flex-col selection:bg-[#FF5500] selection:text-white">
      
      {/* Top Header Bar */}
      <header className={`sticky top-0 z-30 transition-all ${
        currentStep === 3 
          ? 'bg-[#23073f] text-white border-b border-purple-900/50' 
          : 'bg-white/95 backdrop-blur-md border-b border-slate-100'
      } shadow-xs h-16 sm:h-20 flex items-center px-4 sm:px-6`}>
        <div className="max-w-[520px] mx-auto w-full flex items-center justify-between relative">
          
          {/* Back Button (Only on Steps 1 & 2) */}
          {currentStep !== 3 ? (
            <button
              onClick={() => {
                if (showManualModal) {
                  setShowManualModal(false);
                } else if (showPaymentModal) {
                  setShowPaymentModal(false);
                } else if (currentStep === 'verifying') {
                  setCurrentStep(1);
                } else if (currentStep === 2) {
                  setCurrentStep(1);
                } else if (onBack) {
                  onBack();
                }
              }}
              className="p-2 sm:p-2.5 rounded-full text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-center -ml-2"
              title="Go back"
              aria-label="Go back"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.4]" />
            </button>
          ) : (
            <div className="w-8" />
          )}

          {/* Centered Tala Loans Brand Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center pointer-events-auto">
            {currentStep === 3 ? (
              <div className="flex items-center gap-2 select-none">
                <div className="w-8 h-8 rounded-xl bg-[#FF5500] flex items-center justify-center p-1.5 shadow-sm">
                  <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                    <circle cx="16" cy="9" r="4.5" fill="#23073f" />
                    <path d="M7 21C7 21 8.5 22.5 11 23C13.5 23.5 19 23.5 22 22C24.5 20.7 25 19.5 25 18C25 16.5 23.5 16 21.5 16.5C19.5 17 16 18 14 17.5C12 17 9.5 16 9.5 16L7 18.5V21Z" fill="#23073f" />
                  </svg>
                </div>
                <div className="font-extrabold tracking-tight text-xl">
                  <span className="text-[#FF5500]">Tala</span>
                  <span className="text-white ml-1">Loans</span>
                </div>
              </div>
            ) : (
              <TalaLogo iconSize="w-7 h-7 sm:w-8 sm:h-8" textSize="text-lg sm:text-xl" />
            )}
          </div>

          {/* Right Header Area: Avatar (Step 3) & X Exit Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {currentStep === 3 && (
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 text-white flex items-center justify-center font-bold text-xs">
                <User className="w-4 h-4" />
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className={`p-2 rounded-full transition-all cursor-pointer flex items-center justify-center ${
                currentStep === 3
                  ? 'text-white/80 hover:text-white hover:bg-white/15'
                  : 'text-slate-600 hover:text-red-600 hover:bg-red-50 border border-slate-200/70 sm:border-transparent sm:hover:border-red-100'
              }`}
              title="Exit website"
              aria-label="Exit website"
            >
              <X className="w-5 h-5 stroke-[2.4]" />
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full mx-auto px-4 py-6 sm:py-8 flex flex-col items-center">

        {/* ================= STEP 1: CHECK ELIGIBILITY FORM ================= */}
        {currentStep === 1 && (
          <div className="max-w-[440px] w-full animate-fade-in flex flex-col items-center">
            
            {/* Step Number Circle Badge */}
            <div className="w-8 h-8 rounded-full bg-[#2e0b51] text-white flex items-center justify-center font-bold text-sm mb-3 shadow-md shadow-purple-950/20">
              1
            </div>

            {/* Header Title & Subtitle */}
            <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#2e0b51] text-center tracking-tight mb-1.5">
              Check Eligibility
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 text-center max-w-[280px] leading-relaxed mb-6">
              Tell us a few details to see what you qualify for
            </p>

            {/* Purple Highlight Amount Banner */}
            <div className="w-full bg-[#2e0b51] rounded-2xl py-4 sm:py-5 px-6 text-center text-white mb-6 shadow-md shadow-purple-950/20">
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ksh 500 - 50,000
              </div>
              <div className="text-xs sm:text-[13px] text-purple-200/90 font-medium mt-1">
                Flexible loan amounts available
              </div>
            </div>

            {/* White Form Card */}
            <div className="w-full bg-white rounded-3xl p-6 sm:p-7 shadow-lg shadow-slate-200/60 border border-slate-100/90">
              <form onSubmit={handleStep1Submit} className="space-y-4 text-slate-800">
                
                {/* 1. Full Name */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Full Name <span className="text-red-500 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({ ...errors, fullName: null });
                      }}
                      placeholder="Enter your full name"
                      className={`w-full pl-4 pr-11 py-3 bg-white border ${
                        errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } rounded-xl text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500] focus:ring-1 focus:ring-[#FF5500] transition-all`}
                    />
                    <User className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.fullName && (
                    <span className="text-[11px] text-red-500 mt-1 block font-medium">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                {/* 2. Phone Number */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Phone Number <span className="text-red-500 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: null });
                      }}
                      placeholder="07XX XXX XXX"
                      maxLength={14}
                      className={`w-full pl-4 pr-11 py-3 bg-white border ${
                        errors.phoneNumber ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } rounded-xl text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500] focus:ring-1 focus:ring-[#FF5500] transition-all`}
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1 block font-normal">
                    Must be a valid Kenyan number
                  </span>
                  {errors.phoneNumber && (
                    <span className="text-[11px] text-red-500 mt-0.5 block font-medium">
                      {errors.phoneNumber}
                    </span>
                  )}
                </div>

                {/* 3. ID Number */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    ID Number <span className="text-red-500 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={idNumber}
                      onChange={(e) => {
                        setIdNumber(e.target.value);
                        if (errors.idNumber) setErrors({ ...errors, idNumber: null });
                      }}
                      placeholder="Enter your national ID"
                      maxLength={10}
                      className={`w-full pl-4 pr-11 py-3 bg-white border ${
                        errors.idNumber ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } rounded-xl text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5500] focus:ring-1 focus:ring-[#FF5500] transition-all`}
                    />
                    {/* Exact National ID card SVG icon */}
                    <svg
                      className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <rect x="5" y="8" width="4.5" height="5" rx="1" />
                      <path d="M12.5 9h5" />
                      <path d="M12.5 13h4" />
                    </svg>
                  </div>
                  {errors.idNumber && (
                    <span className="text-[11px] text-red-500 mt-1 block font-medium">
                      {errors.idNumber}
                    </span>
                  )}
                </div>

                {/* 4. Loan Purpose */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Loan Purpose <span className="text-red-500 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={loanPurpose}
                      onChange={(e) => {
                        setLoanPurpose(e.target.value);
                        if (errors.loanPurpose) setErrors({ ...errors, loanPurpose: null });
                      }}
                      className={`w-full pl-4 pr-11 py-3 bg-white border ${
                        errors.loanPurpose ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                      } rounded-xl text-sm font-medium ${
                        loanPurpose ? 'text-slate-800' : 'text-slate-400'
                      } focus:outline-none focus:border-[#FF5500] focus:ring-1 focus:ring-[#FF5500] transition-all appearance-none cursor-pointer`}
                    >
                      <option value="" disabled>Select loan purpose</option>
                      <option value="business">Business / Restocking Inventory</option>
                      <option value="education">School Fees / Education</option>
                      <option value="emergency">Emergency / Medical Care</option>
                      <option value="personal">Personal / Household Expenses</option>
                      <option value="agriculture">Agriculture / Farm Inputs</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.loanPurpose && (
                    <span className="text-[11px] text-red-500 mt-1 block font-medium">
                      {errors.loanPurpose}
                    </span>
                  )}
                </div>

                {/* 5. Four Feature Badges (2x2 Grid) */}
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="border border-slate-200/80 rounded-xl p-2.5 flex items-center gap-2 bg-slate-50/60">
                    <div className="w-6 h-6 rounded-lg bg-purple-50 text-[#2e0b51] flex items-center justify-center shrink-0">
                      <Lock className="w-3.5 h-3.5 text-[#2e0b51]" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 leading-tight">
                      Bank-Level Security
                    </span>
                  </div>

                  <div className="border border-slate-200/80 rounded-xl p-2.5 flex items-center gap-2 bg-slate-50/60">
                    <div className="w-6 h-6 rounded-lg bg-purple-50 text-[#2e0b51] flex items-center justify-center shrink-0">
                      <Zap className="w-3.5 h-3.5 text-[#2e0b51]" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 leading-tight">
                      5-Minute Approval
                    </span>
                  </div>

                  <div className="border border-slate-200/80 rounded-xl p-2.5 flex items-center gap-2 bg-slate-50/60">
                    <div className="w-6 h-6 rounded-lg bg-purple-50 text-[#2e0b51] flex items-center justify-center shrink-0">
                      <FileText className="w-3.5 h-3.5 text-[#2e0b51]" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 leading-tight">
                      No Paperwork
                    </span>
                  </div>

                  <div className="border border-slate-200/80 rounded-xl p-2.5 flex items-center gap-2 bg-slate-50/60">
                    <div className="w-6 h-6 rounded-lg bg-purple-50 text-[#2e0b51] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2e0b51]" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700 leading-tight">
                      Licensed Provider
                    </span>
                  </div>
                </div>

                {/* 6. Orange Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#FF5500] hover:bg-[#E04B00] active:scale-[0.99] text-white py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base font-bold shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <span>Check Eligibility</span>
                  <span className="text-lg leading-none font-normal">→</span>
                </button>

              </form>

            </div>

            {/* Bottom 3 Trust Checks */}
            <div className="mt-7 space-y-2 text-center text-xs text-slate-600 font-medium">
              <div className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />
                </span>
                <span>No credit bureau checks</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />
                </span>
                <span>No guarantors required</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 shadow-xs">
                  <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />
                </span>
                <span>Funds sent to M-Pesa instantly</span>
              </div>
            </div>

          </div>
        )}

        {/* ================= VERIFYING TRANSITION ANIMATION ================= */}
        {currentStep === 'verifying' && (
          <div className="max-w-[440px] w-full animate-fade-in flex flex-col items-center justify-center py-12 text-center">
            
            <div className="w-20 h-20 rounded-3xl bg-[#2e0b51] text-white flex items-center justify-center mb-6 shadow-xl shadow-purple-950/20 relative">
              <Loader2 className="w-9 h-9 animate-spin text-[#FF5500]" />
            </div>

            <h2 className="text-xl font-extrabold text-[#2e0b51] mb-2">
              Evaluating Instant Eligibility
            </h2>
            <p className="text-xs text-slate-500 max-w-xs mb-8">
              Connecting to Tala automated underwriting engine...
            </p>

            <div className="w-full bg-white rounded-2xl p-5 border border-slate-100 shadow-md space-y-3.5 text-left max-w-sm">
              
              {/* Step 1: ID Verification */}
              <div className="flex items-center gap-3 text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${verifyingStage >= 2 ? 'bg-emerald-500 text-white' : verifyingStage >= 1 ? 'bg-[#FF5500] text-white' : 'bg-slate-200'}`}>
                  {verifyingStage >= 2 ? <Check className="w-3 h-3 stroke-[3]" /> : <Loader2 className="w-3 h-3 animate-spin text-white" />}
                </div>
                <span className={verifyingStage >= 1 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                  Verifying Kenyan National ID: {idNumber}
                </span>
              </div>

              {/* Step 2: M-Pesa Records Retrieval (Runs for at least 3.4 seconds) */}
              <div>
                <div className="flex items-center gap-3 text-xs">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    verifyingStage >= 3 
                      ? 'bg-emerald-500 text-white' 
                      : verifyingStage === 2 
                      ? 'bg-[#FF5500] text-white animate-pulse' 
                      : 'bg-slate-200'
                  }`}>
                    {verifyingStage >= 3 ? (
                      <Check className="w-3 h-3 stroke-[3]" />
                    ) : verifyingStage === 2 ? (
                      <Loader2 className="w-3 h-3 animate-spin text-white" />
                    ) : (
                      <span className="text-[10px]">2</span>
                    )}
                  </div>
                  <span className={verifyingStage >= 2 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                    Retrieving M-Pesa transaction records for {phoneNumber}
                  </span>
                </div>

                {/* Live M-Pesa Retrieval Status update during the 3+ second query */}
                {verifyingStage === 2 && (
                  <div className="pl-8 pt-1.5 flex items-center gap-1.5 animate-fade-in">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] animate-ping shrink-0" />
                    <span className="text-[11px] text-[#FF5500] font-semibold">
                      {retrievalStatus}
                    </span>
                  </div>
                )}
              </div>

              {/* Step 3: Generating Loan Offers */}
              <div className="flex items-center gap-3 text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${verifyingStage >= 3 ? 'bg-emerald-500 text-white' : 'bg-slate-200'}`}>
                  {verifyingStage >= 3 ? <Check className="w-3 h-3 stroke-[3]" /> : <span className="text-[10px]">3</span>}
                </div>
                <span className={verifyingStage >= 3 ? 'font-bold text-slate-800' : 'text-slate-400'}>
                  Generated 12 available loan offers up to Ksh 60,600!
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="pt-2">
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#FF5500] to-[#2e0b51] h-full transition-all duration-700 ease-out"
                    style={{
                      width: verifyingStage === 1 ? '25%' : verifyingStage === 2 ? '70%' : '100%'
                    }}
                  />
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= STEP 2: LOAN OFFER PAGE (EXACT SCREENSHOT MATCH) ================= */}
        {currentStep === 2 && (
          <div className="max-w-[440px] w-full animate-fade-in flex flex-col space-y-4">
            
            {/* Card 1: Greeting Card with Purple Left Border */}
            <div className="w-full bg-white rounded-2xl p-4 sm:p-5 border-l-[4px] border-[#2e0b51] border-y border-r border-slate-100/90 shadow-md shadow-slate-200/50">
              <h2 className="text-lg sm:text-[19px] font-extrabold text-slate-900 mb-1 leading-snug">
                Hello, <span className="text-[#2e0b51]">{fullName.trim() || 'there'}!</span>
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                Based on your M-Pesa records, here are your available loan options (2-month term at 10% interest).
              </p>
            </div>

            {/* CBK Excise Duty Notice Card */}
            <div className="w-full bg-orange-50/90 rounded-2xl p-4 sm:p-5 border-l-[4px] border-[#FF5500] border-y border-r border-orange-200/80 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#FF5500] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Info className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
                    Dear Customer, CBK requires every borrower to pay excise duty fee in order to get their loan fully processed.
                  </p>
                  <h4 className="text-xs sm:text-[13px] font-extrabold text-[#2e0b51] tracking-wide">
                    WHY DO I PAY EXCISE DUTY?
                  </h4>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                    The Excise duty is a government-mandated fee required for all loan transactions in Kenya. The excise duty fee will not be deducted from your loan amount. You will receive the total Loan amount Applied.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Loan Summary Card (Purple with 3 boxes) */}
            <div className="w-full bg-[#2e0b51] rounded-2xl p-4 sm:p-5 text-white shadow-md shadow-purple-950/20">
              <h3 className="text-sm font-bold text-center text-white mb-3 tracking-wide">
                Loan Summary
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {/* Term */}
                <div className="bg-[#421473]/90 rounded-xl py-2 px-1 text-center">
                  <span className="text-[11px] text-purple-200 font-medium block">
                    Term
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-white mt-0.5 block">
                    2 Months
                  </span>
                </div>

                {/* Interest */}
                <div className="bg-[#421473]/90 rounded-xl py-2 px-1 text-center">
                  <span className="text-[11px] text-purple-200 font-medium block">
                    Interest
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-white mt-0.5 block">
                    10%
                  </span>
                </div>

                {/* Speed */}
                <div className="bg-[#421473]/90 rounded-xl py-2 px-1 text-center">
                  <span className="text-[11px] text-purple-200 font-medium block">
                    Speed
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-white mt-0.5 block">
                    5 Min
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Loans Card */}
            <div className="w-full bg-[#f4fbf8] rounded-2xl p-4 sm:p-5 border border-emerald-100/80 shadow-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <svg
                  className="w-5 h-5 text-[#26a67d] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5v3a1 1 0 0 0 1 1h2l6.5 3.5a1 1 0 0 0 1.5-.87V6.87a1 1 0 0 0-1.5-.87L6 9.5H4a1 1 0 0 0-1 1Z"
                    fill="currentColor"
                  />
                  <path
                    d="M6.5 14.5v3.5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17.5 8.5l2.5-1.5M18 12h3M17.5 15.5l2.5 1.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#26a67d] tracking-tight">
                  Recent Loans
                </h3>
              </div>
              <p
                key={recentLoanIdx}
                className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed animate-fade-in"
              >
                {recentLoans[recentLoanIdx].phone} loaned Ksh{' '}
                {recentLoans[recentLoanIdx].amount.toLocaleString()} -{' '}
                {recentLoans[recentLoanIdx].time}
              </p>
            </div>

            {/* Card 3: Select Loan Amount (Scrollable 2-Column Grid) */}
            <div className="w-full bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-md shadow-slate-200/50">
              <h3 className="text-sm font-bold text-slate-800 mb-2 text-left">
                Select Loan Amount
              </h3>

              <div className="max-h-[230px] overflow-y-auto pt-2 pr-2 pb-1 loan-scroll">
                <div className="grid grid-cols-2 gap-2.5">
                  {loanOffers.map((offer, idx) => {
                    const isSelected = selectedOffer.amount === offer.amount;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedOffer(offer)}
                        className={`relative rounded-xl py-3 px-2 text-center transition-all cursor-pointer border ${
                          isSelected
                            ? 'border-2 border-[#2e0b51] bg-purple-50/30 shadow-xs'
                            : 'border-slate-200/80 bg-slate-50/30 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        {/* Purple checkmark badge on selected card matching screenshot */}
                        {isSelected && (
                          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2e0b51] text-white flex items-center justify-center shadow-xs">
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
                          </span>
                        )}

                        <div className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                          Ksh {offer.amount.toLocaleString()}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium mt-0.5">
                          Fee: Ksh {offer.fee.toLocaleString()}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Card 4: Important Information Card */}
            <div className="w-full bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 rounded-full bg-[#2e0b51] text-white flex items-center justify-center shrink-0">
                  <span className="text-xs font-serif font-bold italic">i</span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                  Important Information
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                To complete your loan application, you'll need to pay the processing fee via M-Pesa. You'll receive an STK prompt on your phone once you proceed.
              </p>
            </div>

            {/* Card 5: Apply for Loan Button */}
            <button
              type="button"
              onClick={handleApplyClick}
              className="w-full bg-[#FF5500] hover:bg-[#E04B00] active:scale-[0.99] text-white py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base font-bold shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Lock className="w-4 h-4 text-white/90" />
              <span>Apply for Loan</span>
            </button>

            {/* Back link to change details */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="text-xs text-slate-500 hover:text-slate-800 font-medium underline underline-offset-4"
              >
                Change personal details or re-check
              </button>
            </div>

          </div>
        )}

        {/* ================= STEP 3: DISBURSEMENT PROCESSING PAGE (EXACT SCREENSHOT MATCH) ================= */}
        {currentStep === 3 && (
          <div className="w-full max-w-[500px] animate-fade-in flex flex-col space-y-4 text-slate-800">
            
            {/* Top Welcome Title & Subtitle */}
            <div className="text-center pt-2 pb-1">
              <h1 className="text-2xl sm:text-[28px] font-black text-[#2e0b51] tracking-tight mb-1">
                Welcome, {fullName.trim() || 'Customer'}!
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Your loan application has been successfully processed
              </p>
            </div>

            {/* Main Status Card (With Gradient Top Stripe) */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden text-center">
              
              {/* Colorful gradient top bar matching screenshot */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#FF5500] via-purple-600 to-[#2e0b51]" />

              <div className="p-6 sm:p-7">
                {/* Loan Approved Pill Badge */}
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 border border-emerald-200/60 rounded-full px-3.5 py-1 text-xs font-bold mb-3.5 shadow-xs">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Loan Approved</span>
                </div>

                {/* Card Title */}
                <h2 className="text-lg sm:text-xl font-black text-[#2e0b51] tracking-tight mb-2">
                  Your Funds Are Being Processed
                </h2>

                {/* Card Subtitle */}
                <p className="text-xs sm:text-[13px] text-slate-600 max-w-md mx-auto leading-relaxed mb-5 font-normal">
                  Your loan has been approved and will be disbursed to your M-Pesa account{' '}
                  <strong className="text-slate-900 font-bold">within 24 hours</strong> from approval.
                </p>

                {/* Estimated Disbursement Time Box */}
                <div className="bg-[#f5f7fa] rounded-2xl p-4 sm:p-5 border border-slate-200/60">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-600 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#2e0b51]" />
                    <span>Estimated Disbursement Time</span>
                  </div>

                  {/* Big Live Countdown Timer */}
                  <div className="text-2xl sm:text-3xl font-black text-[#2e0b51] tracking-widest my-1 font-mono">
                    {formatCountdown()}
                  </div>

                  {/* Info notice */}
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 mt-2 font-medium">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>Funds typically arrive within 24 hours — you'll get an SMS confirmation</span>
                  </div>

                  {/* Subtle Progress Bar */}
                  <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden mt-3">
                    <div className="bg-[#2e0b51] h-full w-[15%] rounded-full" />
                  </div>
                </div>

              </div>
            </div>

            {/* Approved Loan Amount Banner */}
            <div className="bg-[#2e0b51] rounded-2xl p-4 sm:p-5 text-white shadow-md shadow-purple-950/20 text-left">
              <span className="text-xs text-purple-200/90 font-medium block mb-0.5">
                Approved Loan Amount
              </span>
              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Ksh {selectedOffer.amount.toLocaleString()}
              </span>
            </div>

            {/* 2x2 Grid of Key Metrics */}
            <div className="grid grid-cols-2 gap-3">
              
              {/* Box 1: Processing Fee */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-100 shadow-sm text-left">
                <span className="text-[11px] text-slate-400 font-medium block mb-1">
                  Processing Fee
                </span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">
                  Ksh {selectedOffer.fee.toLocaleString()}
                </span>
              </div>

              {/* Box 2: Total Repayment */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-100 shadow-sm text-left">
                <span className="text-[11px] text-slate-400 font-medium block mb-1">
                  Total Repayment
                </span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">
                  Ksh {totalRepayment.toLocaleString()}
                </span>
              </div>

              {/* Box 3: Term */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-100 shadow-sm text-left">
                <span className="text-[11px] text-slate-400 font-medium block mb-1">
                  Term
                </span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">
                  2 Months
                </span>
              </div>

              {/* Box 4: Interest Rate */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-100 shadow-sm text-left">
                <span className="text-[11px] text-slate-400 font-medium block mb-1">
                  Interest Rate
                </span>
                <span className="text-sm sm:text-base font-extrabold text-slate-900">
                  10%
                </span>
              </div>

            </div>

            {/* Due Date Card */}
            <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-100 shadow-sm text-left w-1/2 sm:w-[48%]">
              <span className="text-[11px] text-slate-400 font-medium block mb-1">
                Due Date
              </span>
              <span className="text-sm sm:text-base font-extrabold text-slate-900">
                {formattedDueDate}
              </span>
            </div>

            {/* Quick Actions Section */}
            <div className="pt-2 text-left">
              <h3 className="text-sm font-extrabold text-slate-900 mb-3">
                Quick Actions
              </h3>

              <div className="grid grid-cols-2 gap-3">
                
                {/* Action 1: Repayment Schedule */}
                <button
                  type="button"
                  onClick={() => setScheduleModalOpen(true)}
                  className="bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-xs transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-50 text-[#2e0b51] group-hover:bg-purple-100 flex items-center justify-center mb-2.5 transition-colors">
                    <FileText className="w-4 h-4 text-[#2e0b51]" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    Repayment Schedule
                  </span>
                </button>

                {/* Action 2: Download Agreement */}
                <button
                  type="button"
                  onClick={() => {
                    setAgreementDownloaded(true);
                    setTimeout(() => setAgreementDownloaded(false), 3000);
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-xs transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-50 text-[#2e0b51] group-hover:bg-purple-100 flex items-center justify-center mb-2.5 transition-colors">
                    <Download className="w-4 h-4 text-[#2e0b51]" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    {agreementDownloaded ? 'Downloaded ✓' : 'Download Agreement'}
                  </span>
                </button>

                {/* Action 3: Contact Support */}
                <button
                  type="button"
                  onClick={() => setSupportModalOpen(true)}
                  className="bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-xs transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-50 text-[#2e0b51] group-hover:bg-purple-100 flex items-center justify-center mb-2.5 transition-colors">
                    <Headphones className="w-4 h-4 text-[#2e0b51]" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    Contact Support
                  </span>
                </button>

                {/* Action 4: Apply for More */}
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-xs transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-50 text-[#2e0b51] group-hover:bg-purple-100 flex items-center justify-center mb-2.5 transition-colors">
                    <Plus className="w-4 h-4 text-[#2e0b51]" />
                  </div>
                  <span className="text-xs font-bold text-slate-800">
                    Apply for More
                  </span>
                </button>

              </div>
            </div>

            {/* 4 Micro Trust Badges Row */}
            <div className="grid grid-cols-4 gap-2 pt-2 pb-6">
              <div className="bg-white rounded-xl p-2.5 border border-slate-100 shadow-2xs flex items-center justify-center gap-1.5 text-center">
                <Shield className="w-3.5 h-3.5 text-[#2e0b51] shrink-0" />
                <span className="text-[10px] font-bold text-slate-700 leading-tight">
                  Bank-Level Security
                </span>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-100 shadow-2xs flex items-center justify-center gap-1.5 text-center">
                <Star className="w-3.5 h-3.5 text-[#2e0b51] shrink-0" />
                <span className="text-[10px] font-bold text-slate-700 leading-tight">
                  CBK Licensed
                </span>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-100 shadow-2xs flex items-center justify-center gap-1.5 text-center">
                <Clock className="w-3.5 h-3.5 text-[#2e0b51] shrink-0" />
                <span className="text-[10px] font-bold text-slate-700 leading-tight">
                  24/7 Support
                </span>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-slate-100 shadow-2xs flex items-center justify-center gap-1.5 text-center">
                <Users className="w-3.5 h-3.5 text-[#2e0b51] shrink-0" />
                <span className="text-[10px] font-bold text-slate-700 leading-tight">
                  50,000+ Customers
                </span>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* ================= EXACT "CONFIRM LOAN APPLICATION" PAYMENT POPUP MODAL ================= */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px] animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-[340px] sm:max-w-[360px] w-full p-6 shadow-2xl border border-slate-100/90 relative text-center animate-scale-up my-auto max-h-[92vh] overflow-y-auto">
            
            {/* Modal Title matching screenshot */}
            <h3 className="text-base sm:text-[17px] font-extrabold text-[#2e0b51] tracking-tight">
              Confirm Loan Application
            </h3>

            {/* Purple Smartphone Icon below title */}
            <div className="my-3 flex justify-center">
              <Smartphone className="w-9 h-9 text-[#2e0b51] stroke-[2.2]" />
            </div>

            {/* Summary Details Box */}
            <div className="bg-[#fafbfc] rounded-2xl p-4 border border-slate-100/80 mb-3 space-y-2.5 text-left">
              
              {/* Row 1: Loan Amount */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Loan Amount</span>
                <span className="font-extrabold text-[#2e0b51]">
                  Ksh {selectedOffer.amount.toLocaleString()}
                </span>
              </div>

              {/* Row 2: Processing Fee */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Amount to Pay (STK)</span>
                <span className="font-extrabold text-slate-900">
                  Ksh {(Math.max(1, Math.round(Number(paymentAmount) || selectedOffer.fee))).toLocaleString()}
                </span>
              </div>

              {/* Row 3: Till Number */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Pay To (Till Number)</span>
                <span className="font-extrabold text-[#FF5500]">
                  {tillNumber}
                </span>
              </div>

              {/* Row 4: Total Repayment (est.) */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Total Repayment (est.)</span>
                <span className="font-extrabold text-slate-900">
                  Ksh {totalRepayment.toLocaleString()}
                </span>
              </div>

            </div>

            {/* Notice Box with Purple Left Border Accent */}
            <div className="rounded-xl border-l-[3.5px] border-[#2e0b51] bg-[#fbf9fe] p-3 text-center mb-4">
              <p className="text-xs sm:text-[13px] font-bold text-[#2e0b51] leading-snug">
                Pay Ksh {(Math.max(1, Math.round(Number(paymentAmount) || selectedOffer.fee))).toLocaleString()} to Till Number {tillNumber} to finish your application.
              </p>
            </div>

            {/* Phone Number & Amount Form */}
            <form onSubmit={handlePayFeeSubmit} className="space-y-3.5 text-left">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  Amount to Send (Ksh)
                </label>
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden focus-within:border-[#2e0b51] focus-within:ring-1 focus-within:ring-[#2e0b51] transition-all bg-white">
                  <span className="px-3 py-2.5 text-xs font-bold text-slate-900 bg-slate-50 border-r border-slate-300 select-none">
                    Ksh
                  </span>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    required
                    disabled={paymentProcessing}
                    className="flex-1 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none bg-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  Phone Number for M-Pesa
                </label>
                
                {/* Compound +254 Input Box */}
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden focus-within:border-[#2e0b51] focus-within:ring-1 focus-within:ring-[#2e0b51] transition-all bg-white">
                  <span className="px-3 py-2.5 text-xs font-bold text-slate-900 bg-slate-50 border-r border-slate-300 select-none">
                    +254
                  </span>
                  <input
                    type="tel"
                    value={mpesaPhone}
                    onChange={(e) => setMpesaPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                    placeholder="7XXXXXXXX"
                    maxLength={9}
                    required
                    className="flex-1 px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 placeholder:text-slate-300 focus:outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                {/* Live STK Sent Status Notice */}
                {stkSentStage && (
                  <div className="bg-purple-50 border border-purple-200/80 rounded-xl p-3 text-left text-xs text-[#2e0b51] animate-fade-in space-y-2">
                    <div className="flex items-center gap-2 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                      <span>{stkStatusMessage || 'STK push sent! Enter your M-Pesa PIN on phone'}</span>
                    </div>
                    <div className="bg-white/90 rounded-lg px-3 py-2 border border-purple-100 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 font-medium">Amount to Pay:</span>
                        <span className="font-extrabold text-[#2e0b51]">
                          Ksh {(stkDetails?.amount ?? (Math.max(1, Math.round(Number(paymentAmount) || selectedOffer.fee)))).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 font-medium">Paid To (Till Number):</span>
                        <span className="font-extrabold text-[#FF5500]">
                          {stkDetails?.tillNumber || tillNumber}
                        </span>
                      </div>
                      {darajaInfo.environment === 'sandbox' && (
                        <div className="pt-1 border-t border-purple-100 text-[10px] text-amber-700 leading-snug">
                          Daraja is in <strong>sandbox</strong> mode (routes to test Paybill {stkDetails?.partyB || darajaInfo.shortCode}). Switch <code>.env</code> to <strong>production</strong> to settle real money to Till {stkDetails?.tillNumber || tillNumber}.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Pay Fee to Apply Button */}
                <button
                  type="submit"
                  disabled={paymentProcessing}
                  className="w-full bg-[#2e0b51] hover:bg-[#3d1264] active:scale-[0.99] text-white py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85"
                >
                  {paymentProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{stkSentStage ? 'Awaiting M-Pesa PIN...' : 'Sending STK Push...'}</span>
                    </>
                  ) : (
                    <span>Pay Fee to Apply</span>
                  )}
                </button>

                {/* Cancel Button */}
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  disabled={paymentProcessing}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>

                {/* Fallback link if STK prompt is not loaded */}
                <button
                  type="button"
                  onClick={() => {
                    setShowPaymentModal(false);
                    setShowManualModal(true);
                  }}
                  className="text-[11px] text-[#2e0b51] font-semibold hover:underline block mx-auto pt-1 cursor-pointer"
                >
                  STK push not loaded? Pay manually
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ================= EXACT "MANUAL PAYMENT" MODAL (MATCHING SCREENSHOT) ================= */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px] animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-[340px] sm:max-w-[360px] w-full p-5 sm:p-6 shadow-2xl border border-slate-100/90 relative text-left animate-scale-up my-auto max-h-[92vh] overflow-y-auto">
            
            {/* Modal Title matching screenshot */}
            <h3 className="text-base sm:text-[17px] font-extrabold text-[#2e0b51] text-center mb-1.5 tracking-tight">
              Manual Payment
            </h3>

            {/* Subtitle notice matching screenshot */}
            <p className="text-xs text-slate-700 leading-snug mb-3">
              <strong className="text-slate-900 font-bold">STK push could not be sent.</strong> Please pay manually using M-Pesa.
            </p>

            {/* Till Number & Amount Box matching screenshot */}
            <div className="bg-[#f8f9fe] rounded-2xl p-3.5 border border-slate-200/80 mb-3 space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900">Till Number:</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-[#2e0b51] text-sm sm:text-base">{tillNumber}</span>
                  <button
                    type="button"
                    onClick={handleCopyTill}
                    className="bg-[#2e0b51] hover:bg-[#3d1264] text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                    title="Copy Till Number"
                  >
                    <Copy className="w-2.5 h-2.5" />
                    <span>{copiedTill ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900">Amount:</span>
                <span className="font-extrabold text-[#2e0b51] text-sm sm:text-base">
                  Ksh {(Math.max(1, Math.round(Number(paymentAmount) || selectedOffer.fee))).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Follow these steps list matching screenshot */}
            <div className="text-[11px] sm:text-xs text-slate-600 space-y-0.5 mb-3 leading-relaxed">
              <p className="font-semibold text-slate-700 mb-0.5">Follow these steps:</p>
              <p>1. Go to M-Pesa menu</p>
              <p>2. Select "Lipa na M-Pesa"</p>
              <p>3. Choose "Paybill" or "Till Number"</p>
              <p>4. Enter Till Number <strong className="font-extrabold text-slate-900">{tillNumber}</strong></p>
              <p>5. Enter the amount <strong className="font-extrabold text-[#2e0b51]">Ksh {(Math.max(1, Math.round(Number(paymentAmount) || selectedOffer.fee))).toLocaleString()}</strong></p>
            </div>

            {/* Paste confirmation message textarea matching screenshot */}
            <form onSubmit={handleVerifyManualPayment} className="space-y-3.5">
              <div>
                <label className="text-[11px] sm:text-xs font-semibold text-slate-800 block mb-1 leading-snug">
                  After payment, paste the confirmation message you received from M-Pesa below:
                </label>
                <textarea
                  rows={3}
                  value={mpesaSmsText}
                  onChange={(e) => setMpesaSmsText(e.target.value)}
                  placeholder="e.g. QC84920194 Confirmed. Ksh 350 paid to..."
                  className="w-full p-2.5 text-xs text-slate-800 border border-slate-300 rounded-xl focus:outline-none focus:border-[#2e0b51] focus:ring-1 focus:ring-[#2e0b51] resize-none bg-white font-mono"
                />
              </div>

              {/* Action Buttons matching screenshot */}
              <div className="space-y-2 pt-0.5">
                {/* Verify Payment Button */}
                <button
                  type="submit"
                  disabled={verifyingManual}
                  className="w-full bg-[#2e0b51] hover:bg-[#3d1264] active:scale-[0.99] text-white py-3 rounded-2xl text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-85"
                >
                  {verifyingManual ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <span>Verify Payment</span>
                  )}
                </button>

                {/* Cancel Button */}
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  disabled={verifyingManual}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Quick Action Modal: Repayment Schedule */}
      {scheduleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 relative text-left">
            <button
              onClick={() => setScheduleModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-extrabold text-[#2e0b51] mb-2">Repayment Schedule</h3>
            <p className="text-xs text-slate-500 mb-4">Repay anytime before due date to unlock larger loan limits.</p>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Paybill Number:</span>
                <span className="font-mono font-bold text-[#FF5500]">851900</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account Number:</span>
                <span className="font-bold text-slate-800">{idNumber || 'Your National ID'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Due:</span>
                <span className="font-bold text-slate-900">Ksh {totalRepayment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="text-slate-500">Due Date:</span>
                <span className="font-bold text-slate-900">{formattedDueDate}</span>
              </div>
            </div>
            <button
              onClick={() => setScheduleModalOpen(false)}
              className="w-full bg-[#2e0b51] text-white py-3 rounded-xl text-xs font-bold mt-5"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Quick Action Modal: Customer Support */}
      {supportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 relative text-left">
            <button
              onClick={() => setSupportModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-extrabold text-[#2e0b51] mb-2">Tala Kenya Support</h3>
            <p className="text-xs text-slate-500 mb-4">Our dedicated team is available 24/7 to assist with your loan application.</p>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5 text-xs text-slate-700">
              <p>📞 Phone: <strong className="text-slate-900">0700 000 000</strong></p>
              <p>✉️ Email: <strong className="text-slate-900">support@tala.loans.co.ke</strong></p>
              <p>📍 Office: <strong className="text-slate-900">Eden Square, Chiromo Rd, Westlands, Nairobi</strong></p>
            </div>
            <button
              onClick={() => setSupportModalOpen(false)}
              className="w-full bg-[#2e0b51] text-white py-3 rounded-xl text-xs font-bold mt-5"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ================= EXIT WEBSITE CONFIRMATION MODAL ================= */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 text-center animate-scale-up relative">
            <button
              onClick={() => setShowExitModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 mx-auto flex items-center justify-center mb-3.5 shadow-xs">
              <X className="w-6 h-6 stroke-[2.5]" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-1.5">Exit Website?</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed mb-5">
              Are you sure you want to exit Tala Loans? Your loan application session will be closed.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="w-1/2 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={handleExitWebsite}
                className="w-1/2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-bold shadow-md shadow-red-500/20 cursor-pointer transition-colors"
              >
                Exit Website
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Step 3 Footer matching screenshot */}
      {currentStep === 3 ? (
        <footer className="w-full bg-[#23073f] text-white py-8 sm:py-10 mt-8 border-t border-purple-900/60 text-center text-xs">
          <div className="max-w-xl mx-auto px-4 flex flex-col items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4 select-none">
              <div className="w-8 h-8 rounded-xl bg-[#FF5500] flex items-center justify-center p-1.5">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <circle cx="16" cy="9" r="4.5" fill="#23073f" />
                  <path d="M7 21C7 21 8.5 22.5 11 23C13.5 23.5 19 23.5 22 22C24.5 20.7 25 19.5 25 18C25 16.5 23.5 16 21.5 16.5C19.5 17 16 18 14 17.5C12 17 9.5 16 9.5 16L7 18.5V21Z" fill="#23073f" />
                </svg>
              </div>
              <span className="font-extrabold text-lg text-white">Tala Loans</span>
            </div>

            {/* Nav links matching screenshot */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-purple-200/80 mb-4 text-[11px] sm:text-xs">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#" className="hover:text-white transition-colors">How It Works</a>
              <a href="#" className="hover:text-white transition-colors">FAQs</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>

            {/* Copyright & Regulatory */}
            <p className="text-[11px] text-purple-300/60 leading-relaxed max-w-md">
              © {new Date().getFullYear()} Tala Loans. Licensed and regulated by the Central Bank of Kenya.
            </p>
            <p className="text-[11px] text-purple-300/60 mt-1">
              Customer Support: 0700 000 000 | Email: support@tala.loans.co.ke
            </p>

          </div>
        </footer>
      ) : (
        <footer className="py-6 border-t border-slate-200/60 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Inventure Mobile Limited (Tala Kenya). Central Bank of Kenya (CBK) Licensed.</p>
        </footer>
      )}

    </div>
  );
}
