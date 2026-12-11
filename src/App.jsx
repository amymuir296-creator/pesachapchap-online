import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveDemo from './components/InteractiveDemo';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

// Landing & Sign-Up Page Designs
import TalaSignUpPage from './pages/TalaSignUpPage';
import TalaLandingPage from './pages/TalaLandingPage';
import LoanLandingPage from './pages/LoanLandingPage';
import AgencyLandingPage from './pages/AgencyLandingPage';
import MobileAppLandingPage from './pages/MobileAppLandingPage';

export default function App() {
  const getInitialDesign = () => {
    if (typeof window !== 'undefined' && window.location.pathname === '/signup') {
      return 'tala-signup';
    }
    return 'tala-landing';
  };

  // 'tala-landing' (Default entry for new users) | 'tala-signup' | 'loan' | 'saas' | 'agency' | 'mobile'
  const [activeDesign, setActiveDesign] = useState(getInitialDesign);

  const navigateDesign = (design) => {
    setActiveDesign(design);
    if (typeof window !== 'undefined') {
      const targetPath = design === 'tala-signup' ? '/signup' : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ design }, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setActiveDesign(getInitialDesign());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // SaaS modal controls
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [initialEmail, setInitialEmail] = useState('');

  const handleOpenAuth = (mode = 'signup', plan = '', email = '') => {
    setAuthMode(mode);
    setSelectedPlan(plan);
    setInitialEmail(email);
    setAuthModalOpen(true);
  };

  const handleWatchDemo = () => {
    const demoElement = document.getElementById('demo');
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Primary: Tala Check Eligibility / Sign-Up Page */}
      {(activeDesign === 'tala-signup' || activeDesign === 'tala') && (
        <div className="flex-1 animate-fade-in">
          <TalaSignUpPage
            onBack={() => navigateDesign('tala-landing')}
            onNavigateHome={() => navigateDesign('tala-landing')}
          />
        </div>
      )}

      {/* Tala Loans Full Landing Page (Initial Entry) */}
      {activeDesign === 'tala-landing' && (
        <div className="flex-1 animate-fade-in">
          <TalaLandingPage
            onNavigateSignUp={() => navigateDesign('tala-signup')}
          />
        </div>
      )}

      {/* Alternative: CrediFlow Loan & Fintech */}
      {activeDesign === 'loan' && (
        <div className="flex-1 animate-fade-in">
          <LoanLandingPage />
        </div>
      )}

      {/* Alternative: AI SaaS Platform */}
      {activeDesign === 'saas' && (
        <div className="flex-1 flex flex-col animate-fade-in bg-slate-950 text-slate-100">
          <Navbar onOpenAuth={handleOpenAuth} />
          <main className="flex-1">
            <Hero onOpenAuth={handleOpenAuth} onWatchDemo={handleWatchDemo} />
            <InteractiveDemo />
            <Features onOpenAuth={handleOpenAuth} />
            <Pricing onOpenAuth={handleOpenAuth} />
            <Testimonials />
            <FAQ />
            <CTASection onOpenAuth={handleOpenAuth} />
          </main>
          <Footer />

          <AuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            initialMode={authMode}
            prefilledPlan={selectedPlan}
            initialEmail={initialEmail}
          />
        </div>
      )}

      {/* Alternative: Creative Agency & Bento Studio */}
      {activeDesign === 'agency' && (
        <div className="flex-1 animate-fade-in bg-slate-950 text-slate-100">
          <AgencyLandingPage />
        </div>
      )}

      {/* Alternative: Mobile Neobank & Virtual Card */}
      {activeDesign === 'mobile' && (
        <div className="flex-1 animate-fade-in bg-slate-950 text-slate-100">
          <MobileAppLandingPage />
        </div>
      )}
    </div>
  );
}
