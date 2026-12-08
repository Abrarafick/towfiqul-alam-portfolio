import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, X } from 'lucide-react';
import { GalleryPhoto } from '../data/portfolioData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface GalleryLightboxProps {
  photo: GalleryPhoto | null;
  photos: GalleryPhoto[];
  onClose: () => void;
  onSelect: (photo: GalleryPhoto) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  photo,
  photos,
  onClose,
  onSelect,
}) => {
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useBodyScrollLock(Boolean(photo));
  useModalFocusTrap(Boolean(photo), lightboxRef);

  useEffect(() => {
    if (!photo) return;
    const currentIndex = photos.findIndex((p) => p.id === photo.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        const nextIndex = (currentIndex + 1) % photos.length;
        onSelect(photos[nextIndex]);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
        onSelect(photos[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, photos, onClose, onSelect]);

  const currentIndex = photo ? photos.findIndex((p) => p.id === photo.id) : -1;

  const handlePrev = () => {
    if (currentIndex === -1 || photos.length <= 1) return;
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    onSelect(photos[prevIndex]);
  };

  const handleNext = () => {
    if (currentIndex === -1 || photos.length <= 1) return;
    const nextIndex = (currentIndex + 1) % photos.length;
    onSelect(photos[nextIndex]);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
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
      {photo ? (
        <motion.div
          ref={lightboxRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 h-[100dvh] z-50 bg-midnight-deep/95 ios-glass-modal safe-top safe-bottom flex flex-col justify-between px-4 sm:px-8 pt-4"
        >
          {/* Top Lightbox Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-gold/20"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-editorial text-gold">
                FRAME {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline text-ivory/25">|</span>
              <span className="hidden sm:inline font-mono text-xs text-ivory/70">
                {photo.location} ({photo.year})
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={photo.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-lg border border-ivory/20 font-mono text-xs uppercase tracking-wider text-ivory/85 hover:bg-gold/[0.12] hover:text-gold-light hover:border-gold/60 active:scale-95 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5 text-gold" />
                <span className="hidden sm:inline">Full Resolution</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="w-11 h-11 rounded-lg border border-gold/35 text-ivory hover:bg-gold/[0.18] hover:text-gold-light active:scale-95 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage (Supports Native iOS Thumb Swipe) */}
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex-1 max-w-6xl w-full mx-auto flex items-center justify-center my-3 sm:my-4 min-h-0 select-none"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={photo.id}
                src={photo.image}
                alt={photo.title}
                decoding="async"
                initial={{ opacity: 0, scale: 0.975 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.975 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[58dvh] sm:max-h-[64dvh] max-w-full w-auto h-auto rounded-xl object-contain border border-gold/30 shadow-editorial bg-midnight gpu-smooth"
              />
            </AnimatePresence>

            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-midnight/85 border border-gold/35 text-ivory hover:bg-gold/[0.22] hover:border-gold/65 hover:text-gold-light active:scale-95 flex items-center justify-center transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-midnight/85 border border-gold/35 text-ivory hover:bg-gold/[0.22] hover:border-gold/65 hover:text-gold-light active:scale-95 flex items-center justify-center transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            ) : null}
          </div>

          {/* Bottom Editorial Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full mx-auto pt-3.5 border-t border-gold/20 flex flex-col md:flex-row md:items-end justify-between gap-3"
          >
            <div className="space-y-1 max-w-2xl">
              <h3
                id="gallery-lightbox-title"
                className="font-serif text-xl sm:text-3xl text-ivory font-semibold leading-tight"
              >
                {photo.title}
              </h3>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed line-clamp-3 sm:line-clamp-none">
                {photo.story}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-gold mr-1">
                <MapPin className="w-3.5 h-3.5" />
                {photo.location}
              </span>
              {photo.categories.slice(0, 3).map((cat) => (
                <span
                  key={cat}
                  className="px-2.5 py-1 rounded-md bg-midnight-elevated border border-gold/30 font-mono text-[10px] uppercase tracking-wider text-ivory/80"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
