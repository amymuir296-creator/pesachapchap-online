import React from 'react';
import { Rocket, Shield, Clock } from 'lucide-react';

export default function TalaWhyChoose({ onOpenApply }) {
  const features = [
    {
      title: 'Instant Approval',
      description: 'Get approved within minutes, not days. Our automated system works 24/7.',
      icon: Rocket,
    },
    {
      title: 'Secure & Private',
      description: 'Your data is protected with bank-level encryption and privacy controls.',
      icon: Shield,
    },
    {
      title: 'Flexible Repayment',
      description: 'Choose repayment terms that work for your budget and schedule.',
      icon: Clock,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#fcfdff] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Subtitle matching user image */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#2e0b51] tracking-tight mb-3 sm:mb-4">
            Why Choose Tala Loans
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            We're changing the way Kenyans access quick loans with a customer-first approach
          </p>
        </div>

        {/* 3 Feature Cards matching user image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 sm:p-9 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col items-center text-center hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Circular Lavender Icon Badge */}
                <div className="w-16 h-16 rounded-full bg-[#f1ebfa] text-[#2e0b51] flex items-center justify-center mb-6 shadow-xs">
                  <Icon className="w-7 h-7 stroke-[2.2] fill-current/10" />
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-extrabold text-[#2e0b51] mb-3 tracking-tight">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed max-w-[260px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
