/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

declare module 'react';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Chatbot from './components/Chatbot';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import HowWeWork from './components/HowWeWork';
import Testimonials from './components/Testimonials';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ArrowUp, Sparkles, TrendingUp, HelpCircle } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Loading animation simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500); // smooth entry transition
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Back to Top button scroll handler
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* Premium Agency Loading Animation screen */
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
            className="fixed inset-0 z-100 bg-bg-luxury flex flex-col items-center justify-center p-6"
            id="app-loader"
          >
            {/* Visual Abstract Emblem */}
            <div className="relative w-16 h-16 rounded-full bg-emerald-deep flex items-center justify-center mb-8 shadow-lg">
              <span className="font-serif text-3xl font-bold text-[#FAF7F2]">S</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-2 border-dashed border-gold-soft/40 rounded-full"
              />
            </div>

            {/* Typography */}
            <div className="flex flex-col items-center gap-1 mb-10 text-center">
              <h1 className="font-serif text-2xl font-bold tracking-tight text-text-luxury">
                Scrollmint
              </h1>
              <span className="text-[10px] uppercase tracking-[0.3em] text-emerald-deep font-semibold">
                Attention Engineered
              </span>
            </div>

            {/* Premium Loading Status Line */}
            <div className="w-48 h-[1px] bg-emerald-deep/10 rounded-full relative overflow-hidden">
              <motion.div
                className="h-full bg-emerald-deep"
                style={{ width: `${Math.min(loadingProgress, 100)}%` }}
              />
            </div>

            <div className="mt-4 font-mono text-[10px] text-emerald-deep/70 tracking-widest font-semibold">
              MINTING CONTENT... {Math.min(loadingProgress, 100)}%
            </div>
          </motion.div>
        ) : (
          /* Main Premium Interactive Portfolio Layout */
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col min-h-screen relative bg-bg-luxury transition-colors duration-500"
            id="app-landing"
          >
            {/* Floating Top Nav */}
            <Navbar
              onContactClick={() => scrollToSection('contact')}
              onSectionClick={scrollToSection}
              theme={theme}
              onToggleTheme={toggleTheme}
            />

            {/* Interactive Landing Sections */}
            <main className="flex-grow">
              <Hero
                onStartGrowing={() => scrollToSection('contact')}
                onViewWork={() => scrollToSection('case-studies')}
              />
              <About />
              <Services />
              <CaseStudies />
              <HowWeWork />
              <Testimonials />
              <Portfolio />
              <Pricing />
              <FAQ />
              <Contact />
            </main>

            {/* Gorgeous Segmented Agency Footer */}
            <Footer onSectionClick={scrollToSection} />

            {/* Scroll-To-Top Luxury Action */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={scrollToTop}
                  className="fixed bottom-26 right-8 z-40 w-12 h-12 rounded-full bg-emerald-deep text-[#FAF7F2] shadow-xl hover:bg-emerald-deep/90 transition-all duration-300 flex items-center justify-center hover:scale-105 cursor-pointer border border-white/10"
                  aria-label="Scroll back to top"
                  id="scroll-to-top-btn"
                >
                  <ArrowUp className="w-5 h-5" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* AI Assistant Chatbot Widget */}
            <Chatbot />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

