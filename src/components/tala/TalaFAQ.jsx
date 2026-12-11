import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function TalaFAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'How much can I borrow as a first-time applicant?',
      a: 'First-time borrowers in Kenya qualify for loans up to Ksh 10,000. As you repay your loans on time, our smart algorithm automatically increases your credit limit up to Ksh 50,000 and reduces your borrowing fees.',
    },
    {
      q: 'How fast will the cash arrive in my M-Pesa account?',
      a: 'Instantly! Once your loan application is approved and you accept the terms on your phone, the funds are automatically sent via the Safaricom M-Pesa network and typically reflect in your balance within 2 to 5 minutes, 24/7.',
    },
    {
      q: 'What is the official Tala M-Pesa Paybill number?',
      a: 'The official Tala Paybill number is 851900. Your account number is always your registered Safaricom mobile phone number. Always confirm the Paybill name displays "TALA" or "INVENTURE MOBILE" before entering your PIN.',
    },
    {
      q: 'What requirements do I need to get approved?',
      a: 'All you need is a valid Kenyan National ID, an active Safaricom M-Pesa line registered in your name, and a smartphone or computer to apply. There is no paperwork, collateral, or guarantor requirement.',
    },
    {
      q: 'Is Tala licensed and regulated in Kenya?',
      a: 'Yes, Tala is fully licensed and regulated by the Central Bank of Kenya (CBK) as an authorized Digital Credit Provider (DCP) in compliance with the Central Bank of Kenya Act and digital lending regulations.',
    },
    {
      q: 'Can I pay my loan in installments or repay early?',
      a: 'Absolutely. You can repay early at any time without any prepayment penalty. In fact, early and on-time repayments qualify you for higher limits and discounted interest rates on future loans. You can also make partial payments towards your balance anytime before the due date.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-[#2e0b51] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#FF5500]" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2e0b51] tracking-tight mb-4">
            Everything You Need to Know
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Got questions about borrowing, repayment, or credit limits? We have quick answers for you.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#FF5500] bg-orange-50/20 shadow-md ring-1 ring-[#FF5500]/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-[#2e0b51] text-base sm:text-lg focus:outline-none"
                >
                  <span>{item.q}</span>
                  <div className={`p-1.5 rounded-full transition-transform ${isOpen ? 'bg-[#FF5500] text-white rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-orange-100 pt-4 animate-fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Help Box */}
        <div className="mt-12 text-center p-6 bg-slate-50 border border-slate-200 rounded-3xl">
          <p className="text-sm text-slate-700 font-semibold mb-2">
            Still have questions or need assistance with an existing loan?
          </p>
          <p className="text-xs text-slate-500">
            Our Nairobi customer support team is available Mon–Sat, 8am–6pm via in-app chat, SMS, or email at{' '}
            <a href="mailto:support@tala.co.ke" className="text-[#FF5500] font-bold hover:underline">
              support@tala.co.ke
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
