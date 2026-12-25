import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { CANON_EVENTS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Clear Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="inline-block px-3.5 py-1 comic-caption text-xs sm:text-sm">
            SECTION 04 // EXPERIENCE, LEADERSHIP &amp; EDUCATION
          </div>
          <h2 className="font-display uppercase text-4xl sm:text-6xl tracking-tight text-[var(--sv-text)] chromatic-title">
            OPEN SOURCE, LEADERSHIP &amp;{' '}
            <span className="text-[var(--sv-primary)]">MILESTONES</span>
          </h2>
          <p className="text-[var(--sv-muted)] max-w-3xl text-base sm:text-lg leading-relaxed">
            Upstream open-source contributions, campus developer leadership, hackathons, and my
            Computer Science &amp; AI/ML journey at Newton School of Technology.
          </p>
        </motion.div>

        {/* Timeline */}
        <div
          className="relative pl-5 sm:pl-9 border-l-2 border-dashed space-y-8"
          style={{ borderColor: 'var(--sv-primary)' }}
        >
          {CANON_EVENTS.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 135, damping: 18, delay: idx * 0.07 }}
              className="relative"
            >
              <span
                className="absolute -left-[29px] sm:-left-[45px] top-7 w-4 h-4 rotate-45 bg-[var(--sv-primary)] border-2 border-white"
                style={{ boxShadow: '0 0 10px var(--sv-primary)' }}
              />

              <div className="comic-panel halftone-overlay p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1 border font-mono text-xs sm:text-sm font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: 'var(--sv-surface)',
                      color: 'var(--sv-primary)',
                      borderColor: 'var(--sv-primary)',
                    }}
                  >
                    <Award className="w-4 h-4" />
                    {event.era}
                  </span>

                  <span className="px-3 py-1 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] border-2 border-[#090a10] font-mono text-xs sm:text-sm font-extrabold uppercase">
                    {event.badge}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-display uppercase text-2xl sm:text-3xl text-[var(--sv-text)]">
                    {event.title}
                  </h3>
                  <span className="font-sans text-sm sm:text-base font-bold text-[var(--sv-primary)]">
                    {event.org}
                  </span>
                </div>

                {/* Highlighted Key Takeaway Strip */}
                <div
                  className="p-3.5 border-l-4 flex items-start gap-2.5 max-w-4xl"
                  style={{
                    backgroundColor: 'var(--sv-surface)',
                    borderColor: 'var(--sv-accent)',
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 text-[var(--sv-primary)] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base font-bold text-[var(--sv-text)]">
                    {event.keyHighlight}
                  </p>
                </div>

                <p className="text-base sm:text-lg text-[var(--sv-muted)] leading-relaxed max-w-4xl">
                  {event.descriptionSegments.map((seg, i) =>
                    seg.highlight ? (
                      <mark key={i} className="sv-highlight">
                        {seg.text}
                      </mark>
                    ) : (
                      <span key={i}>{seg.text}</span>
                    )
                  )}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs sm:text-sm font-mono font-bold border"
                        style={{
                          backgroundColor: 'var(--sv-chip)',
                          color: 'var(--sv-text)',
                          borderColor: 'var(--sv-border-soft)',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {event.link && (
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[var(--sv-primary)] hover:underline"
                    >
                      <span>View Repository</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
