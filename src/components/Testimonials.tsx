import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { testimonialsData } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const activeTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#171717] text-[#FAF7F2] relative overflow-hidden">
      
      {/* Visual background details */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-deep/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-gold-soft/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2]/5 border border-[#FAF7F2]/10 mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-soft font-semibold">
              Client Feedback
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#FAF7F2]">
            What Founders Say About <span className="italic font-normal text-gold-soft">Scrollmint</span>
          </h2>
        </div>

        {/* Testimonials interactive block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="testimonials-main">
          
          {/* Left Column: Big active quote */}
          <div className="lg:col-span-8">
            <div className="relative p-8 sm:p-12 md:p-16 rounded-[32px] bg-neutral-900 border border-[#FAF7F2]/5 shadow-2xl overflow-hidden min-h-[380px] flex flex-col justify-between">
              
              {/* Huge watermarked quote icon */}
              <Quote className="absolute top-8 right-8 w-24 h-24 text-emerald-deep/10 pointer-events-none" />

              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1.5 mb-8">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-soft fill-gold-soft" />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="font-serif text-xl sm:text-2xl md:text-3xl font-light leading-relaxed text-[#FAF7F2]/90"
                  >
                    "{activeTestimonial.quote}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Author HUD details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-12 pt-8 border-t border-[#FAF7F2]/5">
                <div className="flex items-center gap-4">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    className="w-14 h-14 rounded-full object-cover border border-[#FAF7F2]/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#FAF7F2]">
                      {activeTestimonial.name}
                    </h4>
                    <p className="text-xs text-gold-soft/80 font-mono">
                      {activeTestimonial.role}, {activeTestimonial.company}
                    </p>
                  </div>
                </div>

                {/* Arrow Controllers */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full border border-[#FAF7F2]/10 hover:border-gold-soft text-[#FAF7F2] hover:text-gold-soft transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full border border-[#FAF7F2]/10 hover:border-gold-soft text-[#FAF7F2] hover:text-gold-soft transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Status metrics & Verified Badges */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="p-8 rounded-3xl bg-emerald-deep/10 border border-emerald-deep/20 flex flex-col justify-between min-h-[170px]">
              <div>
                <div className="flex items-center gap-2 text-emerald-deep mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-widest font-semibold">100% Retained Clients</span>
                </div>
                <h4 className="font-serif text-2xl font-bold mt-1">Our Partner Promise</h4>
              </div>
              <p className="text-[#FAF7F2]/70 text-xs sm:text-sm font-light mt-4">
                We act as your dedicated internal growth team. No junior accounts, no outsourced calls, absolute commitment.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-900 border border-[#FAF7F2]/5 flex flex-col justify-between min-h-[170px]">
              <div>
                <span className="text-3xl sm:text-4xl font-serif font-bold text-gold-soft">94%</span>
                <h4 className="font-serif text-lg font-bold text-[#FAF7F2] mt-2">Scale Accelerator</h4>
              </div>
              <p className="text-[#FAF7F2]/60 text-xs sm:text-sm font-light mt-2">
                Of partner campaigns achieve profitable ad scale in the first quarter of deployment.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
