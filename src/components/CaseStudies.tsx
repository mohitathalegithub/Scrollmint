import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, ChevronRight, TrendingUp, Sparkles } from 'lucide-react';
import { caseStudiesData } from '../data';
import { CaseStudy } from '../types';

interface CounterProps {
  value: string;
}

function AnimatedCounter({ value }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState('');

  useEffect(() => {
    if (!isInView) return;

    // Check if it's a percentage, numeric, or abbreviation
    const match = value.match(/^([+])?([0-9.,]+)([M|K|%|+]+)?$/);
    if (!match) {
      setCount(value);
      return;
    }

    const prefix = match[1] || '';
    const numberStr = match[2].replace(/,/g, '');
    const suffix = match[3] || '';
    
    const isFloat = numberStr.includes('.');
    const finalVal = parseFloat(numberStr);
    
    let start = 0;
    const duration = 1500; // ms
    const stepTime = 30; // ms
    const totalSteps = duration / stepTime;
    const increment = finalVal / totalSteps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= totalSteps) {
        setCount(value);
        clearInterval(timer);
      } else {
        const val = start + increment * currentStep;
        const formattedVal = isFloat 
          ? val.toFixed(1) 
          : Math.floor(val).toLocaleString();
        setCount(`${prefix}${formattedVal}${suffix}`);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span ref={ref} className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-[#FAF7F2]">
      {count || '0'}
    </span>
  );
}

export default function CaseStudies() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy>(caseStudiesData[0]);

  return (
    <section id="case-studies" className="py-24 bg-[#171717] text-[#FAF7F2] relative overflow-hidden">
      
      {/* Visual background details */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute -top-40 left-10 w-[500px] h-[500px] rounded-full bg-emerald-deep/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-gold-soft/10 blur-3xl" />
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,247,242,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,247,242,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2]/5 border border-[#FAF7F2]/10 mb-4">
            <TrendingUp className="w-3.5 h-3.5 text-gold-soft" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-soft font-semibold">
              The Real Metrics
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#FAF7F2]">
            Proof of Attention Formulated as <span className="text-gold-soft italic font-normal">Pure Conversion</span>
          </h2>
          <p className="text-[#FAF7F2]/60 mt-4 text-base font-light max-w-xl">
            We don’t settle for "impressions" that don't pay. Our focus is organic and paid retention that translates straight to your bottom line.
          </p>
        </div>

        {/* Dynamic Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="case-studies-container">
          
          {/* Left Column: List of study controls */}
          <div className="lg:col-span-4 flex flex-col gap-6 justify-center">
            {caseStudiesData.map((study) => {
              const isSelected = selectedStudy.id === study.id;
              return (
                <button
                  key={study.id}
                  onClick={() => setSelectedStudy(study)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-500 cursor-pointer group flex flex-col gap-2 relative ${
                    isSelected
                      ? 'bg-emerald-deep/10 border-emerald-deep/40 shadow-xl'
                      : 'border-[#FAF7F2]/5 hover:bg-[#FAF7F2]/2 hover:border-[#FAF7F2]/10'
                  }`}
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold-soft">
                    {study.client}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#FAF7F2]">
                    {study.category}
                  </h3>
                  <p className="text-xs text-[#FAF7F2]/50 line-clamp-2">
                    {study.title}
                  </p>

                  <div className="flex items-center gap-1 mt-3 text-xs text-emerald-deep font-semibold group-hover:text-gold-soft transition-colors">
                    <span>Explore metrics</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active study dashboard */}
          <div className="lg:col-span-8 flex">
            <div className="w-full rounded-3xl bg-neutral-900 border border-[#FAF7F2]/5 p-8 md:p-12 flex flex-col md:flex-row gap-10 justify-between items-center relative overflow-hidden group">
              
              {/* Soft lighting bloom behind image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-deep/10 blur-3xl pointer-events-none" />

              {/* Textual Stats details */}
              <div className="flex-1 flex flex-col justify-between h-full z-10">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-gold-soft bg-gold-soft/10 px-2.5 py-1 rounded">
                      {selectedStudy.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#FAF7F2] mb-4">
                    "{selectedStudy.title}"
                  </h3>
                  
                  <p className="text-[#FAF7F2]/70 leading-relaxed font-light text-sm sm:text-base mb-8 max-w-md">
                    {selectedStudy.description}
                  </p>
                </div>

                <div>
                  {/* Huge Counter metric */}
                  <div className="flex flex-col mb-6">
                    <AnimatedCounter value={selectedStudy.metricValue} />
                    <span className="text-xs font-mono uppercase tracking-wider text-gold-soft mt-2">
                      {selectedStudy.metricLabel}
                    </span>
                  </div>

                  {/* Tag chips */}
                  <div className="flex flex-wrap gap-2">
                    {selectedStudy.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono text-[#FAF7F2]/60 bg-neutral-800 border border-[#FAF7F2]/5 px-2.5 py-1 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Luxury Image Preview */}
              <div className="w-full md:w-[280px] lg:w-[320px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10 self-center">
                <img
                  src={selectedStudy.image}
                  alt={selectedStudy.client}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gold-soft">{selectedStudy.client}</p>
                  <p className="text-xs font-serif font-semibold mt-0.5">{selectedStudy.category}</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
