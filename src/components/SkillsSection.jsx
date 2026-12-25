import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICONS = {
  'core-languages': Code2,
  'ai-ml': Cpu,
  'oss-tools': Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 comic-speedlines">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Clear Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="inline-block px-3.5 py-1 comic-caption text-xs sm:text-sm">
            SECTION 03 // TECHNICAL SKILLS &amp; HONEST PROFICIENCY
          </div>
          <h2 className="font-display uppercase text-4xl sm:text-6xl tracking-tight text-[var(--sv-text)] chromatic-title">
            CORE STRENGTHS &amp;{' '}
            <span className="text-[var(--sv-primary)]">EXPLORING STACK</span>
          </h2>
          <p className="text-[var(--sv-muted)] max-w-3xl text-base sm:text-lg leading-relaxed">
            Clear separation between the core languages I know at a{' '}
            <mark className="sv-highlight">strong, confident level (Python, SQL, HTML5)</mark> and
            the tools I am actively exploring through projects and open source.
          </p>
        </motion.div>

        {/* 3 Structured Skill Cards with Proof Bullets (No Arbitrary Percentage Bars) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', stiffness: 130, damping: 18, delay: idx * 0.08 }}
                className={`comic-panel halftone-overlay p-6 sm:p-7 flex flex-col justify-between ${
                  category.highlight ? 'ring-4 ring-[var(--sv-accent)]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider ${
                        category.highlight
                          ? 'bg-[var(--sv-accent)] text-[var(--sv-on-accent)] border-2 border-[#090a10]'
                          : 'bg-[var(--sv-primary)] text-white'
                      }`}
                    >
                      {category.statusBadge}
                    </span>

                    <div
                      className="p-2.5 border"
                      style={{
                        backgroundColor: 'var(--sv-surface)',
                        color: 'var(--sv-primary)',
                        borderColor: 'var(--sv-border-soft)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display uppercase text-2xl sm:text-3xl text-[var(--sv-text)]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[var(--sv-muted)] leading-snug">
                    {category.subtitle}
                  </p>

                  {/* Skills List with Concrete Proof */}
                  <div className="mt-6 space-y-4">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3.5 border transition-colors"
                        style={{
                          backgroundColor: 'var(--sv-surface)',
                          borderColor: category.highlight
                            ? 'var(--sv-primary)'
                            : 'var(--sv-border-soft)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-base sm:text-lg font-extrabold text-[var(--sv-text)] flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[var(--sv-primary)] shrink-0" />
                            {skill.name}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase ${
                              category.highlight
                                ? 'bg-[var(--sv-primary)] text-white'
                                : 'border text-[var(--sv-muted)]'
                            }`}
                            style={
                              category.highlight
                                ? undefined
                                : { borderColor: 'var(--sv-border-soft)' }
                            }
                          >
                            {skill.badge}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-[var(--sv-muted)] leading-relaxed">
                          {skill.proof}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {category.highlight && (
                  <div
                    className="mt-6 pt-4 border-t flex items-center justify-between text-xs sm:text-sm font-mono font-extrabold"
                    style={{ borderColor: 'var(--sv-border-soft)' }}
                  >
                    <span className="text-[var(--sv-primary)]">★ INTERVIEW-READY CORE</span>
                    <span className="text-[var(--sv-text)]">PYTHON • SQL • HTML5</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
