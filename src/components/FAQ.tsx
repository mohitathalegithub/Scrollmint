import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles, HelpCircle } from 'lucide-react';
import { faqData } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-bg-luxury relative overflow-hidden border-t border-emerald-deep/5">
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-sand-warm/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-deep" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-deep font-semibold">
              FAQ
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-text-luxury">
            Common Inquiries & <span className="italic font-normal text-emerald-deep">Insights</span>
          </h2>
        </div>

        {/* Accordions List */}
        <div className="space-y-4" id="faq-accordions">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="rounded-2xl border border-emerald-deep/10 bg-bg-luxury overflow-hidden shadow-sm hover:border-emerald-deep/20 transition-all duration-300"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <h3 className="font-serif text-lg font-bold text-text-luxury group-hover:text-emerald-deep transition-colors">
                    {item.question}
                  </h3>
                  <div
                    className={`w-8 h-8 rounded-full bg-emerald-deep/5 flex items-center justify-center text-emerald-deep shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-emerald-deep text-bg-luxury' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Sliding Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-text-luxury/70 font-light text-sm sm:text-base leading-relaxed border-t border-emerald-deep/5 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
