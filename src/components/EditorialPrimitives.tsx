import React from 'react';
import { motion } from 'framer-motion';
import { CompassStarMark } from '../assets/editorialMarks';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'split';
  rightMeta?: string;
}

export const EditorialSectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  theme = 'light',
  align = 'split',
  rightMeta,
}) => {
  const isDark = theme === 'dark';

  return (
    <div className="mb-12 sm:mb-16 md:mb-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`flex flex-wrap items-center justify-between gap-3 pb-4 mb-7 sm:mb-8 border-b ${
          isDark ? 'border-gold/25' : 'border-midnight/15'
        }`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <CompassStarMark className="w-3.5 h-3.5 text-gold shrink-0" />
          <span
            className={`font-mono text-[10px] sm:text-xs uppercase tracking-editorial ${
              isDark ? 'text-gold' : 'text-gold-dark font-medium'
            }`}
          >
            {eyebrow}
          </span>
        </div>
        {rightMeta ? (
          <span
            className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-widest ${
              isDark ? 'text-ivory/70' : 'text-charcoal/75'
            }`}
          >
            {rightMeta}
          </span>
        ) : null}
      </motion.div>

      <div
        className={
          align === 'split' && subtitle
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end'
            : 'max-w-4xl'
        }
      >
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`${
            align === 'split' && subtitle ? 'lg:col-span-7' : ''
          } font-serif text-[clamp(1.95rem,4.2vw,3.45rem)] leading-[1.08] tracking-tight gpu-smooth ${
            isDark ? 'text-ivory' : 'text-midnight'
          }`}
        >
          {title}
        </motion.h2>

        {subtitle ? (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`${
              align === 'split' ? 'lg:col-span-5' : 'mt-4 sm:mt-5'
            } text-[0.95rem] sm:text-[1.05rem] leading-relaxed ${
              isDark ? 'text-ivory/75' : 'text-charcoal/80'
            }`}
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
    </div>
  );
};

interface ClipImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  delay?: number;
  loading?: 'eager' | 'lazy';
}

/**
 * Pure GPU-composited image reveal (transform + opacity only, avoiding main-thread clip-path repaints on iOS WebKit).
 */
export const ClipImageReveal: React.FC<ClipImageRevealProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  delay = 0,
  loading = 'lazy',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden gpu-smooth ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        style={{ objectPosition }}
        initial={{ scale: 1.045 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.035] gpu-smooth ${imgClassName}`}
      />
    </motion.div>
  );
};
