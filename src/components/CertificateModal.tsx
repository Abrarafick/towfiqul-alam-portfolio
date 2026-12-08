import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import { CertificateItem } from '../data/portfolioData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  certificates: CertificateItem[];
  onClose: () => void;
  onSelect: (cert: CertificateItem) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  certificates,
  onClose,
  onSelect,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useBodyScrollLock(Boolean(certificate));
  useModalFocusTrap(Boolean(certificate), modalRef);

  useEffect(() => {
    setIsZoomed(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;

    const currentIndex = certificates.findIndex((c) => c.id === certificate.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && certificates.length > 1) {
        const nextIndex = (currentIndex + 1) % certificates.length;
        onSelect(certificates[nextIndex]);
      } else if (e.key === 'ArrowLeft' && certificates.length > 1) {
        const prevIndex = (currentIndex - 1 + certificates.length) % certificates.length;
        onSelect(certificates[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, certificates, onClose, onSelect]);

  const currentIndex = certificate
    ? certificates.findIndex((c) => c.id === certificate.id)
    : -1;

  const handlePrev = () => {
    if (currentIndex === -1 || certificates.length <= 1) return;
    const prevIndex = (currentIndex - 1 + certificates.length) % certificates.length;
    onSelect(certificates[prevIndex]);
  };

  const handleNext = () => {
    if (currentIndex === -1 || certificates.length <= 1) return;
    const nextIndex = (currentIndex + 1) % certificates.length;
    onSelect(certificates[nextIndex]);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isZoomed || e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isZoomed || touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 h-[100dvh] z-50 bg-midnight-deep/95 ios-glass-modal safe-top safe-bottom flex items-center justify-center p-3 sm:p-6 lg:p-10"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl max-h-[88dvh] sm:max-h-[90dvh] rounded-2xl bg-midnight border border-gold/35 shadow-editorial flex flex-col overflow-hidden gpu-smooth"
          >
            {/* Modal Top Toolbar */}
            <div className="px-4 sm:px-6 py-3 border-b border-gold/20 bg-midnight-deep flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-editorial text-gold">
                  CREDENTIAL {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(certificates.length).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline text-ivory/25">|</span>
                <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-widest text-ivory/70">
                  {certificate.primaryCategory}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg border border-gold/30 text-xs font-mono uppercase tracking-wider text-ivory hover:bg-gold/[0.12] hover:border-gold/60 hover:text-gold-light active:scale-95 transition-all"
                  aria-label={isZoomed ? 'Zoom out certificate' : 'Zoom in certificate'}
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5 text-gold" />
                      <span className="hidden sm:inline">Fit View</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5 text-gold" />
                      <span className="hidden sm:inline">Full-Res Zoom</span>
                    </>
                  )}
                </button>

                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg border border-ivory/20 text-xs font-mono uppercase tracking-wider text-ivory/85 hover:bg-gold/[0.12] hover:border-gold/60 hover:text-gold-light active:scale-95 transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-gold" />
                  <span className="hidden sm:inline">Original</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="w-10 h-10 rounded-lg border border-gold/35 text-ivory hover:bg-gold/[0.18] hover:text-gold-light active:scale-95 flex items-center justify-center transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Content Split: Image Viewer + Verified Archival Metadata */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
              {/* High-Resolution Certificate Canvas */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className={`lg:col-span-8 relative bg-midnight-deep/80 p-3 sm:p-6 overflow-auto max-h-[55dvh] lg:max-h-none min-h-[240px] sm:min-h-[400px] ${
                  isZoomed ? 'block' : 'flex items-center justify-center'
                }`}
              >
                <div
                  onClick={() => setIsZoomed((z) => !z)}
                  className={isZoomed ? 'cursor-zoom-out inline-block' : 'cursor-zoom-in mx-auto'}
                >
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    decoding="async"
                    className={
                      isZoomed
                        ? 'w-[820px] sm:w-[1050px] max-w-none h-auto border border-gold/30 bg-white shadow-editorial'
                        : 'max-h-[48dvh] sm:max-h-[60dvh] max-w-full w-auto object-contain mx-auto border border-gold/30 bg-white shadow-editorial gpu-smooth'
                    }
                  />
                </div>

                {/* Prev / Next Floating Controls */}
                {certificates.length > 1 && !isZoomed ? (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous certificate"
                      className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-midnight/90 border border-gold/40 text-ivory hover:bg-gold/[0.22] hover:border-gold/65 hover:text-gold-light active:scale-95 flex items-center justify-center transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next certificate"
                      className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-midnight/90 border border-gold/40 text-ivory hover:bg-gold/[0.22] hover:border-gold/65 hover:text-gold-light active:scale-95 flex items-center justify-center transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                ) : null}
              </div>

              {/* Verified Archival Details Sidebar */}
              <div className="lg:col-span-4 p-5 sm:p-7 border-t lg:border-t-0 lg:border-l border-gold/25 bg-midnight flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4 sm:space-y-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-editorial text-gold mb-1.5">
                      <Award className="w-3.5 h-3.5" />
                      Verified Credential Record
                    </span>
                    <h3
                      id="certificate-modal-title"
                      className="font-serif text-2xl sm:text-3xl text-ivory font-semibold leading-tight"
                    >
                      {certificate.title}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-gold-light mt-1.5">
                      {certificate.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gold/20 text-sm">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-ivory/70">
                        Issuing Organization
                      </span>
                      <span className="text-ivory font-medium">{certificate.organization}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span className="text-ivory/85 text-xs font-mono uppercase tracking-wider">
                        {certificate.date}
                      </span>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-ivory/70 mb-1">
                        Archival Note
                      </span>
                      <p className="text-ivory/85 text-sm leading-relaxed">
                        {certificate.credentialNote}
                      </p>
                    </div>

                    {certificate.signatories ? (
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-ivory/70 mb-1">
                          Signatories / Authority
                        </span>
                        <p className="text-ivory/75 text-xs leading-relaxed">
                          {certificate.signatories}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Category Tags */}
                <div className="pt-5 mt-5 border-t border-gold/20">
                  <div className="flex flex-wrap gap-1.5">
                    {certificate.categories.map((cat) => (
                      <span
                        key={cat}
                        className="px-2.5 py-1 rounded-md bg-midnight-elevated border border-gold/30 font-mono text-[10px] uppercase tracking-wider text-gold-light"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
