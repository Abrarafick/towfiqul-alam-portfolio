import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ChevronDown, Layers, MapPin } from 'lucide-react';
import {
  LEADERSHIP_TIMELINE,
  LeadershipDomain,
  LeadershipItem,
} from '../data/portfolioData';
import { EditorialSectionHeader } from '../components/EditorialPrimitives';
import { CornerTicks } from '../assets/editorialMarks';

const DOMAIN_FILTERS: ('All' | LeadershipDomain)[] = [
  'All',
  'Campus Clubs',
  'Events & Career',
  'Community Service',
  'Sports Leadership',
];

export const LeadershipSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<'All' | LeadershipDomain>('All');
  const [expandedIds, setExpandedIds] = useState<string[]>([
    LEADERSHIP_TIMELINE[0].id,
    'diu-elc',
    'pradip-sondhani',
  ]);
  const [activeVisualId, setActiveVisualId] = useState<string>(LEADERSHIP_TIMELINE[0].id);

  const filteredItems = useMemo(() => {
    if (selectedDomain === 'All') return LEADERSHIP_TIMELINE;
    return LEADERSHIP_TIMELINE.filter((item) => item.domain === selectedDomain);
  }, [selectedDomain]);

  const activeVisualItem: LeadershipItem = useMemo(() => {
    return (
      filteredItems.find((item) => item.id === activeVisualId) ??
      filteredItems[0] ??
      LEADERSHIP_TIMELINE[0]
    );
  }, [filteredItems, activeVisualId]);

  const toggleExpand = (id: string) => {
    setActiveVisualId(id);
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = filteredItems.every((item) => expandedIds.includes(item.id));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([filteredItems[0]?.id ?? LEADERSHIP_TIMELINE[0].id]);
    } else {
      setExpandedIds(filteredItems.map((item) => item.id));
    }
  };

  return (
    <section
      id="leadership"
      className="relative bg-midnight text-ivory py-16 sm:py-24 lg:py-32 editorial-grid-dark editorial-grain border-b border-gold/20"
    >
      <div className="editorial-container">
        <EditorialSectionHeader
          eyebrow="02 / LEADERSHIP & VOLUNTEERING CHRONICLE"
          title="Nine roles of stewardship across university clubs, career boards, athletics, and grassroots community service."
          subtitle="Select or hover over any chapter on the timeline to inspect verified responsibilities, dates, and authentic field photography."
          theme="dark"
          rightMeta="VERIFIED RECORD · 2018 – 2026"
        />

        {/* Domain Filters & Expand All Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 mb-10 sm:mb-12 pb-5 sm:pb-6 border-b border-gold/20">
          <div
            role="group"
            aria-label="Filter leadership roles by domain"
            className="flex items-center md:flex-wrap gap-2 overflow-x-auto md:overflow-visible no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
          >
            {DOMAIN_FILTERS.map((domain) => {
              const isSelected = selectedDomain === domain;
              const count =
                domain === 'All'
                  ? LEADERSHIP_TIMELINE.length
                  : LEADERSHIP_TIMELINE.filter((i) => i.domain === domain).length;

              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => {
                    setSelectedDomain(domain);
                    const nextList =
                      domain === 'All'
                        ? LEADERSHIP_TIMELINE
                        : LEADERSHIP_TIMELINE.filter((i) => i.domain === domain);
                    if (nextList[0]) {
                      setActiveVisualId(nextList[0].id);
                      if (!expandedIds.includes(nextList[0].id)) {
                        setExpandedIds((prev) => [...prev, nextList[0].id]);
                      }
                    }
                  }}
                  className={`shrink-0 px-4 min-h-[42px] rounded-lg text-xs font-mono uppercase tracking-wider border active:scale-95 transition-all duration-200 ${
                    isSelected
                      ? 'bg-gold/[0.20] text-gold-light border-gold/65 font-semibold shadow-[0_6px_18px_-6px_rgba(198,166,107,0.28)]'
                      : 'bg-midnight-elevated/50 text-ivory/75 border-gold/20 hover:bg-gold/[0.09] hover:border-gold/45 hover:text-ivory'
                  }`}
                >
                  {domain} ({count})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-ivory/15 text-xs font-mono uppercase tracking-wider text-ivory/80 hover:bg-gold/[0.10] hover:text-gold-light hover:border-gold/45 transition-all duration-300"
          >
            <Layers className="w-3.5 h-3.5 text-gold" />
            <span>{allExpanded ? 'Collapse Details' : 'Expand All Roles'}</span>
          </button>
        </div>

        {/* Interactive Split-Screen Chronicle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Live Visual Showcase (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="group rounded-2xl bg-ivory-paper text-midnight p-4 border border-gold/40 hover:border-gold/70 shadow-editorial relative transition-all duration-300">
              <CornerTicks tone="navy" />
              <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden bg-midnight-deep border border-midnight/12">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeVisualItem.image + activeVisualItem.id}
                    src={activeVisualItem.image}
                    alt={activeVisualItem.imageAlt}
                    style={{ objectPosition: activeVisualItem.objectPosition ?? 'center 20%' }}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-midnight/90 border border-gold/35 text-gold font-mono text-[10px] uppercase tracking-widest">
                  {activeVisualItem.period}
                </div>
              </div>

              <div className="pt-4 pb-1 px-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-editorial text-gold-dark font-semibold">
                    {activeVisualItem.domain}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal/65">
                    {activeVisualItem.location}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-midnight leading-tight">
                  {activeVisualItem.role} — {activeVisualItem.organization}
                </h3>
                <p className="text-xs text-charcoal/80 leading-relaxed">
                  {activeVisualItem.imageCaption}
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Vertical Timeline */}
          <div className="lg:col-span-7 relative pl-5 sm:pl-9 border-l border-gold/35 space-y-4 sm:space-y-5">
            {filteredItems.map((item, idx) => {
              const isExpanded = expandedIds.includes(item.id);
              const isActive = activeVisualItem.id === item.id;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                  onMouseEnter={() => setActiveVisualId(item.id)}
                  className={`group relative rounded-[14px] border transition-all duration-300 ${
                    isActive
                      ? 'bg-midnight-elevated/95 border-gold/55 shadow-[0_18px_40px_-14px_rgba(6,12,20,0.6),0_0_0_1px_rgba(198,166,107,0.15)]'
                      : 'bg-midnight-deep/65 border-gold/20 hover:border-gold/45 hover:bg-gold/[0.06]'
                  }`}
                >
                  {/* Timeline Node Marker (Smooth rounded circle with soft halo) */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[27px] sm:-left-[43px] top-6 sm:top-7 w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'bg-gold border-gold shadow-[0_0_0_5px_rgba(198,166,107,0.20)]'
                        : 'bg-midnight border-gold/55 group-hover:bg-gold/80 group-hover:shadow-[0_0_0_4px_rgba(198,166,107,0.14)]'
                    }`}
                  />

                  {/* Clickable Timeline Header */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-4 xs:p-5 sm:p-6 rounded-[14px] focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-gold">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>
                        {item.isCurrent ? (
                          <span className="px-2.5 py-0.5 rounded-md bg-gold/[0.14] border border-gold/35 font-mono text-[10px] uppercase tracking-widest text-gold-light">
                            Active Role
                          </span>
                        ) : null}
                      </div>

                      <span className="font-mono text-[10px] uppercase tracking-widest text-ivory/70">
                        {item.domain}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <h3 className="font-serif text-xl xs:text-2xl sm:text-[1.65rem] font-semibold text-ivory group-hover:text-gold-light transition-colors leading-snug">
                          {item.role}
                        </h3>
                        <p className="text-sm sm:text-base text-gold-light/90 font-medium mt-0.5 break-words">
                          {item.organization}
                        </p>
                        <p className="text-xs text-ivory/70 mt-0.5">{item.institution}</p>
                      </div>

                      <span
                        className={`mt-1 w-8 h-8 rounded-lg border border-gold/30 flex items-center justify-center shrink-0 text-gold transition-all duration-300 ${
                          isExpanded
                            ? 'rotate-180 bg-gold/[0.22] border-gold/60 text-gold-light'
                            : 'group-hover:bg-gold/[0.12]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  {/* Expandable Narrative & Mobile Photo */}
                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-gold/15">
                          <div className="grid grid-cols-1 sm:grid-cols-12 lg:block gap-5 items-start">
                            {/* Inline Photo on Mobile & Tablet (Preserves vertical & square conference proportions) */}
                            <div className="sm:col-span-5 lg:hidden rounded-xl overflow-hidden border border-gold/25 bg-midnight-deep">
                              <div className="aspect-[4/4.2] overflow-hidden">
                                <img
                                  src={item.image}
                                  alt={item.imageAlt}
                                  loading="lazy"
                                  style={{ objectPosition: item.objectPosition ?? 'center 20%' }}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <p className="px-3 py-2 text-[11px] text-ivory/70 border-t border-gold/15 leading-snug">
                                {item.imageCaption}
                              </p>
                            </div>

                            <div className="sm:col-span-7 space-y-4">
                              <p className="text-sm sm:text-[0.95rem] leading-relaxed text-ivory/85">
                                {item.summary}
                              </p>

                              <ul className="space-y-2">
                                {item.highlights.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory/75"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="pt-2 flex items-center gap-2 text-xs font-mono text-ivory/70">
                                <MapPin className="w-3.5 h-3.5 text-gold" />
                                <span>{item.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
