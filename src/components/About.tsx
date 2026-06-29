import { motion } from 'motion/react';
import { ShieldCheck, Target, Award, ArrowUpRight } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Our Purpose',
      description: 'We turn attention into a measurable asset. We do not chase empty impressions—we curate absolute brand obsession that drives high-ticket revenue.',
    },
    {
      icon: ShieldCheck,
      title: 'Our Standards',
      description: 'Quiet luxury, impeccable visual rhythm, and perfect typographic hygiene. Your digital content will look like a premium editorial catalog, not digital noise.',
    },
    {
      icon: Award,
      title: 'Our Dedication',
      description: 'By strictly capping our partner list to 5 active slots per quarter, we ensure your campaigns receive undivided, elite cognitive attention from our founders.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-bg-luxury relative overflow-hidden border-t border-emerald-deep/5">
      {/* Abstract Design Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-sand-warm/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-emerald-deep/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-deep animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-deep font-semibold">
              Who We Are
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-luxury leading-[1.1]"
          >
            We curate the visual <span className="text-emerald-deep italic">renaissance</span> of digital brands.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-luxury/70 mt-6 text-base sm:text-lg font-light leading-relaxed max-w-2xl"
          >
            Scrollmint is not another cookie-cutter social media agency. We are a private growth guild built for brands that reject the ordinary. We merge elite editorial aesthetics with mathematical precision to capture luxury attention and engineer pure conversion.
          </motion.p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Premium Philosophy Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-emerald-deep p-8 flex flex-col justify-between text-bg-luxury shadow-2xl">
              {/* Radial overlay */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-neutral-950/40 opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-transparent to-transparent opacity-80" />
              
              <div className="relative z-10 flex justify-between items-start">
                <span className="font-mono text-xs tracking-widest uppercase text-gold-soft opacity-90 font-semibold">
                  EST. 2024
                </span>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="relative z-10 mt-auto">
                <p className="font-serif text-3xl font-light italic leading-tight text-bg-luxury/95">
                  "In a world of infinite scrolls, beauty is the only friction that converts a passerby into a life-long advocate."
                </p>
                <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-6">
                  <div>
                    <h4 className="font-serif text-sm font-bold tracking-wide text-bg-luxury">
                      Evelyn Vane
                    </h4>
                    <p className="text-[10px] font-mono tracking-wider text-gold-soft uppercase mt-0.5">
                      Founding Partner & Visual Director
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Values and Metrics */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Core Values */}
            <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
              {values.map((val, index) => {
                const IconComponent = val.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="flex flex-col sm:flex-row gap-5 p-6 rounded-2xl border border-emerald-deep/5 bg-bg-luxury/40 hover:border-emerald-deep/15 transition-all duration-300"
                  >
                    <div className="p-3 rounded-xl bg-emerald-deep/5 text-emerald-deep h-fit w-fit shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-text-luxury">
                        {val.title}
                      </h3>
                      <p className="text-sm font-light text-text-luxury/70 mt-2 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Micro Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 border-t border-emerald-deep/10 pt-10 mt-4"
            >
              <div>
                <span className="block font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-deep tracking-tight">
                  94%
                </span>
                <span className="block text-[10px] sm:text-xs font-mono uppercase tracking-wider text-text-luxury/60 mt-1">
                  Retention Rate
                </span>
              </div>
              <div>
                <span className="block font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-deep tracking-tight">
                  3.8x
                </span>
                <span className="block text-[10px] sm:text-xs font-mono uppercase tracking-wider text-text-luxury/60 mt-1">
                  Average ROI
                </span>
              </div>
              <div>
                <span className="block font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-deep tracking-tight">
                  $14M+
                </span>
                <span className="block text-[10px] sm:text-xs font-mono uppercase tracking-wider text-text-luxury/60 mt-1">
                  Client Revenue
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
