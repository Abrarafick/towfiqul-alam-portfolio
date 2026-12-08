import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useSpotlightPointer } from './hooks/useSpotlightPointer';
import {
  CERTIFICATES_VAULT,
  CertificateItem,
  GALLERY_PHOTOS,
  GalleryPhoto,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { CertificateModal } from './components/CertificateModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { LeadershipSection } from './sections/LeadershipSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { CertificateVaultSection } from './sections/CertificateVaultSection';
import { GlobalExposureSection } from './sections/GlobalExposureSection';
import { EducationExperienceSection } from './sections/EducationExperienceSection';
import { PersonalGallerySection } from './sections/PersonalGallerySection';
import { ContactFooterSection } from './sections/ContactFooterSection';

export const App: React.FC = () => {
  useSpotlightPointer();

  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [certificateContextList, setCertificateContextList] =
    useState<CertificateItem[]>(CERTIFICATES_VAULT);

  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [photoContextList, setPhotoContextList] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);

  const handleOpenCertificateById = useCallback((certificateId: string) => {
    const found = CERTIFICATES_VAULT.find((cert) => cert.id === certificateId);
    if (found) {
      setCertificateContextList(CERTIFICATES_VAULT);
      setActiveCertificate(found);
    }
  }, []);

  const handleSelectCertificate = useCallback(
    (cert: CertificateItem, currentList: CertificateItem[]) => {
      setCertificateContextList(currentList.length > 0 ? currentList : CERTIFICATES_VAULT);
      setActiveCertificate(cert);
    },
    []
  );

  const handleSelectPhoto = useCallback((photo: GalleryPhoto, currentList: GalleryPhoto[]) => {
    setPhotoContextList(currentList.length > 0 ? currentList : GALLERY_PHOTOS);
    setActivePhoto(photo);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-midnight text-ivory flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-gold focus:text-midnight focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:shadow-editorial"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <HeroSection />
          <AboutSection />
          <LeadershipSection />
          <AchievementsSection onOpenCertificate={handleOpenCertificateById} />
          <CertificateVaultSection onSelectCertificate={handleSelectCertificate} />
          <GlobalExposureSection onOpenCertificate={handleOpenCertificateById} />
          <EducationExperienceSection onOpenCertificate={handleOpenCertificateById} />
          <PersonalGallerySection onSelectPhoto={handleSelectPhoto} />
        </main>

        <ContactFooterSection />

        <CertificateModal
          certificate={activeCertificate}
          certificates={certificateContextList}
          onClose={() => setActiveCertificate(null)}
          onSelect={(cert) => setActiveCertificate(cert)}
        />

        <GalleryLightbox
          photo={activePhoto}
          photos={photoContextList}
          onClose={() => setActivePhoto(null)}
          onSelect={(photo) => setActivePhoto(photo)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
