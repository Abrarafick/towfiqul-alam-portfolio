import React from 'react';
import { motion } from 'framer-motion';
import { Award, Eye, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { ClipImageReveal, EditorialSectionHeader } from '../components/EditorialPrimitives';
import { CornerTicks } from '../assets/editorialMarks';

interface AchievementsSectionProps {
  onOpenCertificate: (certificateId: string) => void;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  onOpenCertificate,
}) => {
  return (
    <section
      id="achievements"
      className="relative bg-ivory text-charcoal py-16 sm:py-24 lg:py-32 editorial-grid-light editorial-grain border-b border-midnight/15"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow="03 / HONORS & RECOGNITION"
          title="Distinction earned across international speaking arenas, analytical competitions, and endurance circuits."
          subtitle="Verified honors reflecting Towfiqul Alam’s commitment to persuasive storytelling, intellectual agility, and athletic perseverance."
          theme="light"
          rightMeta="INDONESIA · BARISHAL · DHAKA"
        />

        <div className="space-y-12 sm:space-y-16 lg:space-y-24">
          {ACHIEVEMENTS_DATA.map((achievement, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={achievement.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl bg-ivory-paper border border-midnight/12 hover:border-gold/55 p-4 xs:p-6 sm:p-9 lg:p-12 shadow-plate transition-all duration-500"
              >
                <CornerTicks tone="navy" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
                  {/* Visual Composition Column */}
                  <div
                    className={`lg:col-span-6 max-w-2xl mx-auto lg:max-w-none w-full ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {achievement.secondaryImage && achievement.visualLayout === 'landscape-pair' ? (
                      <div className="space-y-3 sm:space-y-4">
                        <div className="rounded-xl bg-white p-2 sm:p-2.5 border border-midnight/12 shadow-sm">
                          <ClipImageReveal
                            src={achievement.primaryImage}
                            alt={achievement.primaryImageAlt}
                            objectPosition={achievement.primaryObjectPosition ?? 'center center'}
                            className="aspect-[4/3] rounded-lg"
                          />
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-12 gap-3 sm:gap-4 items-stretch">
                          <div className="xs:col-span-8 rounded-xl bg-white p-2 border border-midnight/12">
                            <ClipImageReveal
                              src={achievement.secondaryImage}
                              alt={achievement.secondaryImageAlt ?? achievement.title}
                              objectPosition={
                                achievement.secondaryObjectPosition ?? 'center center'
                              }
                              delay={0.12}
                              className="aspect-[4/3] h-full rounded-lg"
                            />
                          </div>
                          <div className="xs:col-span-4 rounded-xl bg-midnight text-ivory p-3 sm:p-4 border border-gold/35 flex flex-col justify-between">
                            <Trophy className="w-4 h-4 text-gold mb-2" />
                            <div>
                              <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-gold">
                                VERIFIED ARCHIVE
                              </span>
                              <span className="font-serif text-sm sm:text-base leading-snug text-ivory break-words mt-0.5 block">
                                {achievement.metrics[0]?.value}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : achievement.secondaryImage ? (
                      <div className="grid grid-cols-1 xs:grid-cols-12 gap-3 sm:gap-4 items-stretch">
                        <div className="xs:col-span-7 min-w-0 rounded-xl bg-white p-2 border border-midnight/12 flex items-center">
                          <ClipImageReveal
                            src={achievement.primaryImage}
                            alt={achievement.primaryImageAlt}
                            objectPosition={achievement.primaryObjectPosition ?? 'center 20%'}
                            className="w-full aspect-[3/4] rounded-lg"
                          />
                        </div>
                        <div className="xs:col-span-5 min-w-0 flex flex-col justify-between gap-3 sm:gap-4">
                          <div className="rounded-xl bg-white p-2 border border-midnight/12">
                            <ClipImageReveal
                              src={achievement.secondaryImage}
                              alt={achievement.secondaryImageAlt ?? achievement.title}
                              objectPosition={
                                achievement.secondaryObjectPosition ?? 'center 25%'
                              }
                              delay={0.12}
                              className={`w-full ${achievement.secondaryAspectClass ?? 'aspect-[3/4]'} rounded-lg`}
                            />
                          </div>
                          <div className="rounded-xl bg-midnight text-ivory p-2.5 sm:p-3.5 border border-gold/35 flex-1 flex flex-col justify-center">
                            <Trophy className="w-4 h-4 text-gold mb-1" />
                            <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-gold">
                              VERIFIED ARCHIVE
                            </span>
                            <span className="font-serif text-sm sm:text-base leading-snug text-ivory break-words">
                              {achievement.metrics[0]?.value}
                            </span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-white p-2.5 sm:p-3 border border-midnight/12 shadow-sm">
                        <ClipImageReveal
                          src={achievement.primaryImage}
                          alt={achievement.primaryImageAlt}
                          objectPosition={achievement.primaryObjectPosition ?? 'center center'}
                          className="aspect-[16/11] rounded-lg"
                        />
                      </div>
                    )}
                  </div>

                  {/* Editorial Recognition Story Column */}
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-midnight/[0.08] border border-midnight/15 text-midnight font-mono text-[10px] uppercase tracking-editorial font-semibold">
                        <Award className="w-3.5 h-3.5 text-gold-dark" />
                        {achievement.rankBadge}
                      </span>
                      <span className="font-mono text-xs text-charcoal/75">
                        {achievement.date}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-3xl sm:text-4xl text-midnight font-semibold leading-[1.14]">
                        {achievement.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-gold-dark mt-2">
                        {achievement.event} · {achievement.organization}
                      </p>
                    </div>

                    <p className="text-base leading-relaxed text-charcoal/85">
                      {achievement.narrative}
                    </p>

                    {/* Verified Key Metrics Strip (Smooth edges + low-opacity gold wash on hover) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      {achievement.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="group/metric bg-ivory/90 border border-midnight/10 p-3.5 feature-surface-light cursor-default"
                        >
                          <div className="relative z-10">
                            <span className="block font-mono text-[10px] uppercase tracking-widest text-charcoal/75 group-hover/metric:text-gold-dark transition-colors">
                              {metric.label}
                            </span>
                            <span className="font-serif text-lg sm:text-xl font-semibold text-midnight mt-0.5 block">
                              {metric.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {achievement.relatedCertificates && achievement.relatedCertificates.length > 0 ? (
                      <div className="pt-1 space-y-2.5">
                        <span className="block font-mono text-[10px] uppercase tracking-editorial text-gold-dark font-semibold">
                          Featured Verified Race Certificates
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {achievement.relatedCertificates.map((rel) => (
                            <button
                              key={rel.certificateId}
                              type="button"
                              onClick={() => onOpenCertificate(rel.certificateId)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold/[0.10] hover:bg-gold/[0.20] border border-gold/35 hover:border-gold/65 text-midnight font-mono text-[11px] tracking-wide active:scale-[0.985] transition-all duration-200"
                            >
                              <Eye className="w-3 h-3 text-gold-dark shrink-0" />
                              <span>{rel.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-midnight/12">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal/75">
                        <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                        {achievement.location}
                      </span>

                      {achievement.certificateId ? (
                        <button
                          type="button"
                          onClick={() => onOpenCertificate(achievement.certificateId!)}
                          className="group/btn w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg bg-midnight text-ivory hover:bg-midnight-muted border border-gold/30 hover:border-gold/65 font-mono text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.985] shadow-sm"
                        >
                          <Eye className="w-3.5 h-3.5 text-gold" />
                          <span>Inspect Official Certificate</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
