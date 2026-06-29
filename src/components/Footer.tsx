import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Mail, ShieldAlert, FileSignature, Instagram, Youtube, Linkedin, Twitter, Check } from 'lucide-react';

interface FooterProps {
  onSectionClick: (id: string) => void;
}

export default function Footer({ onSectionClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [clickedPlatform, setClickedPlatform] = useState<string | null>(null);

  const socialPlatforms = [
    {
      name: 'Instagram',
      handle: '@scrollmint',
      icon: Instagram,
      color: 'hover:text-[#E1306C] hover:bg-[#E1306C]/10',
      activeColor: 'text-[#E1306C]',
      glowColor: 'shadow-[0_0_15px_rgba(225,48,108,0.35)] border-[#E1306C]/30',
      followers: '142K followers'
    },
    {
      name: 'YouTube',
      handle: '@scrollmint',
      icon: Youtube,
      color: 'hover:text-[#FF0000] hover:bg-[#FF0000]/10',
      activeColor: 'text-[#FF0000]',
      glowColor: 'shadow-[0_0_15px_rgba(255,0,0,0.35)] border-[#FF0000]/30',
      followers: '89K subscribers'
    },
    {
      name: 'LinkedIn',
      handle: 'Scrollmint Agency',
      icon: Linkedin,
      color: 'hover:text-[#0077B5] hover:bg-[#0077B5]/10',
      activeColor: 'text-[#0077B5]',
      glowColor: 'shadow-[0_0_15px_rgba(0,119,181,0.35)] border-[#0077B5]/30',
      followers: '12K members'
    },
    {
      name: 'Twitter',
      handle: '@scrollmint_hq',
      icon: Twitter,
      color: 'hover:text-[#D4A373] hover:bg-[#D4A373]/10',
      activeColor: 'text-[#D4A373]',
      glowColor: 'shadow-[0_0_15px_rgba(212,163,115,0.35)] border-[#D4A373]/30',
      followers: '31K followers'
    }
  ];

  const handleSocialClick = (name: string) => {
    setClickedPlatform(name);
    setTimeout(() => {
      setClickedPlatform(null);
    }, 3000);
  };

  return (
    <footer className="bg-[#171717] text-[#FAF7F2] pt-20 pb-10 border-t border-[#FAF7F2]/5 relative overflow-hidden">
      
      {/* Background graphics */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-emerald-deep/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAF7F2]/5" id="footer-top">
          
          {/* Logo & Slogan */}
          <div className="lg:col-span-4 flex flex-col items-start gap-5">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="relative w-11 h-11 rounded-full bg-[#053329] flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 shadow-md border border-gold-soft/20">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-[#FAF7F2] relative z-10"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Modern minimalist leaf outline */}
                  <path
                    d="M12 2.5C12 2.5 17 6.5 17 11.5C17 16.5 12 21.5 12 21.5C12 21.5 7 16.5 7 11.5C7 6.5 12 2.5 12 2.5Z"
                    className="stroke-gold-soft"
                    strokeWidth="1.5"
                  />
                  {/* Elegant, clean S-curve flowing down the center of the leaf */}
                  <path
                    d="M12 6C12 6 14.5 8 14.5 10.5C14.5 13 9.5 13 9.5 15.5C9.5 18 12 20 12 20"
                    className="stroke-[#FAF7F2]"
                    strokeWidth="2.2"
                  />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-soft/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-serif text-xl font-bold tracking-tight text-[#FAF7F2]">
                  Scrollmint
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-emerald-deep/70 mt-0.5">
                  Creative Agency
                </span>
              </div>
            </div>

            <p className="text-sm font-light text-[#FAF7F2]/60 leading-relaxed max-w-sm">
              Scrollmint is a luxury creative social media growth agency. We bridge pristine editorial aesthetics with analytical conversion funnels to scale modern lifestyle brands.
            </p>

            {/* Follow Us On Widget */}
            <div className="w-full mt-2">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-soft mb-3.5">
                FOLLOW US ON
              </h4>
              <div className="grid grid-cols-1 gap-2.5 max-w-xs">
                {socialPlatforms.map((platform) => {
                  const PlatformIcon = platform.icon;
                  const isExpanded = clickedPlatform === platform.name;

                  return (
                    <div
                      key={platform.name}
                      onClick={() => setClickedPlatform(isExpanded ? null : platform.name)}
                      className={`group/social flex flex-col p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                        isExpanded
                          ? `bg-[#FAF7F2]/5 ${platform.glowColor}`
                          : 'bg-neutral-950/40 border-[#FAF7F2]/5 hover:border-[#FAF7F2]/10'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-[#FAF7F2]/5 transition-all duration-300 ${
                            isExpanded ? `${platform.activeColor} bg-[#FAF7F2]/10 scale-105` : `group-hover/social:bg-[#FAF7F2]/10 ${platform.color}`
                          }`}>
                            <PlatformIcon className="w-4 h-4 transition-transform duration-300 group-hover/social:scale-110" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs font-semibold text-[#FAF7F2]">
                              {platform.name}
                            </span>
                            <span className="text-[10px] text-[#FAF7F2]/50 font-mono mt-0.5">
                              {platform.handle}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Click Indicator Arrow */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setClickedPlatform(isExpanded ? null : platform.name);
                          }}
                          className={`p-1 rounded-full transition-all duration-300 ${
                            isExpanded
                              ? `${platform.activeColor} bg-[#FAF7F2]/10 rotate-90 scale-110`
                              : 'text-[#FAF7F2]/30 group-hover/social:text-[#FAF7F2]/80 group-hover/social:translate-x-0.5'
                          }`}
                          aria-label={`Toggle ${platform.name} details`}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                        </button>
                      </div>

                      {/* Expanded Section */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: 'auto', opacity: 1, marginTop: 10 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden border-t border-[#FAF7F2]/5 pt-2.5 flex items-center justify-between"
                          >
                            <span className="text-[10px] text-emerald-deep bg-emerald-deep/10 px-2 py-0.5 rounded-full font-semibold">
                              {platform.followers}
                            </span>
                            <span className="text-[9px] font-mono tracking-widest text-[#FAF7F2]/40 uppercase flex items-center gap-1">
                              <Check className="w-3 h-3 text-[#FAF7F2]/40" /> Verified
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-soft mb-6">
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { name: 'Services & Mastery', id: 'services' },
                { name: 'Case Growth Metrics', id: 'case-studies' },
                { name: 'Scrollmint Blueprint', id: 'how-we-work' },
                { name: 'Visual Portfolio', id: 'portfolio' },
                { name: 'Partnership Pricing', id: 'pricing' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onSectionClick(link.id)}
                  className="text-left text-sm text-[#FAF7F2]/70 hover:text-gold-soft hover:translate-x-1 transition-all cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Legal / Authority details */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-soft mb-6">
              Integrity
            </h4>
            <div className="flex flex-col gap-3">
              <span className="text-xs text-[#FAF7F2]/60 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-emerald-deep" /> NDA Secured Data
              </span>
              <span className="text-xs text-[#FAF7F2]/60 flex items-center gap-2">
                <FileSignature className="w-4 h-4 text-emerald-deep" /> No Junk Accounts
              </span>
              <span className="text-xs text-[#FAF7F2]/60 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-deep" /> Bespoke Scriptwriting
              </span>
            </div>
          </div>

          {/* Newsletter / Hook */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-soft mb-6">
              Weekly Growth Feed
            </h4>
            <p className="text-xs text-[#FAF7F2]/60 font-light leading-relaxed mb-4">
              Get 3 high-conversion hooks and reels strategy blueprints delivered to your corporate inbox.
            </p>
            
            <div className="flex items-center gap-2 w-full">
              <input
                type="email"
                placeholder="director@yourbrand.com"
                className="bg-neutral-900 border border-[#FAF7F2]/5 px-4 py-3 rounded-xl text-xs text-[#FAF7F2] focus:outline-none focus:border-emerald-deep flex-1"
              />
              <button
                onClick={() => alert('Welcome to Scrollmint Insights! Premium hook blueprints are on the way.')}
                className="px-4 py-3 bg-emerald-deep hover:bg-emerald-deep/90 text-[#FAF7F2] rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0"
              >
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright Segment */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-10 text-xs text-[#FAF7F2]/40 border-t border-[#FAF7F2]/5" id="footer-bottom">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <span>&copy; {currentYear} Scrollmint Inc. All rights reserved.</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#FAF7F2]/10" />
            <span>Turn Scrolls Into Revenue</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-gold-soft cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-gold-soft cursor-pointer transition-colors">Terms of Engagement</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
