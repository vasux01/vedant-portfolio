import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Github, Linkedin, Mail, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Main Content Column */}
        <div className="lg:col-span-8 z-10 space-y-6">
          {/* Clear Location & Academic Badge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 comic-caption text-xs sm:text-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>NEWTON SCHOOL OF TECHNOLOGY • BENGALURU, INDIA</span>
          </motion.div>

          {/* Nameplate */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display uppercase text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-tight text-[var(--sv-text)] chromatic-title"
            >
              {PROFILE.firstName}{' '}
              <span className="inline-block surname-accent">{PROFILE.lastName}</span>
            </motion.h1>
          </div>

          {/* Clear Role & Leadership Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="px-4 py-1.5 bg-[var(--sv-primary)] text-white font-sans text-sm sm:text-base font-bold tracking-wide border-2 border-[#090a10] shadow-[3px_3px_0_var(--sv-secondary)]">
              {PROFILE.role}
            </span>
            <span
              className="px-4 py-1.5 font-sans text-sm sm:text-base font-bold border-2"
              style={{
                backgroundColor: 'var(--sv-surface)',
                color: 'var(--sv-text)',
                borderColor: 'var(--sv-secondary)',
              }}
            >
              {PROFILE.ambassadorBadge}
            </span>
          </motion.div>

          {/* Clear Readable Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="font-sans font-bold text-xl sm:text-2xl md:text-3xl text-[var(--sv-text)] max-w-3xl leading-snug"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* Highlighted Bio Panel — Every Important Fact Stands Out Instantly */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="comic-panel halftone-overlay p-6 sm:p-7 max-w-3xl"
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[var(--sv-primary)] mb-3">
              <Terminal className="w-4 h-4" />
              <span>QUICK PROFILE SUMMARY // @{PROFILE.handle}</span>
            </div>

            <p className="text-base sm:text-lg text-[var(--sv-muted)] leading-relaxed">
              {PROFILE.bioSegments.map((seg, idx) =>
                seg.highlight ? (
                  <mark key={idx} className="sv-highlight">
                    {seg.text}
                  </mark>
                ) : (
                  <span key={idx}>{seg.text}</span>
                )
              )}
            </p>
          </motion.div>

          {/* Primary Action Bar (Projects, Resume PDF, GitHub, LinkedIn, Email) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--sv-primary)] text-white font-sans font-bold text-base border-2 border-[#090a10] transition-transform hover:-translate-y-1"
              style={{ boxShadow: '5px 5px 0 var(--sv-secondary)' }}
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] font-sans font-extrabold text-base border-2 border-[#090a10] transition-transform hover:-translate-y-1"
              style={{ boxShadow: '5px 5px 0 var(--sv-primary)' }}
            >
              <FileText className="w-5 h-5" />
              <span>View Resume PDF</span>
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 font-sans font-bold text-base border-2 transition-all hover:-translate-y-1 hover:border-[var(--sv-primary)]"
              style={{
                backgroundColor: 'var(--sv-surface)',
                color: 'var(--sv-text)',
                borderColor: 'var(--sv-border)',
                boxShadow: '4px 4px 0 var(--sv-primary)',
              }}
            >
              <Github className="w-5 h-5" />
              <span>GitHub (@vasux01)</span>
            </a>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
                className="p-3.5 border-2 transition-all hover:-translate-y-1 hover:border-[var(--sv-secondary)]"
                style={{
                  backgroundColor: 'var(--sv-surface)',
                  color: 'var(--sv-text)',
                  borderColor: 'var(--sv-border)',
                }}
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PROFILE.links.email}`}
                aria-label="Email Vedant Saini"
                title={PROFILE.links.email}
                className="p-3.5 border-2 transition-all hover:-translate-y-1 hover:border-[var(--sv-primary)]"
                style={{
                  backgroundColor: 'var(--sv-surface)',
                  color: 'var(--sv-text)',
                  borderColor: 'var(--sv-border)',
                }}
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* 4 Clear Key Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 pt-3 max-w-3xl"
          >
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="relative border-2 p-4 transition-colors"
                style={{
                  backgroundColor: 'var(--sv-panel)',
                  borderColor: 'var(--sv-border)',
                  boxShadow: '4px 4px 0 var(--sv-primary)',
                }}
              >
                <span className="inline-block px-2 py-0.5 mb-1.5 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] font-mono text-xs font-extrabold border border-black">
                  {stat.badge}
                </span>
                <div className="font-sans font-extrabold text-lg sm:text-xl text-[var(--sv-text)] leading-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-[var(--sv-subtle)] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Interactive 3D Emblem Caption */}
        <div className="lg:col-span-4 hidden lg:flex flex-col items-end justify-end z-10 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-80 px-4 py-3 border-2 backdrop-blur-sm text-right"
            style={{
              backgroundColor: 'var(--sv-panel)',
              borderColor: 'var(--sv-border)',
              boxShadow: '4px 4px 0 var(--sv-secondary)',
            }}
          >
            <div className="text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--sv-primary)]">
              Interactive 3D WebGL Scene
            </div>
            <div className="text-sm font-sans font-medium text-[var(--sv-muted)]">
              Move cursor to tilt 3D Spider-Lattice
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
