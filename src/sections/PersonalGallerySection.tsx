import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, MapPin } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryCategory,
  GalleryPhoto,
} from '../data/portfolioData';
import { EditorialSectionHeader } from '../components/EditorialPrimitives';

interface PersonalGallerySectionProps {
  onSelectPhoto: (photo: GalleryPhoto, currentList: GalleryPhoto[]) => void;
}

export const PersonalGallerySection: React.FC<PersonalGallerySectionProps> = ({
  onSelectPhoto,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="gallery"
      className="relative bg-midnight text-ivory py-16 sm:py-24 lg:py-32 editorial-grid-dark editorial-grain border-b border-gold/20"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow="07 / VISUAL ARCHIVE & PERSONAL GALLERY"
          title="Moments from university grounds, marathon circuits, literary competitions, and personal reflections."
          subtitle="Every photograph is an authentic document from Towfiqul Alam’s journey. Filter by chapter or open any frame in fullscreen."
          theme="dark"
          rightMeta={`${GALLERY_PHOTOS.length} ORIGINAL PHOTOGRAPHS`}
        />

        {/* Gallery Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter gallery photographs by category"
          className="flex items-center md:flex-wrap gap-2.5 overflow-x-auto md:overflow-visible no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 mb-10 sm:mb-12 border-b border-gold/20"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? GALLERY_PHOTOS.length
                : GALLERY_PHOTOS.filter((p) => p.categories.includes(category)).length;

            return (
              <button
                key={category}
                aria-pressed={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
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

        {/* Asymmetric Editorial Masonry / Exhibition Grid (WebKit multi-column safe) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16, delay: 0 } }}
                transition={{ duration: 0.28, delay: Math.min(index, 5) * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className="ios-masonry-item group bg-midnight-elevated/85 border border-gold/20 shadow-editorial feature-surface-dark"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo, filteredPhotos)}
                  className="relative z-10 w-full text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-[14px]"
                >
                  <div className="relative overflow-hidden bg-midnight-deep/60 p-2.5 pb-0">
                    <div className="relative rounded-xl overflow-hidden border border-gold/15">
                      <img
                        src={photo.image}
                        alt={photo.title}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] gpu-smooth"
                      />

                      {/* Top Right Expand Badge */}
                      <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-midnight/85 border border-gold/45 text-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                        <Expand className="w-4 h-4" />
                      </span>

                      {/* Top Left Year Stamp */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-midnight/85 border border-gold/30 font-mono text-[10px] uppercase tracking-widest text-gold">
                        {photo.year}
                      </span>
                    </div>
                  </div>

                  {/* Unobstructed Museum Caption Plate Below Photograph */}
                  <figcaption className="p-5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-gold">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <MapPin className="w-3 h-3 text-gold shrink-0" />
                        <span className="truncate">{photo.location}</span>
                      </span>
                      <span className="text-ivory/70 shrink-0">{photo.categories[0]}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-ivory leading-tight group-hover:text-gold transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-ivory/75 leading-relaxed">
                      {photo.story}
                    </p>
                  </figcaption>
                  <span className="sr-only"> — Open photograph in fullscreen</span>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
