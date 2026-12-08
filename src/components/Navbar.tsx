import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { scrollToSection, useActiveSection } from '../hooks/useActiveSection';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { CompassStarMark } from '../assets/editorialMarks';

const NAV_ITEMS = [
  { id: 'about', label: 'About', shortLabel: 'About', num: '01' },
  { id: 'leadership', label: 'Leadership', shortLabel: 'Leadership', num: '02' },
  { id: 'achievements', label: 'Achievements', shortLabel: 'Honors', num: '03' },
  { id: 'certificates', label: 'Certificate Vault', shortLabel: 'Certificates', num: '04' },
  { id: 'global', label: 'Global Exposure', shortLabel: 'Global', num: '05' },
  { id: 'education', label: 'Education', shortLabel: 'Education', num: '06' },
  { id: 'gallery', label: 'Gallery', shortLabel: 'Gallery', num: '07' },
];

const ALL_SECTIONS = ['hero', ...NAV_ITEMS.map((item) => item.id), 'contact'];

export const Navbar: React.FC = () => {
  const activeSection = useActiveSection(ALL_SECTIONS);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useBodyScrollLock(mobileOpen);
  useModalFocusTrap(mobileOpen, drawerRef);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    window.setTimeout(() => {
      scrollToSection(id);
    }, 10);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 safe-top transition-all duration-300 ${
          isScrolled
            ? 'bg-midnight/90 ios-glass-header border-b border-gold/25 py-2.5 sm:py-3 shadow-editorial'
            : 'bg-midnight/75 ios-glass-header border-b border-ivory/10 py-3 sm:py-4'
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Masthead */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="group flex items-center gap-2.5 sm:gap-3 text-left min-w-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-lg"
          >
            <span className="w-8 h-8 xs:w-9 xs:h-9 rounded-lg shrink-0 border border-gold/40 bg-midnight-deep/90 flex items-center justify-center text-gold transition-all duration-300 group-hover:bg-gold/[0.16] group-hover:border-gold/75">
              <span className="font-serif text-base xs:text-lg font-semibold tracking-wider">
                TA
              </span>
            </span>
            <div className="leading-tight min-w-0">
              <span className="block font-serif text-base xs:text-lg sm:text-xl tracking-wide text-ivory font-semibold whitespace-nowrap">
                TOWFIQUL ALAM
              </span>
              <span className="block font-mono text-[9px] xs:text-[10px] tracking-[0.14em] sm:tracking-editorial uppercase text-gold/85 whitespace-nowrap">
                {PROFILE_DATA.journalTitle}
              </span>
            </div>
          </button>

          {/* Desktop & Laptop Navigation (Visible from 1024px+ so scaled Windows laptops always get full nav) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center lg:gap-4 xl:gap-6 2xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-widest whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:text-gold ${
                    isActive ? 'text-gold font-medium' : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  <span className="hidden 2xl:inline">{item.label}</span>
                  <span className="2xl:hidden">{item.shortLabel}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gold"
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Right Actions (Tablet & Desktop) */}
          <div className="hidden sm:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <a
              href={PROFILE_DATA.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 rounded-lg border border-ivory/20 text-ivory/85 hover:text-gold-light hover:bg-gold/[0.10] hover:border-gold/45 text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-widest transition-all duration-300 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-gold" />
              <span>CV</span>
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-2 rounded-lg bg-gold text-midnight hover:bg-gold-light shadow-[0_6px_18px_-6px_rgba(198,166,107,0.45)] text-[11px] xl:text-xs font-semibold uppercase tracking-wider xl:tracking-widest transition-all duration-300 whitespace-nowrap"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile & Tablet Menu Button (Visible < 1024px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg shrink-0 border border-gold/35 text-ivory hover:bg-gold/[0.12] hover:border-gold/65 hover:text-gold active:scale-95 transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Editorial Mobile / Tablet Drawer (100dvh + Portrait & Short Landscape Safe) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            ref={drawerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 h-[100dvh] z-50 lg:hidden bg-midnight-deep/95 ios-glass-modal safe-top flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="editorial-container py-3.5 border-b border-gold/20 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <CompassStarMark className="w-4 h-4 text-gold shrink-0" />
                <span className="font-mono text-[11px] uppercase tracking-editorial text-gold">
                  {PROFILE_DATA.journalTitle} · INDEX
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-lg border border-gold/35 text-ivory flex items-center justify-center hover:bg-gold/[0.12] hover:text-gold active:scale-95 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chapter List */}
            <nav
              aria-label="Mobile Navigation"
              className="editorial-container py-6 my-auto flex-1 flex flex-col justify-start sm:justify-center"
            >
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 sm:gap-y-3.5">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * index, duration: 0.3 }}
                      className="border-b border-ivory/10 pb-2"
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className="w-full flex items-baseline justify-between text-left group py-1.5"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span className="font-mono text-xs text-gold">{item.num}</span>
                          <span
                            className={`font-serif text-2xl sm:text-3xl transition-colors ${
                              isActive ? 'text-gold italic' : 'text-ivory group-hover:text-gold'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-gold/60 group-hover:text-gold shrink-0" />
                      </button>
                    </motion.li>
                  );
                })}
                <motion.li
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                  className="border-b border-ivory/10 pb-2"
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick('contact')}
                    className="w-full flex items-baseline justify-between text-left group py-1.5"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs text-gold">08</span>
                      <span className="font-serif text-2xl sm:text-3xl text-ivory group-hover:text-gold">
                        Correspondence
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gold shrink-0" />
                  </button>
                </motion.li>
              </ul>
            </nav>

            {/* Drawer Footer */}
            <div className="editorial-container pt-4 safe-bottom border-t border-gold/20 bg-midnight flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-ivory/70">
                  Direct Correspondence
                </p>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="text-xs sm:text-sm text-gold hover:underline break-all"
                >
                  {PROFILE_DATA.email}
                </a>
              </div>
              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-lg bg-gold text-midnight text-xs font-semibold uppercase tracking-widest shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span>View Official CV</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
