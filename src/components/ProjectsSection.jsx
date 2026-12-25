import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, Github, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { HERO_PROJECT, PROJECTS } from '../data/portfolioData';
import ProjectComicCard from './ProjectComicCard';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Clear Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="inline-block px-3.5 py-1 comic-caption text-xs sm:text-sm">
            SECTION 02 // PROJECTS &amp; OPEN-SOURCE WORK
          </div>
          <h2 className="font-display uppercase text-4xl sm:text-6xl tracking-tight text-[var(--sv-text)] chromatic-title">
            FEATURED PROJECTS &amp;{' '}
            <span className="text-[var(--sv-primary)]">OPEN SOURCE</span>
          </h2>
          <p className="text-[var(--sv-muted)] max-w-3xl text-base sm:text-lg leading-relaxed">
            Every project below links directly to my public GitHub repositories (
            <span className="font-mono font-bold text-[var(--sv-primary)]">@vasux01</span>) with
            key engineering metrics highlighted for quick review.
          </p>
        </motion.div>

        {/* HERO PROJECT SPOTLIGHT — ONBOARD-CLI (REPOPHANTOM) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 130, damping: 18 }}
          className="comic-panel halftone-overlay p-6 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Description & Highlighted Impact */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 bg-[var(--sv-primary)] text-white font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                  {HERO_PROJECT.category}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 border font-mono text-xs sm:text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--sv-surface)',
                    color: 'var(--sv-text)',
                    borderColor: 'var(--sv-border-soft)',
                  }}
                >
                  <Sparkles className="w-4 h-4 text-[var(--sv-primary)]" />
                  {HERO_PROJECT.eventBadge}
                </span>
              </div>

              <div>
                <h3 className="font-display uppercase text-3xl sm:text-5xl text-[var(--sv-text)]">
                  {HERO_PROJECT.title}
                </h3>
                <p className="mt-1.5 font-sans font-bold text-lg sm:text-xl text-[var(--sv-primary)]">
                  {HERO_PROJECT.subtitle}
                </p>
              </div>

              {/* Unmissable Key Highlight Callout */}
              <div
                className="p-4 border-l-4 flex items-start gap-3"
                style={{
                  backgroundColor: 'var(--sv-surface)',
                  borderColor: 'var(--sv-accent)',
                }}
              >
                <CheckCircle2 className="w-5 h-5 text-[var(--sv-primary)] shrink-0 mt-0.5" />
                <p className="text-base sm:text-lg font-bold text-[var(--sv-text)] leading-snug">
                  {HERO_PROJECT.keyHighlight}
                </p>
              </div>

              {/* Detailed Description with Inline Highlights */}
              <p className="text-base sm:text-lg text-[var(--sv-muted)] leading-relaxed">
                {HERO_PROJECT.descriptionSegments.map((seg, idx) =>
                  seg.highlight ? (
                    <mark key={idx} className="sv-highlight">
                      {seg.text}
                    </mark>
                  ) : (
                    <span key={idx}>{seg.text}</span>
                  )
                )}
              </p>

              {/* 4 Benchmark Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {HERO_PROJECT.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 border-2"
                    style={{
                      backgroundColor: 'var(--sv-surface)',
                      borderColor: 'var(--sv-border-soft)',
                    }}
                  >
                    <div className="font-mono text-sm sm:text-base font-extrabold text-[var(--sv-primary)]">
                      {m.value}
                    </div>
                    <div className="font-sans text-xs sm:text-sm font-medium text-[var(--sv-subtle)] mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {HERO_PROJECT.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs sm:text-sm font-mono font-bold border"
                    style={{
                      backgroundColor: 'var(--sv-chip)',
                      color: 'var(--sv-text)',
                      borderColor: 'var(--sv-border-soft)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={HERO_PROJECT.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--sv-primary)] text-white font-sans text-sm sm:text-base font-bold border-2 border-[#090a10] transition-transform hover:-translate-y-0.5"
                  style={{ boxShadow: '4px 4px 0 var(--sv-secondary)' }}
                >
                  <Github className="w-5 h-5" />
                  <span>View Onboard-CLI on GitHub</span>
                </a>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-emerald-500">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Local Loopback (127.0.0.1)</span>
                </span>
              </div>
            </div>

            {/* Right Terminal Preview (Always Dark Terminal Window for Crisp Contrast) */}
            <div className="lg:col-span-5">
              <div
                className="bg-[#080a12] text-slate-100 border-2 border-[#090a10] p-5 font-mono text-xs sm:text-sm space-y-3.5"
                style={{
                  boxShadow: '6px 6px 0 var(--sv-secondary), -3px -3px 0 var(--sv-primary)',
                }}
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/15">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#e62429]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffe600]" />
                    <span className="w-3 h-3 rounded-full bg-[#00e5ff]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 font-bold">
                    <Terminal className="w-4 h-4 text-[#00e5ff]" />
                    <span>phantom.py • gemma2:2b</span>
                  </div>
                </div>

                <div className="space-y-3 leading-relaxed">
                  {HERO_PROJECT.terminalLines.map((line, i) => {
                    const isCmd = line.startsWith('$');
                    const isReady = line.includes('READY');
                    return (
                      <div
                        key={i}
                        className={`${
                          isCmd
                            ? 'text-white font-semibold'
                            : isReady
                            ? 'text-[#ffe600] font-extrabold'
                            : 'text-[#67e8f9]'
                        } break-words`}
                      >
                        {line}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Cpu className="w-4 h-4 text-[#e62429]" />
                    ENGINE: OLLAMA LOCAL
                  </span>
                  <span className="text-emerald-400 font-bold">PORT 8501 ● ONLINE</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2x2 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <ProjectComicCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
