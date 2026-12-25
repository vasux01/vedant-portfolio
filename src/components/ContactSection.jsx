import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Radio,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  return (
    <section id="contact" className="relative z-10 pt-20 pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Dedicated Official Resume Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="comic-panel halftone-overlay p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] font-mono text-xs font-extrabold uppercase border border-black">
              <FileText className="w-4 h-4" />
              <span>OFFICIAL 1-PAGE ATS RESUME</span>
            </div>
            <h3 className="font-display uppercase text-2xl sm:text-4xl text-[var(--sv-text)]">
              VEDANT SAINI — RESUME (PDF)
            </h3>
            <p className="text-base sm:text-lg text-[var(--sv-muted)] max-w-xl">
              Single-page industry resume highlighting{' '}
              <mark className="sv-highlight">Python, SQL &amp; HTML5 proficiency</mark>,{' '}
              <mark className="sv-highlight">2x JSON Schema PRs</mark>, and{' '}
              <mark className="sv-highlight">Onboard-CLI</mark>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[var(--sv-primary)] text-white font-sans text-sm sm:text-base font-bold border-2 border-[#090a10] transition-transform hover:-translate-y-0.5"
              style={{ boxShadow: '4px 4px 0 var(--sv-secondary)' }}
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Resume PDF</span>
            </a>

            <a
              href={PROFILE.links.resume}
              download="Vedant_Saini_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] font-sans text-sm sm:text-base font-extrabold border-2 border-[#090a10] transition-transform hover:-translate-y-0.5"
              style={{ boxShadow: '4px 4px 0 var(--sv-primary)' }}
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>

        {/* Main Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="comic-panel halftone-overlay p-7 sm:p-10 lg:p-12 relative overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="px-3.5 py-1 comic-caption text-xs sm:text-sm">
              SECTION 05 // CONTACT &amp; COLLABORATION
            </span>

            <span
              className="inline-flex items-center gap-2 px-3.5 py-1 border font-mono text-xs sm:text-sm text-emerald-500 font-extrabold"
              style={{
                backgroundColor: 'var(--sv-surface)',
                borderColor: 'rgba(16, 185, 129, 0.5)',
              }}
            >
              <Radio className="w-4 h-4 animate-pulse" />
              OPEN FOR INTERNSHIPS, GSOC &amp; OPEN SOURCE
            </span>
          </div>

          <h2 className="font-display uppercase text-4xl sm:text-6xl text-[var(--sv-text)] chromatic-title leading-none">
            LET&apos;S BUILD{' '}
            <span className="text-[var(--sv-primary)]">SOMETHING GREAT</span>
          </h2>

          <p className="mt-4 text-[var(--sv-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Looking to connect regarding{' '}
            <mark className="sv-highlight">software engineering internships</mark>,{' '}
            <mark className="sv-highlight">Google Summer of Code (GSoC)</mark>, open-source
            repositories, or Python &amp; SQL projects? Reach out directly below.
          </p>

          {/* Direct Email & Copy */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--sv-primary)] text-white font-sans text-base font-bold border-2 border-[#090a10] transition-transform hover:-translate-y-0.5"
              style={{ boxShadow: '5px 5px 0 var(--sv-secondary)' }}
            >
              <Send className="w-4 h-4" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 font-mono text-sm sm:text-base font-bold border-2 transition-all hover:border-[var(--sv-primary)]"
              style={{
                backgroundColor: 'var(--sv-surface)',
                color: 'var(--sv-text)',
                borderColor: 'var(--sv-border)',
                boxShadow: '4px 4px 0 var(--sv-primary)',
              }}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Copied: {PROFILE.links.email}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[var(--sv-primary)]" />
                  <span>{PROFILE.links.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Social Links */}
          <div
            className="mt-8 pt-8 border-t grid grid-cols-1 sm:grid-cols-3 gap-4"
            style={{ borderColor: 'var(--sv-border-soft)' }}
          >
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 border-2 transition-all hover:-translate-y-1 hover:border-[var(--sv-primary)] flex items-center justify-between"
              style={{
                backgroundColor: 'var(--sv-surface)',
                borderColor: 'var(--sv-border)',
              }}
            >
              <div className="flex items-center gap-3">
                <Github className="w-6 h-6 text-[var(--sv-primary)]" />
                <div>
                  <div className="font-sans text-base font-extrabold text-[var(--sv-text)]">
                    GitHub
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-[var(--sv-subtle)]">
                    github.com/vasux01
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--sv-subtle)]" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-4 border-2 transition-all hover:-translate-y-1 hover:border-[var(--sv-primary)] flex items-center justify-between"
              style={{
                backgroundColor: 'var(--sv-surface)',
                borderColor: 'var(--sv-border)',
              }}
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-6 h-6 text-[var(--sv-secondary)]" />
                <div>
                  <div className="font-sans text-base font-extrabold text-[var(--sv-text)]">
                    LinkedIn
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-[var(--sv-subtle)]">
                    Vedant Saini
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--sv-subtle)]" />
            </a>

            <a
              href={`mailto:${PROFILE.links.email}`}
              className="p-4 border-2 transition-all hover:-translate-y-1 hover:border-[var(--sv-primary)] flex items-center justify-between"
              style={{
                backgroundColor: 'var(--sv-surface)',
                borderColor: 'var(--sv-border)',
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-6 h-6 text-[var(--sv-primary)] shrink-0" />
                <div className="min-w-0">
                  <div className="font-sans text-base font-extrabold text-[var(--sv-text)]">
                    Email
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-[var(--sv-subtle)] truncate">
                    {PROFILE.links.email}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--sv-subtle)] shrink-0" />
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="pt-4 text-center font-sans text-sm text-[var(--sv-subtle)] space-y-1">
          <div>
            Designed &amp; Built by{' '}
            <span className="text-[var(--sv-text)] font-bold">Vedant Saini (@vasux01)</span>
          </div>
          <div className="text-xs sm:text-sm">
            Newton School of Technology, Bengaluru • React + Three.js + Tailwind CSS + Framer Motion
          </div>
        </footer>
      </div>
    </section>
  );
}
