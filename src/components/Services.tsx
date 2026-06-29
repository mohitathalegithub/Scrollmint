import { useState, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Play, TrendingUp, Paintbrush, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data';
import { Service } from '../types';

// Map icon names to Lucide icon components
const iconMap: Record<string, ComponentType<any>> = {
  Sparkles,
  Play,
  TrendingUp,
  Paintbrush,
  Compass,
};

const getColorTheme = (id: string) => {
  switch (id) {
    case 'smm':
      return {
        text: 'text-emerald-deep',
        border: 'border-emerald-deep/20',
        hoverBorder: 'hover:border-emerald-deep/40',
        activeBorder: 'border-emerald-deep/50',
        bgLight: 'bg-emerald-deep/5',
        bgLightHover: 'hover:bg-emerald-deep/10',
        bgSolid: 'bg-emerald-deep',
        glow: 'emerald-glow',
        arrowBg: 'bg-emerald-deep/5 text-emerald-deep hover:bg-emerald-deep hover:text-[#FAF7F2]',
        arrowActive: 'bg-emerald-deep text-[#FAF7F2]',
        panelBg: 'bg-[#0F766E]', // Emerald deep
        accentBadge: 'bg-[#FAF7F2] text-[#0F766E]',
        accentText: 'text-[#FAF7F2]',
        dotColor: 'bg-[#FAF7F2]',
        buttonStyle: 'text-emerald-deep bg-sand-warm hover:bg-[#FAF7F2] hover:text-text-luxury',
      };
    case 'reels':
      return {
        text: 'text-[#D4A373]', // gold-soft
        border: 'border-[#D4A373]/20',
        hoverBorder: 'hover:border-[#D4A373]/40',
        activeBorder: 'border-[#D4A373]/60',
        bgLight: 'bg-[#D4A373]/5',
        bgLightHover: 'hover:bg-[#D4A373]/10',
        bgSolid: 'bg-[#D4A373]',
        glow: 'gold-glow',
        arrowBg: 'bg-[#D4A373]/5 text-[#D4A373] hover:bg-[#D4A373] hover:text-[#FAF7F2]',
        arrowActive: 'bg-[#D4A373] text-[#FAF7F2]',
        panelBg: 'bg-[#8C6239]', // Bronze/gold panel
        accentBadge: 'bg-sand-warm text-[#8C6239]',
        accentText: 'text-white',
        dotColor: 'bg-gold-soft',
        buttonStyle: 'text-[#8C6239] bg-sand-warm hover:bg-gold-soft hover:text-white',
      };
    case 'performance':
      return {
        text: 'text-[#065F46]', // Teal Focus
        border: 'border-[#065F46]/20',
        hoverBorder: 'hover:border-[#065F46]/40',
        activeBorder: 'border-[#065F46]/50',
        bgLight: 'bg-[#065F46]/5',
        bgLightHover: 'hover:bg-[#065F46]/10',
        bgSolid: 'bg-[#065F46]',
        glow: 'emerald-glow',
        arrowBg: 'bg-[#065F46]/5 text-[#065F46] hover:bg-[#065F46] hover:text-[#FAF7F2]',
        arrowActive: 'bg-[#065F46] text-[#FAF7F2]',
        panelBg: 'bg-[#065F46]', // Deep teal-emerald
        accentBadge: 'bg-[#FAF7F2] text-[#065F46]',
        accentText: 'text-[#FAF7F2]',
        dotColor: 'bg-white',
        buttonStyle: 'text-[#065F46] bg-sand-warm hover:bg-white hover:text-[#065F46]',
      };
    case 'branding':
      return {
        text: 'text-[#B45309]', // Amber
        border: 'border-[#B45309]/20',
        hoverBorder: 'hover:border-[#B45309]/40',
        activeBorder: 'border-[#B45309]/50',
        bgLight: 'bg-[#B45309]/5',
        bgLightHover: 'hover:bg-[#B45309]/10',
        bgSolid: 'bg-[#B45309]',
        glow: 'gold-glow',
        arrowBg: 'bg-[#B45309]/5 text-[#B45309] hover:bg-[#B45309] hover:text-[#FAF7F2]',
        arrowActive: 'bg-[#B45309] text-[#FAF7F2]',
        panelBg: 'bg-[#9A3412]', // Terracotta red-amber
        accentBadge: 'bg-sand-warm text-[#9A3412]',
        accentText: 'text-white',
        dotColor: 'bg-white',
        buttonStyle: 'text-[#9A3412] bg-sand-warm hover:bg-white hover:text-[#9A3412]',
      };
    case 'strategy':
    default:
      return {
        text: 'text-[#1E293B]', // Slate
        border: 'border-[#1E293B]/20',
        hoverBorder: 'hover:border-[#1E293B]/40',
        activeBorder: 'border-[#1E293B]/50',
        bgLight: 'bg-[#1E293B]/5',
        bgLightHover: 'hover:bg-[#1E293B]/10',
        bgSolid: 'bg-[#1E293B]',
        glow: 'emerald-glow',
        arrowBg: 'bg-[#1E293B]/5 text-[#1E293B] hover:bg-[#1E293B] hover:text-[#FAF7F2]',
        arrowActive: 'bg-[#1E293B] text-[#FAF7F2]',
        panelBg: 'bg-[#1E293B]', // Slate
        accentBadge: 'bg-sand-warm text-[#1E293B]',
        accentText: 'text-white',
        dotColor: 'bg-white',
        buttonStyle: 'text-[#1E293B] bg-sand-warm hover:bg-white hover:text-text-luxury',
      };
  }
};

export default function Services() {
  const [activeService, setActiveService] = useState<Service | null>(servicesData[0]);

  return (
    <section id="services" className="py-24 bg-bg-luxury border-t border-emerald-deep/5 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-sand-warm/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-deep font-semibold">
                What We Dominate
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-text-luxury tracking-tight leading-tight">
              Bespoke Services Engineered for <span className="italic font-normal text-emerald-deep">Attention & Capital</span>
            </h2>
          </div>
          <p className="text-text-luxury/60 text-sm sm:text-base max-w-sm font-light leading-relaxed">
            We don't do fluff or generic posts. Every service we offer is customized to capture attention and guide audiences straight into your sales funnels.
          </p>
        </div>

        {/* Dynamic Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="services-grid-container">
          
          {/* Left Column: Interactive List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {servicesData.map((service) => {
              const IconComponent = iconMap[service.iconName] || Sparkles;
              const isSelected = activeService?.id === service.id;
              const theme = getColorTheme(service.id);

              return (
                <div
                  key={service.id}
                  onClick={() => setActiveService(service)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-500 flex flex-col gap-3 relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? `bg-bg-luxury ${theme.activeBorder} shadow-lg ${theme.glow}`
                      : `bg-bg-luxury/40 border-emerald-deep/10`
                  }`}
                >
                  {/* Subtle active background glow */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-service-bg"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-deep/[0.03] to-transparent -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  <div className="flex items-start gap-4 w-full">
                    <div
                      className={`p-3 rounded-xl transition-all duration-300 ${
                        isSelected 
                          ? `${theme.bgSolid} text-bg-luxury` 
                          : `${theme.bgLight} ${theme.text}`
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="flex-1">
                      <h3 className={`font-serif text-lg font-bold text-text-luxury transition-colors`}>
                        {service.title}
                      </h3>
                      <p className="text-xs text-text-luxury/60 mt-1">
                        {service.description}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveService(isSelected ? null : service);
                      }}
                      className={`self-center p-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isSelected 
                          ? `${theme.arrowActive} rotate-90 scale-110 shadow-md` 
                          : `${theme.arrowBg}`
                      }`}
                      aria-label={`Toggle ${service.title} details`}
                    >
                      <ArrowRight className="w-4 h-4 transition-transform duration-300" />
                    </button>
                  </div>

                  {/* Inline Collapsible content for enhanced feedback & mobile view */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden border-t border-emerald-deep/5 pt-4 w-full"
                      >
                        <p className={`text-[10px] font-mono uppercase tracking-widest ${theme.text} font-bold mb-3`}>
                          Core Focus Areas:
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {service.details.map((detail, index) => (
                            <div key={index} className="flex items-center gap-2.5">
                              <CheckCircle2 className={`w-4 h-4 ${theme.text} shrink-0`} />
                              <span className="text-xs text-text-luxury/80 leading-relaxed">
                                {detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Premium Feature Detail Panel */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              {activeService ? (
                (() => {
                  const theme = getColorTheme(activeService.id);
                  return (
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full rounded-3xl ${theme.panelBg} text-[#FAF7F2] p-8 md:p-12 shadow-2xl flex flex-col justify-between relative overflow-hidden group`}
                    >
                      {/* Abstract background graphics */}
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-colors duration-1000" />
                      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-black/10 rounded-full blur-2xl pointer-events-none" />

                      <div>
                        {/* Tiny Indicator badge */}
                        <span className={`font-mono text-[10px] uppercase tracking-widest font-semibold block mb-4 ${theme.accentText}`}>
                          Scrollmint Core Mastery
                        </span>

                        <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-[#FAF7F2]">
                          {activeService.title}
                        </h3>

                        <p className="text-[#FAF7F2]/80 leading-relaxed font-light text-base md:text-lg mb-10 max-w-xl">
                          {activeService.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {activeService.details.map((detail, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-sand-warm shrink-0 mt-0.5" />
                              <span className="text-sm text-[#FAF7F2]/90 leading-relaxed">
                                {detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-2.5 h-2.5 rounded-full ${theme.dotColor} animate-ping`} />
                          <span className="text-xs font-mono uppercase tracking-widest text-white/85 font-semibold">
                            Ready for deployment
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            const contactSec = document.getElementById('contact');
                            contactSec?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-[1.02] cursor-pointer ${theme.buttonStyle}`}
                        >
                          Inquire About This Service
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })()
              ) : (
                <motion.div
                  key="default-service-panel"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="w-full rounded-3xl bg-emerald-deep text-[#FAF7F2] p-8 md:p-12 shadow-2xl flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold-soft/10 rounded-full blur-3xl pointer-events-none" />
                  <div>
                    <span className="font-mono text-[10px] text-gold-soft uppercase tracking-widest font-semibold block mb-4">
                      Scrollmint Ecosystem
                    </span>
                    <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-[#FAF7F2]">
                      Integrated Growth Engine
                    </h3>
                    <p className="text-[#FAF7F2]/80 leading-relaxed font-light text-base md:text-lg mb-8 max-w-xl">
                      Select any of our service disciplines on the left to explore our tactical execution frameworks, or click the expansion arrow for direct details.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border border-white/10 rounded-xl p-4 bg-white/[0.02]">
                        <span className="text-gold-soft text-lg font-bold block mb-1">10x</span>
                        <span className="text-xs text-[#FAF7F2]/70">Average Organic Velocity</span>
                      </div>
                      <div className="border border-white/10 rounded-xl p-4 bg-white/[0.02]">
                        <span className="text-gold-soft text-lg font-bold block mb-1">100M+</span>
                        <span className="text-xs text-[#FAF7F2]/70">Views Generated</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-gold-soft font-semibold">
                      Select a service to begin
                    </span>
                    <button
                      onClick={() => {
                        const contactSec = document.getElementById('contact');
                        contactSec?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep bg-sand-warm px-6 py-3 rounded-full hover:bg-gold-soft hover:text-text-luxury transition-all duration-300 cursor-pointer"
                    >
                      Book Free Scaling Audit
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
