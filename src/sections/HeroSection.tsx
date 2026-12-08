import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Award, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useActiveSection';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { CompassStarMark, CornerTicks } from '../assets/editorialMarks';
import { AnimatedCounter } from '../components/AnimatedCounter';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isTouchDevice = useIsTouchDevice();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const disableParallax = Boolean(prefersReducedMotion || isTouchDevice);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : 38]);
  const candidY = useTransform(scrollYProgress, [0, 1], [0, disableParallax ? 0 : -24]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-midnight text-ivory pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 overflow-hidden editorial-grid-dark editorial-grain flex flex-col justify-between"
    >
      {/* Subtle GPU-friendly atmospheric theme echo from the main portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-3/5 opacity-[0.11] overflow-hidden gpu-smooth"
      >
        <img
          src={PROFILE_DATA.heroPortrait}
          alt=""
          decoding="async"
          className="w-full h-full object-cover object-center scale-110 blur-xl grayscale gpu-smooth"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/80" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[38rem] h-[38rem] rounded-full opacity-[0.08]"
        style={{
          background: 'radial-gradient(circle, #C6A66B 0%, rgba(16, 28, 44, 0) 70%)',
        }}
      />

      <div className="editorial-container relative z-10">
        {/* Editorial Journal Issue Dateline Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-2.5 py-2.5 sm:py-3 mb-7 sm:mb-10 lg:mb-12 border-y border-gold/25 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] sm:tracking-editorial text-ivory/70"
        >
          <div className="flex items-center gap-2 sm:gap-2.5">
            <CompassStarMark className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="text-gold font-medium">{PROFILE_DATA.journalTitle}</span>
            <span className="hidden md:inline text-ivory/35">|</span>
            <span className="hidden md:inline">{PROFILE_DATA.editionLabel}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 text-ivory/65">
            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Daffodil Smart City, Dhaka</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 xl:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 rounded-lg border border-gold/30 bg-gold/[0.08] max-w-full"
            >
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse motion-reduce:animate-none shrink-0" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest text-gold-light leading-snug">
                BA in English · Volunteer Leader · Global Presenter
              </span>
            </motion.div>

            {/* Large Fluid Editorial Display Name */}
            <div className="space-y-1">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-[clamp(2.55rem,7.2vw,5.5rem)] font-semibold leading-[0.96] tracking-tight text-ivory"
                >
                  TOWFIQUL <span className="text-gold">ALAM</span>
                </motion.h1>
              </div>
            </div>

            {/* Fluid Editorial Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pl-3.5 sm:pl-5 border-l-2 border-gold"
            >
              <p className="font-serif italic text-[clamp(1.35rem,2.65vw,2.15rem)] leading-[1.24] text-ivory/95">
                “{PROFILE_DATA.headline}”
              </p>
            </motion.div>

            {/* Lead Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-[0.95rem] sm:text-base xl:text-lg leading-relaxed text-ivory/75 font-light"
            >
              {PROFILE_DATA.heroDescription}
            </motion.p>

            {/* Primary & Secondary Editorial CTAs (Smooth rounded-xl edges + soft translucent hover) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gold text-midnight font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_12px_30px_-10px_rgba(198,166,107,0.42)] hover:bg-gold-light hover:-translate-y-0.5 active:scale-[0.985] hover:shadow-[0_18px_38px_-10px_rgba(198,166,107,0.5)]"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('achievements')}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-gold/35 bg-gold/[0.06] text-ivory font-medium text-xs sm:text-sm uppercase tracking-widest hover:bg-gold/[0.14] hover:border-gold/60 hover:-translate-y-0.5 active:scale-[0.985] transition-all duration-300"
              >
                <Award className="w-4 h-4 text-gold transition-transform duration-300 group-hover:scale-105" />
                <span className="group-hover:text-gold-light transition-colors">
                  View Achievements
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Layered Portrait Composition */}
          <div className="lg:col-span-5 relative sm:pb-8 lg:pb-4">
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none lg:ml-4 xl:ml-6"
            >
              {/* Decorative architectural offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -right-3 w-full h-full rounded-2xl border border-gold/25 pointer-events-none transition-transform duration-500"
              />

              {/* Warm Ivory Passe-Partout Archival Portrait Plate */}
              <div className="group relative rounded-2xl bg-ivory-paper p-2.5 xs:p-3 sm:p-4 shadow-editorial border border-gold/40 hover:border-gold/75 transition-all duration-500">
                <CornerTicks tone="navy" />
                <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden border border-midnight/10 bg-midnight-deep">
                  <img
                    src={PROFILE_DATA.heroPortrait}
                    alt="Towfiqul Alam — Main Campus Portrait"
                    width={1024}
                    height={1024}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-[center_28%] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
                <div className="pt-2.5 sm:pt-3 pb-1 px-1 flex items-center justify-between gap-2 text-midnight">
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-editorial text-gold-dark font-semibold truncate">
                      COVER PLATE · SIGNATURE PORTRAIT
                    </span>
                    <span className="font-serif text-base sm:text-lg font-semibold tracking-wide group-hover:text-gold-dark transition-colors">
                      Towfiqul Alam
                    </span>
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-charcoal/65 text-right shrink-0">
                    DIU · Dept. of English
                    <br />
                    Dhaka, BD
                  </span>
                </div>
              </div>

              {/* Overlapping Live Action Conference & Public Speaking Inset */}
              <motion.button
                type="button"
                style={{ y: candidY }}
                initial={{ opacity: 0, x: -24, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => scrollToSection('leadership')}
                className="group text-left w-full cursor-pointer mt-3.5 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 lg:-left-6 xl:-left-10 sm:w-52 xl:w-56 bg-midnight-deep/95 border border-gold/40 p-2.5 shadow-editorial feature-surface-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="relative z-10 flex sm:block items-center gap-3">
                  <div className="w-20 h-20 sm:w-full sm:h-32 xl:h-36 rounded-lg overflow-hidden shrink-0 border border-gold/20">
                    <img
                      src={PROFILE_DATA.heroCandid}
                      alt="Towfiqul Alam speaking at the International Conference on Beyond Nature and Culture (BNC 2026) dais at DIU"
                      width={1024}
                      height={1024}
                      loading="eager"
                      className="w-full h-full object-cover object-[center_35%] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:pt-2.5 min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-gold">
                      BNC 2026 · CONFERENCE DAIS
                    </span>
                    <p className="font-serif text-sm text-ivory group-hover:text-gold-light transition-colors leading-snug mt-0.5">
                      Public Speaking &amp; Academic Event Stewardship
                    </p>
                  </div>
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Verified Impact Metrics & Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 lg:mt-16 xl:mt-22 pt-6 sm:pt-8 border-t border-gold/20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
        >
          <div className="lg:col-span-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {PROFILE_DATA.verifiedStats.map((stat, idx) => {
              const targetSections = ['leadership', 'achievements', 'leadership', 'global'];
              return (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => scrollToSection(targetSections[idx] ?? 'about')}
                  className="group text-left border border-gold/15 bg-midnight-elevated/35 p-3.5 sm:p-4 feature-surface-dark focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <div className="relative z-10">
                    <div className="font-serif text-2xl xs:text-3xl sm:text-4xl font-semibold text-gold group-hover:text-gold-light leading-none transition-colors duration-300">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1.5 text-xs sm:text-sm font-medium text-ivory group-hover:text-gold-light tracking-wide transition-colors leading-snug">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-ivory/70 group-hover:text-ivory/90 transition-colors hidden sm:block">
                      {stat.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Editorial Scroll Indicator */}
          <div className="lg:col-span-2 flex lg:justify-end">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              aria-label="Read Issue — Scroll to About section"
              className="group inline-flex items-center gap-3 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-lg p-1"
            >
              <span className="font-mono text-[10px] uppercase tracking-editorial text-ivory/75 group-hover:text-gold transition-colors">
                Read Issue
              </span>
              <span className="w-9 h-12 rounded-full border border-gold/35 bg-gold/[0.05] group-hover:bg-gold/[0.14] flex items-center justify-center relative overflow-hidden group-hover:border-gold/70 transition-all duration-300">
                <motion.span
                  animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
                  transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-gold"
                >
                  <ArrowDown className="w-4 h-4" />
                </motion.span>
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
