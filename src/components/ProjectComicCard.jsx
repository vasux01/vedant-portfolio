import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, GitPullRequest } from 'lucide-react';

export default function ProjectComicCard({ project, index }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 240,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 140, damping: 18, delay: index * 0.07 }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="comic-panel halftone-overlay relative h-full p-6 sm:p-7 flex flex-col justify-between group"
      >
        <div className="space-y-4">
          {/* Category Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 bg-[var(--sv-primary)] text-white font-mono text-xs font-extrabold uppercase tracking-wider">
              {project.category}
            </span>

            <span className="px-3 py-1 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] border-2 border-[#090a10] font-mono text-xs font-extrabold uppercase tracking-wider">
              {project.badge}
            </span>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-wide text-[var(--sv-text)]">
              {project.title}
            </h3>
            <p className="mt-1 font-sans text-sm sm:text-base font-bold text-[var(--sv-primary)]">
              {project.tagline}
            </p>
          </div>

          {/* Instant 1-Line Highlight Box (Reviewer Key Request) */}
          <div
            className="p-3.5 border-l-4 flex items-start gap-2.5"
            style={{
              backgroundColor: 'var(--sv-surface)',
              borderColor: 'var(--sv-accent)',
            }}
          >
            <CheckCircle2 className="w-5 h-5 text-[var(--sv-primary)] shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base font-bold text-[var(--sv-text)] leading-snug">
              {project.keyHighlight}
            </p>
          </div>

          {/* Description with Inline Highlighted Phrases */}
          <p className="text-base sm:text-lg text-[var(--sv-muted)] leading-relaxed">
            {project.descriptionSegments.map((seg, idx) =>
              seg.highlight ? (
                <mark key={idx} className="sv-highlight">
                  {seg.text}
                </mark>
              ) : (
                <span key={idx}>{seg.text}</span>
              )
            )}
          </p>
        </div>

        {/* Tech Chips & Action Buttons */}
        <div
          className="mt-6 pt-5 border-t space-y-4"
          style={{ borderColor: 'var(--sv-border-soft)' }}
        >
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="px-3 py-1 text-xs sm:text-sm font-mono font-bold border"
                style={{
                  backgroundColor: 'var(--sv-chip)',
                  color: 'var(--sv-text)',
                  borderColor: 'var(--sv-border-soft)',
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--sv-primary)] text-white font-sans text-sm font-bold border-2 border-[#090a10] transition-transform hover:-translate-y-0.5"
              style={{ boxShadow: '3px 3px 0 var(--sv-secondary)' }}
            >
              <Github className="w-4 h-4" />
              <span>GitHub Code</span>
            </a>

            {project.upstream && (
              <a
                href={project.upstream}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 font-sans text-sm font-bold border-2 transition-colors hover:border-[var(--sv-primary)]"
                style={{
                  backgroundColor: 'var(--sv-surface)',
                  color: 'var(--sv-text)',
                  borderColor: 'var(--sv-border)',
                }}
              >
                <GitPullRequest className="w-4 h-4 text-[var(--sv-primary)]" />
                <span>Official Upstream Repo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
