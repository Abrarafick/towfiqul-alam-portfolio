import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  UserCheck,
} from 'lucide-react';
import { ACADEMIC_REFERENCES, PROFILE_DATA } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useActiveSection';
import { CompassStarMark, CornerTicks } from '../assets/editorialMarks';

export const ContactFooterSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE_DATA.email);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE_DATA.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative bg-midnight-deep text-ivory pt-16 sm:pt-24 safe-bottom editorial-grain"
    >
      <div className="editorial-container">
        {/* Main Correspondence Callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="group relative rounded-2xl bg-midnight border border-gold/30 hover:border-gold/55 p-5 xs:p-7 sm:p-11 lg:p-14 shadow-editorial mb-12 sm:mb-16 transition-colors duration-500"
        >
          <CornerTicks tone="gold" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 rounded-xl p-1 bg-ivory-paper border border-gold/45 shrink-0 shadow-sm overflow-hidden">
                  <img
                    src={PROFILE_DATA.heroPortrait}
                    alt="Towfiqul Alam"
                    loading="lazy"
                    className="w-full h-full rounded-lg object-cover object-[center_22%]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <CompassStarMark className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-editorial text-gold truncate">
                      08 / CORRESPONDENCE &amp; COLLABORATION
                    </span>
                  </div>
                  <span className="block font-serif italic text-base sm:text-lg text-ivory/80 mt-0.5">
                    Towfiqul Alam — Student Leader &amp; Volunteer
                  </span>
                </div>
              </div>

              <h2 className="font-serif text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.08] text-ivory">
                Ready to contribute through leadership, volunteering, and organizational excellence.
              </h2>

              <p className="text-[0.95rem] sm:text-lg text-ivory/75 leading-relaxed max-w-2xl">
                Connect with Towfiqul Alam for youth initiatives, university events, volunteering collaborations, speaking engagements, or human resource and administrative opportunities.
              </p>

              {/* Primary Contact CTAs (Smooth rounded-xl edges + low-opacity translucent hover) */}
              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={`mailto:${PROFILE_DATA.email}?subject=Collaboration%20%2F%20Opportunity%20for%20Towfiqul%20Alam`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 min-h-[48px] rounded-xl bg-gold text-midnight font-semibold text-xs sm:text-sm uppercase tracking-widest hover:bg-gold-light shadow-[0_10px_26px_-8px_rgba(198,166,107,0.4)] active:scale-[0.985] transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl border border-gold/35 bg-gold/[0.06] text-ivory hover:bg-gold/[0.15] hover:border-gold/60 hover:text-gold-light active:scale-[0.985] text-xs sm:text-sm font-mono uppercase tracking-wider transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-gold" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE_DATA.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] rounded-xl border border-ivory/15 bg-ivory/[0.03] text-ivory/85 hover:bg-gold/[0.12] hover:border-gold/50 hover:text-gold-light active:scale-[0.985] text-xs sm:text-sm font-mono uppercase tracking-wider transition-all"
                >
                  <FileText className="w-4 h-4 text-gold" />
                  <span>Official CV (PDF)</span>
                </a>
              </div>
            </div>

            {/* Verified Contact Ledger & Academic References */}
            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-gold/20 lg:pl-10">
              <div className="space-y-4">
                <span className="block font-mono text-[10px] uppercase tracking-editorial text-gold">
                  DIRECT CONTACT DETAILS
                </span>

                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="flex items-start gap-3 text-ivory/90 hover:text-gold transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{PROFILE_DATA.email}</span>
                  </a>

                  <a
                    href={`tel:${PROFILE_DATA.phone}`}
                    className="flex items-start gap-3 text-ivory/90 hover:text-gold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{PROFILE_DATA.phoneDisplay}</span>
                  </a>

                  <div className="flex items-start gap-3 text-ivory/80">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{PROFILE_DATA.location}</span>
                  </div>
                </div>
              </div>

              {/* Academic References from CV */}
              <div className="pt-6 border-t border-gold/20 space-y-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-editorial text-gold">
                  <UserCheck className="w-3.5 h-3.5" />
                  ACADEMIC REFERENCES (DIU)
                </span>
                <div className="space-y-3">
                  {ACADEMIC_REFERENCES.map((ref) => (
                    <div
                      key={ref.email}
                      className="group/ref p-4 bg-midnight-deep/75 border border-gold/15 text-xs space-y-0.5 feature-surface-dark"
                    >
                      <div className="relative z-10">
                        <div className="font-serif text-base font-semibold text-ivory group-hover/ref:text-gold-light transition-colors">
                          {ref.name}
                        </div>
                        <div className="text-ivory/75">{ref.designation}</div>
                        <div className="text-ivory/70">{ref.institution}</div>
                        <a
                          href={`mailto:${ref.email}`}
                          className="inline-block text-gold hover:underline pt-1 font-mono text-[11px]"
                        >
                          {ref.email}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Editorial Colophon */}
        <div className="pt-8 pb-6 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
            <span className="font-serif text-base text-ivory font-semibold tracking-wide">
              TOWFIQUL ALAM
            </span>
            <span className="text-gold/60">·</span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-gold">
              {PROFILE_DATA.journalTitle} ({PROFILE_DATA.editionLabel})
            </span>
            <span className="text-gold/60">·</span>
            <span className="font-mono text-[11px] text-ivory/70">
              © {new Date().getFullYear()} All Rights Reserved
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ivory/70 hover:text-gold transition-colors"
          >
            <span>Return to Masthead</span>
            <span className="w-8 h-8 rounded-lg border border-gold/30 bg-gold/[0.06] flex items-center justify-center group-hover:border-gold/65 group-hover:bg-gold/[0.18] group-hover:text-gold-light transition-all">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};
