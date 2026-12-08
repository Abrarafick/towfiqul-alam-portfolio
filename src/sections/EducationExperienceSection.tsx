import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, CheckCircle2, Eye, GraduationCap } from 'lucide-react';
import {
  EDUCATION_DATA,
  PROFESSIONAL_EXPERIENCE,
  TRAINING_DATA,
} from '../data/portfolioData';
import { EditorialSectionHeader } from '../components/EditorialPrimitives';
import { CornerTicks } from '../assets/editorialMarks';

interface EducationExperienceSectionProps {
  onOpenCertificate: (certificateId: string) => void;
}

export const EducationExperienceSection: React.FC<EducationExperienceSectionProps> = ({
  onOpenCertificate,
}) => {
  return (
    <section
      id="education"
      className="relative bg-ivory-paper text-charcoal py-16 sm:py-24 lg:py-32 editorial-grain border-b border-midnight/15"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow="06 / EDUCATION, CAREER & TRAINING"
          title="Academic grounding in English humanities paired with hands-on HR administration and employability training."
          subtitle="Bridging literary inquiry at Daffodil International University with practical organizational administration at Skill Jobs."
          theme="light"
          rightMeta="ACADEMIC & PROFESSIONAL LEDGER"
        />

        {/* Top Spotlight: Professional Experience / Internship */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="group rounded-2xl bg-midnight text-ivory p-7 sm:p-10 lg:p-12 border border-gold/35 shadow-editorial mb-14 feature-surface-dark"
        >
          <CornerTicks tone="gold" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gold/[0.12] border border-gold/35 font-mono text-[10px] uppercase tracking-editorial text-gold">
                <Briefcase className="w-3.5 h-3.5" />
                <span>PROFESSIONAL EXPERIENCE · {PROFESSIONAL_EXPERIENCE.period}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory leading-tight">
                {PROFESSIONAL_EXPERIENCE.role}
              </h3>
              <p className="font-serif italic text-xl text-gold">
                {PROFESSIONAL_EXPERIENCE.company} — {PROFESSIONAL_EXPERIENCE.location}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 lg:border-l lg:border-gold/20 lg:pl-10">
              <p className="text-base leading-relaxed text-ivory/85">
                {PROFESSIONAL_EXPERIENCE.summary}
              </p>
              <ul className="space-y-2.5">
                {PROFESSIONAL_EXPERIENCE.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ivory/75">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom Two-Column Ledger: Academic Timeline + Specialized Training */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Academic Progression */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-midnight/15">
              <GraduationCap className="w-5 h-5 text-gold-dark" />
              <h3 className="font-mono text-xs uppercase tracking-editorial text-midnight font-semibold">
                Academic Credentials
              </h3>
            </div>

            <div className="space-y-5">
              {EDUCATION_DATA.map((edu, index) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="group bg-ivory/90 border border-midnight/12 p-6 sm:p-7 feature-surface-light"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-gold-dark font-semibold">
                        {edu.period} · {edu.field}
                      </span>
                      <span className="px-3 py-1 rounded-md bg-midnight/[0.07] border border-midnight/12 text-midnight group-hover:bg-gold/[0.18] group-hover:border-gold/45 transition-all duration-300 font-mono text-xs font-medium">
                        {edu.result}
                      </span>
                    </div>

                    <h4 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-midnight group-hover:text-gold-dark transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-medium text-charcoal mt-0.5">
                      {edu.institution} ·{' '}
                      <span className="text-charcoal/75 font-normal">{edu.boardOrLocation}</span>
                    </p>
                    <p className="text-sm text-charcoal/80 leading-relaxed mt-3 pt-3 border-t border-midnight/10">
                      {edu.note}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Specialized Training & Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 pb-3 border-b border-midnight/15">
              <BookOpen className="w-5 h-5 text-gold-dark" />
              <h3 className="font-mono text-xs uppercase tracking-editorial text-midnight font-semibold">
                Professional &amp; Language Training
              </h3>
            </div>

            <div className="space-y-5">
              {TRAINING_DATA.map((training, index) => (
                <motion.article
                  key={training.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="group bg-white border border-midnight/12 p-6 shadow-sm flex flex-col justify-between feature-surface-light"
                >
                  <div className="relative z-10">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-gold-dark font-semibold mb-1.5">
                      {training.distinction}
                    </span>
                    <h4 className="font-serif text-2xl font-semibold text-midnight group-hover:text-gold-dark transition-colors leading-snug">
                      {training.title}
                    </h4>
                    <p className="text-sm text-charcoal/85 mt-1">{training.provider}</p>
                  </div>

                  <div className="relative z-10 pt-4 mt-4 border-t border-midnight/10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-charcoal/75">
                      {training.dateOrDuration}
                    </span>
                    {training.certificateId ? (
                      <button
                        type="button"
                        onClick={() => onOpenCertificate(training.certificateId!)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-midnight hover:text-gold-dark font-semibold"
                      >
                        <Eye className="w-3.5 h-3.5 text-gold-dark" />
                        <span>View Certificate</span>
                      </button>
                    ) : null}
                  </div>
                </motion.article>
              ))}

              {/* Digital & Media Tools Box */}
              <div className="bg-ivory-warm/80 border border-midnight/12 p-6 feature-surface-light">
                <div className="relative z-10">
                  <span className="block font-mono text-[10px] uppercase tracking-editorial text-gold-dark font-semibold mb-2">
                    DIGITAL &amp; PRODUCTION TOOLS
                  </span>
                  <p className="text-sm text-charcoal/85 leading-relaxed">
                    Microsoft Word · Microsoft PowerPoint · Google Meet · Zoom · CapCut · InShot · KineMaster · Digital Content Editing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
