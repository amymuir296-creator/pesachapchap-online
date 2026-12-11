import React, { useState } from 'react';
import TalaNavbar from '../components/tala/TalaNavbar';
import TalaHero from '../components/tala/TalaHero';
import TalaWhyChoose from '../components/tala/TalaWhyChoose';
import TalaFooter from '../components/tala/TalaFooter';
import TalaApplyModal from '../components/tala/TalaApplyModal';

export default function TalaLandingPage({ onNavigateSignUp }) {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [targetAmount, setTargetAmount] = useState(10000);
  const [targetPhone, setTargetPhone] = useState('');

  const handleOpenApply = (amount = 10000, phone = '') => {
    if (onNavigateSignUp) {
      onNavigateSignUp(amount, phone);
      return;
    }
    setTargetAmount(amount);
    setTargetPhone(phone);
    setApplyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#FF5500] selection:text-white flex flex-col justify-between">
      {/* Navbar */}
      <TalaNavbar onOpenApply={handleOpenApply} />

      {/* Main Content - Hero & Instant Limit Showcase */}
      <main className="flex-1">
        <TalaHero onOpenApply={handleOpenApply} />
        <TalaWhyChoose onOpenApply={handleOpenApply} />
      </main>

      {/* Footer */}
      <TalaFooter onOpenApply={handleOpenApply} />

      {/* Interactive Application Modal fallback */}
      <TalaApplyModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        defaultAmount={targetAmount}
        defaultPhone={targetPhone}
      />
    </div>
  );
}
