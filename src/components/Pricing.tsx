import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { pricingPlansData } from '../data';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');

  const calculatePrice = (priceStr: string, isPopular: boolean) => {
    if (priceStr.toLowerCase() === 'custom') return 'Custom';
    
    const numericValue = parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
    if (billingCycle === 'monthly') {
      return `$${numericValue.toLocaleString()}`;
    } else {
      // 15% discount for quarterly
      const discountedVal = Math.floor(numericValue * 0.85);
      return `$${discountedVal.toLocaleString()}`;
    }
  };

  return (
    <section id="pricing" className="py-24 bg-[#171717] text-[#FAF7F2] relative overflow-hidden">
      
      {/* Background visual details */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-deep/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gold-soft/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2]/5 border border-[#FAF7F2]/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-soft" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-soft font-semibold">
              The Investments
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#FAF7F2]">
            Transparent Capital <span className="italic font-normal text-gold-soft">Formulas</span>
          </h2>
          <p className="text-[#FAF7F2]/60 mt-4 text-base font-light max-w-xl">
            Choose a level of partnership that matches your target expansion velocity. High-integrity creative, absolute accountability.
          </p>

          {/* Billing Cycle Selector Toggle */}
          <div className="flex items-center gap-3 mt-10 bg-neutral-900 p-1 rounded-full border border-[#FAF7F2]/5 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-emerald-deep text-[#FAF7F2] shadow-md'
                  : 'text-[#FAF7F2]/60 hover:text-[#FAF7F2]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`relative px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2.5 ${
                billingCycle === 'quarterly'
                  ? 'bg-emerald-deep text-[#FAF7F2] shadow-md'
                  : 'text-[#FAF7F2]/60 hover:text-[#FAF7F2]'
              }`}
            >
              Quarterly Billing
              <span className="bg-gold-soft text-text-luxury font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                -15%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch" id="pricing-cards">
          {pricingPlansData.map((plan) => {
            const displayPrice = calculatePrice(plan.price, !!plan.isPopular);

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 border ${
                  plan.isPopular
                    ? 'bg-neutral-900 border-emerald-deep/40 shadow-2xl scale-100 lg:scale-[1.03] relative z-10'
                    : 'bg-neutral-900/50 border-[#FAF7F2]/5 hover:border-[#FAF7F2]/10'
                }`}
              >
                {/* Popular Ribbon/Badge */}
                {plan.isPopular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 bg-gold-soft text-text-luxury px-4 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold shadow-md">
                    Most Popular Engine
                  </div>
                )}

                <div>
                  {/* Plan Meta */}
                  <div className="mb-8">
                    <h3 className="font-serif text-2xl font-bold text-[#FAF7F2]">{plan.name}</h3>
                    <p className="text-[#FAF7F2]/60 text-xs sm:text-sm font-light mt-2 min-h-[48px]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-8 flex items-baseline gap-2">
                    <span className="font-serif text-4xl sm:text-5xl font-extrabold text-[#FAF7F2]">
                      {displayPrice}
                    </span>
                    {plan.price.toLowerCase() !== 'custom' && (
                      <span className="text-xs font-mono text-gold-soft uppercase tracking-wider">
                        / {billingCycle === 'monthly' ? 'month' : 'month (billed quarterly)'}
                      </span>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-4 mb-10 border-t border-[#FAF7F2]/5 pt-8">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#FAF7F2]/40">
                      What is Included:
                    </p>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-deep/10 text-emerald-deep flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-xs sm:text-sm text-[#FAF7F2]/80 leading-relaxed font-light">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing CTA */}
                <button
                  onClick={() => {
                    const contactSec = document.getElementById('contact');
                    contactSec?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-4 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    plan.isPopular
                      ? 'bg-emerald-deep text-[#FAF7F2] hover:bg-emerald-deep/90 shadow-lg shadow-emerald-deep/20 hover:scale-[1.01]'
                      : 'bg-[#FAF7F2]/10 text-[#FAF7F2] hover:bg-[#FAF7F2]/15 hover:text-[#FAF7F2]'
                  }`}
                >
                  Secure Your Mint Slot
                </button>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="mt-16 text-center max-w-md mx-auto">
          <p className="text-xs text-[#FAF7F2]/40 font-light flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4 shrink-0 text-gold-soft" />
            <span>Need a completely custom ad spend blueprint or cross-platform scale? Contact our directors.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
