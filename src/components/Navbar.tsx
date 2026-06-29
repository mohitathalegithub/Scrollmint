import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Sparkles, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
  onSectionClick: (sectionId: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({ onContactClick, onSectionClick, theme, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Case Studies', id: 'case-studies' },
    { name: 'How We Work', id: 'how-we-work' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'FAQ', id: 'faq' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onSectionClick(id);
  };

  return (
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-bg-luxury/80 backdrop-blur-md border-b border-emerald-deep/10 shadow-sm'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group cursor-pointer"
            id="nav-logo"
          >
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
              <span className="font-serif text-xl font-bold tracking-tight text-text-luxury group-hover:text-emerald-deep transition-colors">
                Scrollmint
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-emerald-deep/70 mt-0.5">
                Creative Agency
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8" id="nav-desktop-menu">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="relative text-sm font-medium text-text-luxury/80 hover:text-emerald-deep transition-colors cursor-pointer py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-emerald-deep transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Elegant Luxury Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-full border border-emerald-deep/10 bg-bg-luxury/20 hover:bg-emerald-deep/5 text-text-luxury transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden group"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              id="theme-mode-toggle"
            >
              <div className="relative w-4 h-4 flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'light' ? (
                    <motion.div
                      key="sun"
                      initial={{ y: -10, opacity: 0, rotate: -40 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ y: 10, opacity: 0, rotate: 40 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Sun className="w-4 h-4 text-text-luxury shrink-0 fill-current" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ y: -10, opacity: 0, rotate: -40 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ y: 10, opacity: 0, rotate: 40 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Moon className="w-4 h-4 text-gold-soft shrink-0 fill-current" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>

            <button
              onClick={onContactClick}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-deep text-bg-luxury text-sm font-medium hover:bg-emerald-deep/90 transition-all duration-300 hover:scale-[1.02] shadow-sm hover:shadow-md cursor-pointer"
              id="nav-cta-desktop"
            >
              Start Growing
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-emerald-deep/5 text-text-luxury transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              id="nav-mobile-toggle"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[73px] z-45 lg:hidden bg-bg-luxury border-b border-emerald-deep/10 shadow-xl px-6 py-8 flex flex-col gap-6"
            id="nav-mobile-drawer"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left text-lg font-medium text-text-luxury py-2 border-b border-emerald-deep/5 hover:text-emerald-deep transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Mobile Theme Toggle Row */}
            <div className="flex items-center justify-between py-3 border-b border-emerald-deep/5">
              <span className="text-sm font-medium text-text-luxury/80">Theme Mode</span>
              <button
                onClick={onToggleTheme}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-deep/10 bg-[#FAF7F2]/5 text-text-luxury text-xs font-semibold cursor-pointer shadow-sm"
                id="theme-mobile-toggle"
              >
                {theme === 'light' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-text-luxury shrink-0 fill-current" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-gold-soft shrink-0 fill-current" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onContactClick();
              }}
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-emerald-deep text-bg-luxury font-semibold hover:bg-emerald-deep/90 transition-colors"
            >
              Let's Build Together
              <Sparkles className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
