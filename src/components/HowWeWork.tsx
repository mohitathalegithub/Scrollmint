import { motion } from 'motion/react';
import { Eye, Hammer, Rocket, TrendingUp, Sparkles } from 'lucide-react';
import { howWeWorkData } from '../data';

// Map steps to visual helpers/icons
const iconsList = [Eye, Hammer, Rocket, TrendingUp];

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="py-24 bg-bg-luxury relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-35">
        <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-sand-warm/30 blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 rounded-full bg-emerald-deep/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20 text-center mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-soft" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-deep font-semibold">
              The Blueprint
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-text-luxury">
            The Scrollmint Growth <span className="italic font-normal text-emerald-deep">Methodology</span>
          </h2>
          <p className="text-text-luxury/60 mt-4 text-base font-light max-w-xl mx-auto">
            Our step-by-step framework is carefully engineered to eliminate guesswork, turning organic and paid traffic into predictable business scale.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="steps-grid">
          {howWeWorkData.map((step, index) => {
            const Icon = iconsList[index] || Sparkles;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-bg-luxury border border-emerald-deep/10 rounded-3xl p-8 hover:border-emerald-deep/30 transition-all duration-500 shadow-sm hover:shadow-xl group relative overflow-hidden flex flex-col justify-between min-h-[300px]"
              >
                {/* Micro glow behind number */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-deep/[0.01] rounded-full blur-xl pointer-events-none group-hover:bg-emerald-deep/[0.03] transition-colors" />

                <div>
                  {/* Number HUD & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-serif text-3xl font-extrabold text-gold-soft/40 group-hover:text-gold-soft transition-colors duration-500">
                      {step.number}
                    </span>
                    <div className="p-3 rounded-2xl bg-emerald-deep/5 text-emerald-deep group-hover:bg-emerald-deep group-hover:text-bg-luxury transition-all duration-500">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-text-luxury mb-4 group-hover:text-emerald-deep transition-colors">
                    {step.title}
                  </h3>
                </div>

                <p className="text-text-luxury/70 text-sm leading-relaxed font-light">
                  {step.description}
                </p>

                {/* Styled timeline connector dots (hidden on mobile, visible on desktop) */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 w-4 h-[1px] bg-emerald-deep/15 z-20 group-hover:bg-emerald-deep/40 transition-colors" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic CTA Anchor */}
        <div className="mt-16 text-center">
          <p className="text-sm text-text-luxury/50 font-mono">
            Every step is fully transparent with live client dashboard updates.
          </p>
        </div>

      </div>
    </section>
  );
}
