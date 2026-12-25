import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const WAYPOINTS = [
  { id: 'hero', label: '01 About', pos: 0.04 },
  { id: 'projects', label: '02 Projects', pos: 0.3 },
  { id: 'skills', label: '03 Skills', pos: 0.6 },
  { id: 'experience', label: '04 Experience', pos: 0.8 },
  { id: 'contact', label: '05 Contact & Resume', pos: 0.96 },
];

export default function WebScrollIndicator() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeProgress, setActiveProgress] = useState(0);

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      setActiveProgress(latest);
    });
  }, [smoothProgress]);

  const spiderTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <aside
      aria-label="Page Scroll Progress"
      className="hidden md:flex fixed right-5 top-36 bottom-12 z-40 flex-col items-center select-none"
    >
      <div
        className="px-2 py-0.5 mb-1 text-xs font-mono font-bold tracking-wider uppercase border"
        style={{
          backgroundColor: 'var(--sv-surface)',
          color: 'var(--sv-text)',
          borderColor: 'var(--sv-border)',
          boxShadow: '2px 2px 0 var(--sv-primary)',
        }}
      >
        SCROLL
      </div>

      <div className="relative flex-1 w-8 flex justify-center">
        <div
          className="w-[2px] h-full rounded-full"
          style={{ backgroundColor: 'var(--sv-border-soft)' }}
        />

        <motion.div
          style={{
            scaleY: smoothProgress,
            transformOrigin: 'top',
            background: 'linear-gradient(180deg, var(--sv-secondary) 0%, var(--sv-primary) 100%)',
            boxShadow: '0 0 10px var(--sv-secondary)',
          }}
          className="absolute top-0 w-[3px] h-full rounded-full"
        />

        {WAYPOINTS.map((wp) => {
          const reached = activeProgress >= wp.pos - 0.03;
          return (
            <a
              key={wp.id}
              href={`#${wp.id}`}
              style={{ top: `${wp.pos * 100}%` }}
              className="group absolute -translate-y-1/2 flex items-center"
              title={wp.label}
            >
              <span
                className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute right-7 whitespace-nowrap px-2.5 py-1 text-xs font-mono font-bold border"
                style={{
                  backgroundColor: 'var(--sv-surface)',
                  color: 'var(--sv-text)',
                  borderColor: 'var(--sv-border)',
                  boxShadow: '3px 3px 0 var(--sv-primary)',
                }}
              >
                {wp.label}
              </span>
              <span
                className={`w-3 h-3 rotate-45 border transition-all duration-200 ${
                  reached
                    ? 'bg-[var(--sv-accent)] border-black scale-110'
                    : 'bg-[var(--sv-surface)] border-[var(--sv-subtle)]'
                }`}
              />
            </a>
          );
        })}

        <motion.div
          style={{ top: spiderTop }}
          className="pointer-events-none absolute -translate-y-1/2 flex flex-col items-center"
        >
          <div
            className="w-7 h-7 rounded-full border-2 flex items-center justify-center"
            style={{
              backgroundColor: 'var(--sv-surface)',
              borderColor: 'var(--sv-primary)',
              boxShadow: '0 0 12px var(--sv-primary)',
            }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 rotate-180" fill="none" strokeWidth="2">
              <ellipse cx="12" cy="10" rx="2.4" ry="3.2" fill="var(--sv-primary)" stroke="none" />
              <circle cx="12" cy="15" r="1.7" fill="var(--sv-secondary)" stroke="none" />
              <path d="M10 9 L5 5 M14 9 L19 5" stroke="var(--sv-text)" strokeLinecap="round" />
              <path
                d="M9.5 11 L4 11 M14.5 11 L20 11"
                stroke="var(--sv-secondary)"
                strokeLinecap="round"
              />
              <path d="M10 13 L5 17 M14 13 L19 17" stroke="var(--sv-primary)" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
