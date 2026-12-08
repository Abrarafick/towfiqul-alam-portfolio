import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Eye, Globe, MapPin, Sparkles } from 'lucide-react';
import { GLOBAL_EXPOSURE_DATA } from '../data/portfolioData';
import { ClipImageReveal, EditorialSectionHeader } from '../components/EditorialPrimitives';
import { CornerTicks } from '../assets/editorialMarks';

interface GlobalExposureSectionProps {
  onOpenCertificate: (certificateId: string) => void;
}

export const GlobalExposureSection: React.FC<GlobalExposureSectionProps> = ({
  onOpenCertificate,
}) => {
  const [featuredFirst, featuredSecond, ...remainingDispatches] = GLOBAL_EXPOSURE_DATA;

  return (
    <section
      id="global"
      className="relative bg-ivory text-charcoal py-16 sm:py-24 lg:py-32 editorial-grid-light editorial-grain border-b border-midnight/15"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow="05 / GLOBAL EXPOSURE & FORUMS"
          title="Cross-border academic exchanges, youth summits, and civic dialogues."
          subtitle="Engaging with international faculties, corporate leaders, and literary peers across Indonesia and Bangladesh."
          theme="light"
          rightMeta="5 INTERNATIONAL & NATIONAL FORUMS"
        />

        {/* Lead Featured Editorial Spreads (Top 2 with Photography) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Primary International Highlight: UNISSULA Indonesia */}
          {featuredFirst ? (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group lg:col-span-7 rounded-2xl bg-ivory-paper border border-midnight/12 p-6 sm:p-8 shadow-plate flex flex-col justify-between relative feature-surface-light"
            >
              <CornerTicks tone="navy" />
              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-midnight/12">
                  <span className="font-mono text-[11px] uppercase tracking-editorial text-gold-dark font-semibold">
                    {featuredFirst.index} · {featuredFirst.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal/75">
                    <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                    {featuredFirst.date}
                  </span>
                </div>

                {featuredFirst.image ? (
                  <div className="rounded-xl bg-white p-2.5 border border-midnight/12">
                    <ClipImageReveal
                      src={featuredFirst.image}
                      alt={featuredFirst.imageAlt ?? featuredFirst.title}
                      className="aspect-[16/10] rounded-lg"
                    />
                  </div>
                ) : null}

                <div>
                  {featuredFirst.distinction ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gold/[0.15] border border-gold/40 text-midnight font-mono text-[10px] uppercase tracking-widest font-semibold mb-3">
                      <Sparkles className="w-3 h-3 text-gold-dark" />
                      {featuredFirst.distinction}
                    </span>
                  ) : null}
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight group-hover:text-gold-dark transition-colors leading-tight">
                    {featuredFirst.title}
                  </h3>
                  <p className="text-sm font-medium text-gold-dark mt-1">
                    {featuredFirst.host}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-charcoal/85">
                  {featuredFirst.story}
                </p>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-midnight/12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {featuredFirst.themes.map((theme) => (
                    <span
                      key={theme}
                      className="px-2.5 py-1 rounded-md bg-ivory border border-midnight/10 font-mono text-[10px] uppercase tracking-wider text-midnight"
                    >
                      {theme}
                    </span>
                  ))}
                </div>

                {featuredFirst.certificateId ? (
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(featuredFirst.certificateId!)}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-midnight hover:text-gold-dark font-semibold"
                  >
                    <Eye className="w-3.5 h-3.5 text-gold-dark" />
                    <span>View Credential →</span>
                  </button>
                ) : null}
              </div>
            </motion.article>
          ) : null}

          {/* Secondary Campus Literary Highlight: Bakeman's 4th International Language League at NSU */}
          {featuredSecond ? (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group lg:col-span-5 rounded-2xl bg-midnight text-ivory border border-gold/30 p-5 sm:p-8 shadow-editorial flex flex-col justify-between relative feature-surface-dark"
            >
              <CornerTicks tone="gold" />
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-gold/20">
                  <span className="font-mono text-[11px] uppercase tracking-editorial text-gold">
                    {featuredSecond.index}
                  </span>
                  <span className="font-mono text-[11px] text-ivory/75">
                    {featuredSecond.location}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 lg:block gap-6 items-center">
                  {featuredSecond.image ? (
                    <div className="md:col-span-5 max-w-sm mx-auto md:max-w-none w-full rounded-xl bg-ivory-paper p-2 border border-gold/25 lg:mb-5">
                      <ClipImageReveal
                        src={featuredSecond.image}
                        alt={featuredSecond.imageAlt ?? featuredSecond.title}
                        objectPosition="center 18%"
                        className="aspect-[4/4.3] rounded-lg"
                      />
                    </div>
                  ) : null}

                  <div className="md:col-span-7 space-y-3">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory leading-snug">
                        {featuredSecond.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gold-light mt-1">
                        {featuredSecond.host}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-ivory/80">
                      {featuredSecond.story}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-gold/20 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ivory/75">
                  {featuredSecond.distinction}
                </span>
                {featuredSecond.certificateId ? (
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(featuredSecond.certificateId!)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-gold hover:text-gold-light"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Certificate</span>
                  </button>
                ) : null}
              </div>
            </motion.article>
          ) : null}
        </div>

        {/* Remaining 3 Dispatches in Responsive Editorial Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {remainingDispatches.map((forum, idx) => (
            <motion.article
              key={forum.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`group bg-ivory-paper border border-midnight/12 p-5 sm:p-6 flex flex-col justify-between feature-surface-light ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-midnight/10">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-editorial text-gold-dark font-semibold">
                    <Globe className="w-3.5 h-3.5" />
                    {forum.index}
                  </span>
                  <span className="font-mono text-[11px] text-charcoal/75">{forum.date}</span>
                </div>

                {forum.image ? (
                  <div className="rounded-xl bg-white p-2 border border-midnight/10">
                    <img
                      src={forum.image}
                      alt={forum.imageAlt ?? forum.title}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="rounded-xl bg-midnight text-ivory p-5 border border-gold/25 flex flex-col justify-between aspect-[16/10]">
                    <span className="font-mono text-[10px] uppercase tracking-editorial text-gold">
                      CIVIC &amp; LITERARY FORUM ARCHIVE
                    </span>
                    <div>
                      <p className="font-serif italic text-xl text-ivory leading-snug">
                        CIRDAP Dhaka Dialogue &amp; DIU Contemporary Bengali Poetry Seminar
                      </p>
                      <span className="block font-mono text-[10px] text-gold-light mt-1.5">
                        DEC 2025 &amp; AUG 2026
                      </span>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-midnight group-hover:text-gold-dark transition-colors leading-snug">
                    {forum.title}
                  </h3>
                  <p className="text-xs font-medium text-gold-dark mt-1">{forum.host}</p>
                </div>

                <p className="text-sm leading-relaxed text-charcoal/80">{forum.story}</p>
              </div>

              <div className="pt-4 mt-5 border-t border-midnight/10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-charcoal/75">
                  <MapPin className="w-3 h-3 text-gold-dark" />
                  {forum.location}
                </span>

                {forum.certificateId ? (
                  <button
                    type="button"
                    onClick={() => onOpenCertificate(forum.certificateId!)}
                    className="font-mono text-[11px] uppercase tracking-wider text-midnight hover:text-gold-dark font-semibold underline underline-offset-4"
                  >
                    Inspect →
                  </button>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
