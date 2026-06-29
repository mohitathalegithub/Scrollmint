import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Sparkles, Filter, ExternalLink } from 'lucide-react';
import { portfolioItemsData } from '../data';

export default function Portfolio() {
  const [filter, setFilter] = useState<'all' | 'reels' | 'creative' | 'brands'>('all');

  const categories = [
    { name: 'All Work', value: 'all' },
    { name: 'Cinematic Reels', value: 'reels' },
    { name: 'Creative Studio', value: 'creative' },
    { name: 'Brand Identities', value: 'brands' },
  ];

  const filteredItems = portfolioItemsData.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'reels') return item.category.toLowerCase().includes('reel') || item.category.toLowerCase().includes('film');
    if (filter === 'creative') return item.category.toLowerCase().includes('render') || item.category.toLowerCase().includes('story');
    if (filter === 'brands') return item.category.toLowerCase().includes('grid') || item.category.toLowerCase().includes('identity');
    return true;
  });

  return (
    <section id="portfolio" className="py-24 bg-bg-luxury relative overflow-hidden border-t border-emerald-deep/5">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-sand-warm/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-gold-soft" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-deep font-semibold">
                Visual Archive
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-text-luxury">
              Crafted Aesthetics that <span className="italic font-normal text-emerald-deep">Capture Scrolls</span>
            </h2>
          </div>

          {/* Premium Filter Controls */}
          <div className="flex flex-wrap gap-2 bg-bg-luxury p-1.5 rounded-full border border-emerald-deep/10" id="portfolio-filters">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value as any)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  filter === cat.value
                    ? 'bg-emerald-deep text-bg-luxury shadow-md'
                    : 'text-text-luxury/60 hover:text-text-luxury hover:bg-emerald-deep/5'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          id="portfolio-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const isPortrait = item.aspectRatio === 'portrait';
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  key={item.id}
                  className={`group relative rounded-3xl overflow-hidden bg-neutral-900 shadow-lg cursor-pointer ${
                    isPortrait ? 'lg:col-span-1 aspect-[3/4]' : 'lg:col-span-2 aspect-[4/3] sm:aspect-[16/10]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Luxury soft overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Absolute details HUD */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-mono text-gold-soft uppercase tracking-widest bg-[#171717]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/5">
                        {item.category}
                      </span>
                      {item.category.includes('Reel') || item.category.includes('Film') ? (
                        <div className="w-8 h-8 rounded-full bg-gold-soft/20 backdrop-blur-sm flex items-center justify-center border border-gold-soft/30">
                          <Play className="w-4 h-4 text-gold-soft fill-gold-soft translate-x-0.5" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#FAF7F2]/10 backdrop-blur-sm flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink className="w-3.5 h-3.5 text-[#FAF7F2]" />
                        </div>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#FAF7F2]/50">
                        {item.client}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FAF7F2] mt-1 group-hover:text-gold-soft transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA block */}
        <div className="mt-16 text-center">
          <p className="text-sm text-text-luxury/60 max-w-md mx-auto leading-relaxed">
            Want to see how we’d capture your custom aesthetic? Let’s map out a complimentary 15-minute wireframe for your channels.
          </p>
          <button
            onClick={() => {
              const contactSec = document.getElementById('contact');
              contactSec?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-bg-luxury bg-emerald-deep px-8 py-3.5 rounded-full hover:bg-emerald-deep/90 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            Request Custom Wireframe
          </button>
        </div>

      </div>
    </section>
  );
}
