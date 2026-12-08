import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, CheckCircle, ChevronDown, Maximize2 } from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES_VAULT,
  CertificateCategory,
  CertificateItem,
} from '../data/portfolioData';
import { EditorialSectionHeader } from '../components/EditorialPrimitives';

interface CertificateVaultSectionProps {
  onSelectCertificate: (cert: CertificateItem, currentList: CertificateItem[]) => void;
}

const INITIAL_VISIBLE = 9;

export const CertificateVaultSection: React.FC<CertificateVaultSectionProps> = ({
  onSelectCertificate,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [showAll, setShowAll] = useState(false);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'All') return CERTIFICATES_VAULT;
    return CERTIFICATES_VAULT.filter((cert) => cert.categories.includes(activeCategory));
  }, [activeCategory]);

  const visibleCertificates = useMemo(() => {
    if (showAll) return filteredCertificates;
    return filteredCertificates.slice(0, INITIAL_VISIBLE);
  }, [filteredCertificates, showAll]);

  return (
    <section
      id="certificates"
      className="relative bg-midnight text-ivory py-16 sm:py-24 lg:py-32 editorial-grid-dark editorial-grain border-b border-gold/20"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow="04 / VERIFIED CERTIFICATE VAULT"
          title="An interactive archive of authenticated certificates, international honors, and campus recognitions."
          subtitle="Filter credentials by discipline and select any document to inspect full-resolution typography, dates, and official signatories."
          theme="dark"
          rightMeta={`${CERTIFICATES_VAULT.length} UPLOADED DOCUMENTS`}
        />

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter certificates by category"
          className="flex items-center md:flex-wrap gap-2.5 overflow-x-auto md:overflow-visible no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 mb-10 sm:mb-12 border-b border-gold/20"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? CERTIFICATES_VAULT.length
                : CERTIFICATES_VAULT.filter((c) => c.categories.includes(category)).length;

            return (
              <button
                key={category}
                aria-pressed={isActive}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                className={`shrink-0 px-4 min-h-[42px] rounded-lg text-xs font-mono uppercase tracking-wider border active:scale-95 transition-all duration-200 ${
                  isActive
                    ? 'bg-gold/[0.20] text-gold-light border-gold/65 font-semibold shadow-[0_6px_18px_-6px_rgba(198,166,107,0.28)]'
                    : 'bg-midnight-elevated/55 text-ivory/75 border-gold/20 hover:bg-gold/[0.09] hover:border-gold/45 hover:text-ivory'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-2 text-[10px] ${
                    isActive ? 'text-gold' : 'text-gold/80'
                  }`}
                >
                  [{count}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate Vault Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {visibleCertificates.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16, delay: 0 } }}
                transition={{ duration: 0.28, delay: Math.min(idx, 5) * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-midnight-elevated/85 border border-gold/20 flex flex-col justify-between shadow-editorial feature-surface-dark gpu-smooth"
              >
                <div className="relative z-10">
                  {/* Certificate Image Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert, filteredCertificates)}
                    aria-label={`Preview certificate: ${cert.title}`}
                    className="relative w-full aspect-[16/11] bg-ivory-paper p-2.5 overflow-hidden block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <div className="w-full h-full rounded-lg overflow-hidden border border-midnight/12 bg-white relative">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full transition-transform duration-700 group-hover:scale-105 gpu-smooth ${
                          cert.imageFit === 'cover'
                            ? 'object-cover object-[center_60%]'
                            : 'object-contain bg-white'
                        }`}
                      />
                    </div>

                    {/* Soft Low-Opacity Theme Hover Inspection Overlay */}
                    <div className="absolute inset-0 bg-midnight/55 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-midnight/90 border border-gold/55 text-gold-light font-mono text-xs font-medium uppercase tracking-widest shadow-lg">
                        <Maximize2 className="w-3.5 h-3.5 text-gold" />
                        <span>Inspect Full-Res</span>
                      </span>
                    </div>
                  </button>

                  {/* Certificate Metadata */}
                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-gold">
                        {cert.primaryCategory}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ivory/75">
                        <Calendar className="w-3 h-3 text-gold/80" />
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-ivory leading-snug group-hover:text-gold transition-colors">
                      {cert.title}
                    </h3>

                    <p className="text-xs text-ivory/75 leading-relaxed">
                      {cert.organization}
                    </p>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="relative z-10 px-5 sm:px-6 py-3.5 border-t border-gold/15 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ivory/70">
                    <Award className="w-3.5 h-3.5 text-gold" />
                    Verified Copy
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert, filteredCertificates)}
                    className="font-mono text-[11px] uppercase tracking-widest text-gold hover:text-gold-light underline underline-offset-4"
                  >
                    Open Document →
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Progressive Disclosure Toggle when category has > 9 documents */}
        {filteredCertificates.length > INITIAL_VISIBLE ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-2.5 px-6 min-h-[46px] rounded-xl bg-gold/[0.10] hover:bg-gold/[0.18] border border-gold/35 hover:border-gold/65 text-gold-light font-mono text-xs uppercase tracking-widest active:scale-[0.985] transition-all duration-300 shadow-sm"
            >
              <span>
                {showAll
                  ? `Show Featured ${INITIAL_VISIBLE}`
                  : `Show All ${filteredCertificates.length} Verified Credentials (+${filteredCertificates.length - INITIAL_VISIBLE} More)`}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gold transition-transform duration-300 ${
                  showAll ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        ) : null}

        {/* Additional Verified CV Credentials Ledger */}
        <div className="mt-14 rounded-2xl bg-midnight-deep/80 border border-gold/20 p-6 sm:p-8 feature-surface-dark">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-editorial text-gold">
                VERIFIED ARCHIVE COVERAGE · 22 SCANNED DOCUMENTS
              </span>
              <h3 className="font-serif text-2xl text-ivory font-semibold">
                GoEdu.ac Distinctions &amp; 50+ Nationwide Running Milestone
              </h3>
              <p className="text-sm text-ivory/70 leading-relaxed">
                Both GoEdu.ac Academic Distinction certificates and 13 verified running and marathon certificates—including the AIMS-certified Dhaka International Marathon, BOA Olympic Marathon, Turkish Airlines Half Marathon, and the 53.3 KM Victory Challenge—are now inspectable directly in the vault above.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 shrink-0 text-xs font-mono text-ivory/85">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                <span>2 GoEdu.ac Distinction Certificates (Vaulted)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                <span>13 Verified Marathon &amp; Running Certificates (Vaulted)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                <span>50+ Total Running Events Completed Across Bangladesh</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
