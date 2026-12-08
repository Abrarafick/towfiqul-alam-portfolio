import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, Quote, Sparkles } from 'lucide-react';
import { ABOUT_STORY, PROFILE_DATA } from '../data/portfolioData';
import { ClipImageReveal, EditorialSectionHeader } from '../components/EditorialPrimitives';
import { CornerTicks } from '../assets/editorialMarks';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-ivory text-charcoal py-16 sm:py-24 lg:py-32 editorial-grid-light editorial-grain border-b border-midnight/15"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow={ABOUT_STORY.sectionEyebrow}
          title={ABOUT_STORY.headline}
          subtitle="A personal profile spanning literature, student governance, campus organizing, global dialogue, and grassroots community service."
          theme="light"
          rightMeta="NAZIRPUR → DHAKA · 2018–PRESENT"
        />

        {/* Editorial Magazine Two-Column Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-start">
          {/* Left Visual Editorial Column (Custom 2-column magazine layout on Tablet md, vertical stack on lg) */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-12 lg:block gap-6 lg:space-y-8 items-start">
            <div className="md:col-span-6 group relative max-w-md mx-auto md:max-w-none w-full rounded-2xl bg-ivory-paper p-3 sm:p-3.5 border border-midnight/12 shadow-plate feature-surface-light">
              <CornerTicks tone="navy" />
              <div className="relative z-10">
                <ClipImageReveal
                  src="/assets/volunteering/diu-club-enrollment-award.jpg"
                  alt="Towfiqul Alam holding Star Crest and Certificate of Appreciation at Daffodil International University"
                  objectPosition="center 22%"
                  className="aspect-[3/4] rounded-xl border border-midnight/10"
                />
                <div className="pt-3.5 pb-1 px-1 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-editorial text-gold-dark font-semibold">
                      FIG. 01 · CAMPUS STEWARDSHIP
                    </span>
                    <p className="font-serif text-base sm:text-lg text-midnight group-hover:text-gold-dark transition-colors font-medium leading-snug mt-0.5">
                      Explore &amp; Engage Campaign Recognition at Daffodil International University
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-6 space-y-6 lg:space-y-8">
              {/* Secondary Personal Context Snapshot: Chiku's Zone Diptych */}
              <div className="group bg-ivory-warm/75 border border-midnight/12 p-4 feature-surface-light">
                <div className="relative z-10">
                  <div className="grid grid-cols-2 gap-2.5 mb-3.5">
                    <ClipImageReveal
                      src="/assets/gallery/personal-trophy-jerseys-room.jpg"
                      alt="Towfiqul Alam's DIU #18 jerseys and tournament trophies"
                      objectPosition="center center"
                      className="aspect-[4/4.2] rounded-lg border border-midnight/10"
                    />
                    <ClipImageReveal
                      src="/assets/gallery/chikus-zone-medal-wall.jpg"
                      alt="Chiku's Zone illuminated wall featuring the TOWFIQUL medal rack, 2nd-place crests, and three framed marathon certificates"
                      objectPosition="center 45%"
                      delay={0.1}
                      className="aspect-[4/4.2] rounded-lg border border-midnight/10"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gold-dark font-semibold">
                      CHIKU’S ZONE · BEHIND THE PODIUM
                    </span>
                    <h3 className="font-serif text-xl text-midnight group-hover:text-gold-dark transition-colors font-semibold leading-tight">
                      Where Literature Meets the Pitch
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                      Wearing #18 for Daffodil International University—surrounded by his illuminated TOWFIQUL medal hanger, framed marathon certificates, and tournament trophies.
                    </p>
                  </div>
                </div>
              </div>

              {/* Multilingual Card */}
              <div className="bg-midnight text-ivory p-5 sm:p-6 border border-gold/25 feature-surface-dark">
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-gold/20">
                    <Globe2 className="w-4 h-4 text-gold shrink-0" />
                    <span className="font-mono text-[11px] uppercase tracking-editorial text-gold">
                      Language Repertoire
                    </span>
                  </div>
                  <div className="grid grid-cols-1 xs:grid-cols-3 gap-3.5 xs:gap-3">
                    {PROFILE_DATA.languages.map((item) => (
                      <div
                        key={item.language}
                        className="group/lang rounded-lg border border-transparent hover:border-gold/25 hover:bg-gold/[0.08] px-2.5 py-1.5 transition-all duration-300"
                      >
                        <div className="font-serif text-lg sm:text-xl text-ivory group-hover/lang:text-gold-light transition-colors font-semibold">
                          {item.language}
                        </div>
                        <div className="text-[11px] text-ivory/75 group-hover/lang:text-ivory/95 mt-0.5 leading-tight transition-colors">
                          {item.proficiency}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Storytelling & Pillars Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Editorial Pull Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl rounded-l-md bg-ivory-paper border border-midnight/10 border-l-4 border-l-gold p-6 sm:p-8 shadow-sm"
            >
              <Quote className="w-7 h-7 text-gold/40 mb-3" />
              <p className="font-serif italic text-2xl sm:text-[1.75rem] leading-[1.32] text-midnight">
                “{ABOUT_STORY.pullQuote}”
              </p>
            </motion.blockquote>

            {/* Narrative Chapters */}
            <div className="space-y-6">
              {ABOUT_STORY.chapters.map((chapter, idx) => (
                <motion.div
                  key={chapter.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                >
                  <div className="sm:col-span-3 pt-1">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold-dark font-semibold">
                      0{idx + 1} · {chapter.label}
                    </span>
                  </div>
                  <p className="sm:col-span-9 text-base leading-[1.8] text-charcoal/90">
                    {chapter.text}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Six Identity Pillars Architectural Ledger */}
            <div className="pt-4">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="w-4 h-4 text-gold-dark" />
                <span className="font-mono text-xs uppercase tracking-editorial text-midnight font-semibold">
                  Six Facets of Practice
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_STORY.identityPillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.number}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, delay: idx * 0.05 }}
                    className="group bg-ivory-paper/95 border border-midnight/[0.11] p-5 sm:p-6 feature-surface-light"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-gold/35 bg-gold/[0.10] font-mono text-xs text-gold-dark font-semibold group-hover:bg-gold/[0.22] group-hover:border-gold/60 transition-all duration-300">
                          {pillar.number}
                        </span>
                        <span className="w-6 h-[1.5px] rounded-full bg-gold/40 group-hover:w-11 group-hover:bg-gold transition-all duration-300" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-midnight group-hover:text-gold-dark transition-colors duration-300 mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-charcoal/80">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Core Proficiencies Strip */}
            <div className="pt-2">
              <span className="block font-mono text-[11px] uppercase tracking-editorial text-charcoal/75 mb-3">
                Core Proficiencies &amp; Leadership Toolkit
              </span>
              <div className="flex flex-wrap gap-2">
                {ABOUT_STORY.coreCompetencies.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-lg bg-ivory-warm/80 border border-midnight/12 text-xs font-medium text-midnight tracking-wide transition-all duration-300 hover:bg-gold/[0.16] hover:border-gold/50 hover:-translate-y-0.5 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
