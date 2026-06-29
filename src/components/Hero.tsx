import { motion } from 'motion/react';
import { ArrowRight, Sparkles, TrendingUp, Users, Heart, Share2, Play } from 'lucide-react';

interface HeroProps {
  onStartGrowing: () => void;
  onViewWork: () => void;
}

export default function Hero({ onStartGrowing, onViewWork }: HeroProps) {
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const floatingTransition = (delay: number) => ({
    y: {
      duration: 3,
      repeat: Infinity,
      repeatType: 'reverse' as const,
      ease: 'easeInOut' as const,
      delay: delay
    }
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-bg-luxury"
    >
      {/* Background Aesthetic */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-sand-warm/30 blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] rounded-full bg-emerald-deep/5 blur-3xl" />
        {/* Editorial Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,118,110,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,118,110,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Copywriting */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
          id="hero-content"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-sand-warm rounded-full text-xs font-bold text-emerald-deep tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-deep opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-deep"></span>
            </span>
            STRATEGIC ATTENTION
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-serif text-5xl sm:text-6xl lg:text-8xl italic font-normal text-text-luxury leading-[1.0] tracking-tight mb-6"
          >
            We Turn <span className="text-emerald-deep font-sans not-italic font-black tracking-tighter">Attention</span> <br className="hidden sm:inline" />
            Into Growth.
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg md:text-xl text-text-luxury/70 max-w-xl mb-10 leading-relaxed font-light"
          >
            Scrollmint helps brands scale through premium content creation, high-conversion reels, holistic social media strategy, paid campaigns, and performance marketing.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            id="hero-actions"
          >
            <button
              onClick={onStartGrowing}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-deep text-[#FAF7F2] font-semibold hover:bg-emerald-deep/90 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-emerald-deep/10 cursor-pointer group"
            >
              Start Growing
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onViewWork}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-emerald-deep/20 text-text-luxury font-semibold bg-transparent hover:bg-emerald-deep/5 transition-all duration-300 hover:border-emerald-deep/40 cursor-pointer"
            >
              View Our Work
            </button>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-8 mt-12 pt-8 border-t border-emerald-deep/10 w-full"
            id="hero-stats"
          >
            <div>
              <div className="font-serif text-3xl font-bold text-emerald-deep">450M+</div>
              <div className="text-xs text-text-luxury/60 uppercase tracking-widest mt-1">Total Views</div>
            </div>
            <div className="w-px h-8 bg-emerald-deep/10" />
            <div>
              <div className="font-serif text-3xl font-bold text-emerald-deep">3.8x</div>
              <div className="text-xs text-text-luxury/60 uppercase tracking-widest mt-1">Avg ROI</div>
            </div>
            <div className="w-px h-8 bg-emerald-deep/10" />
            <div>
              <div className="font-serif text-3xl font-bold text-emerald-deep">24/7</div>
              <div className="text-xs text-text-luxury/60 uppercase tracking-widest mt-1">Campaign Audits</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Immersive Layered Visual Workspace */}
        <div className="lg:col-span-5 relative h-[450px] sm:h-[550px] lg:h-[600px] flex items-center justify-center" id="hero-interactive-visual">
          
          {/* Main Visual: Styled Video Blueprint Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[280px] sm:w-[320px] aspect-[9/16] rounded-[32px] overflow-hidden bg-emerald-deep p-1.5 shadow-2xl z-20 group"
          >
            {/* Elegant Phone/Device frame */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-4.5 bg-[#171717] rounded-full z-30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-neutral-800" />
            </div>

            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-zinc-950">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
                alt="Scrollmint Video Creation"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-black/20 to-black/40" />

              {/* In-Reel HUD Elements */}
              <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gold-soft flex items-center justify-center text-xs font-bold font-serif text-text-luxury">
                    S
                  </div>
                  <div>
                    <p className="text-xs font-semibold">@scrollmint_brand</p>
                    <p className="text-[10px] text-white/70">Original Audio</p>
                  </div>
                </div>
                <p className="text-xs font-light leading-relaxed">
                  How we turned a minimalist jewelry line into a $2M viral sensation in under 90 days. 💎✨ #growth #luxury
                </p>
              </div>

              {/* Action Buttons on right */}
              <div className="absolute right-4 bottom-24 flex flex-col gap-4 text-white text-xs">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
                    <Heart className="w-5 h-5 text-red-400 fill-red-400" />
                  </div>
                  <span className="text-[10px] font-mono">14.2K</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono">8.4K</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono">+12.4%</span>
                </div>
              </div>

              {/* Floating Play Button */}
              <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#FAF7F2]/20 backdrop-blur-md flex items-center justify-center border border-white/40 cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-white fill-white translate-x-0.5" />
              </div>
            </div>
          </motion.div>

          {/* Floating Widget 1: Live Revenue Sparkline */}
          <motion.div
            animate={{ y: [-10, 10] }}
            transition={floatingTransition(0)}
            className="absolute top-12 -left-4 sm:left-2 z-30 p-5 rounded-2xl glass-panel shadow-xl flex items-start gap-4 max-w-[200px]"
          >
            <div className="p-2.5 rounded-xl bg-emerald-deep/10 text-emerald-deep">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-text-luxury/50 font-mono">Real-time Rev</p>
              <h4 className="font-serif text-lg font-bold text-text-luxury mt-0.5">$184,240</h4>
              <span className="text-[10px] font-semibold text-emerald-deep bg-emerald-deep/10 px-1.5 py-0.5 rounded">
                +42.8% MoM
              </span>
            </div>
          </motion.div>

          {/* Floating Widget 2: Creators Hub Connections */}
          <motion.div
            animate={{ y: [10, -10] }}
            transition={floatingTransition(1.5)}
            className="absolute bottom-20 -right-4 sm:right-0 z-30 p-5 rounded-2xl glass-panel shadow-xl flex flex-col gap-3 min-w-[210px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-text-luxury/60">Campaign Status</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-deep animate-pulse" />
            </div>
            
            {/* Mini Profile Avatars stack */}
            <div className="flex items-center -space-x-2">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" className="w-7 h-7 rounded-full border-2 border-[#FAF7F2]" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" className="w-7 h-7 rounded-full border-2 border-[#FAF7F2]" referrerPolicy="no-referrer" />
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80" className="w-7 h-7 rounded-full border-2 border-[#FAF7F2]" referrerPolicy="no-referrer" />
              <div className="w-7 h-7 rounded-full bg-sand-warm text-text-luxury text-[9px] font-bold border-2 border-[#FAF7F2] flex items-center justify-center">
                +45
              </div>
            </div>
            <p className="text-xs text-text-luxury/80 font-medium">
              48 active creators seeding Reels right now
            </p>
          </motion.div>

          {/* Big Abstract Luxury Blob Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#D4A373]/15 to-[#E8DCCB]/30 blur-2xl -z-10" />
        </div>

      </div>
    </section>
  );
}
