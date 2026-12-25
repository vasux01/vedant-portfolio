import React, { useState } from 'react';
import { FileText, Github, Menu, Palette, X } from 'lucide-react';
import { DIMENSIONS, PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'About', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ dimensionKey, onSelectDimension }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentDim = DIMENSIONS[dimensionKey] || DIMENSIONS['crimson-cyan'];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b-2 transition-colors duration-300"
      style={{
        backgroundColor: currentDim.isLight ? 'rgba(246, 243, 234, 0.92)' : 'rgba(9, 10, 16, 0.9)',
        borderColor: 'var(--sv-border-soft)',
      }}
    >
      {/* Top Primary Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <a href="#hero" className="group flex items-center gap-3">
          <div
            className="w-10 h-10 flex items-center justify-center border-2 font-comic text-xl tracking-wider transition-transform group-hover:-rotate-6"
            style={{
              backgroundColor: 'var(--sv-surface)',
              color: 'var(--sv-text)',
              borderColor: 'var(--sv-border)',
              boxShadow: '3px 3px 0 var(--sv-primary), -2px -2px 0 var(--sv-secondary)',
            }}
          >
            VS
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg sm:text-xl tracking-wide text-[var(--sv-text)]">
              VEDANT SAINI
            </div>
            <div className="text-xs font-mono font-semibold text-[var(--sv-primary)]">
              @vasux01 • AI/ML &amp; Open Source
            </div>
          </div>
        </a>

        {/* Understandable Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-sm sm:text-base font-bold text-[var(--sv-muted)] hover:text-[var(--sv-primary)] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 hover:after:w-full after:bg-[var(--sv-primary)] after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Direct Resume PDF CTA + GitHub */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PROFILE.links.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wide border-2 border-[#090a10] transition-transform hover:-translate-y-0.5"
            style={{ boxShadow: '3px 3px 0 var(--sv-primary)' }}
          >
            <FileText className="w-4 h-4" />
            <span>Resume PDF</span>
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 border-2 transition-colors hover:bg-[var(--sv-primary)] hover:text-white"
            style={{
              backgroundColor: 'var(--sv-surface)',
              color: 'var(--sv-text)',
              borderColor: 'var(--sv-border)',
              boxShadow: '3px 3px 0 var(--sv-secondary)',
            }}
            aria-label="Vedant Saini GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 border-2"
          style={{
            backgroundColor: 'var(--sv-surface)',
            color: 'var(--sv-text)',
            borderColor: 'var(--sv-border)',
          }}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Dedicated Named Color Theme Switcher Bar (Clear & Self-Explanatory) */}
      <div
        className="border-t transition-colors duration-300"
        style={{
          borderColor: 'var(--sv-border-soft)',
          backgroundColor: currentDim.isLight
            ? 'rgba(239, 234, 221, 0.88)'
            : 'rgba(13, 16, 27, 0.82)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--sv-subtle)] shrink-0 mr-1">
            <Palette className="w-3.5 h-3.5 text-[var(--sv-primary)]" />
            <span>Color Theme:</span>
          </span>

          {Object.values(DIMENSIONS).map((dim) => {
            const active = dim.id === dimensionKey;
            return (
              <button
                key={dim.id}
                type="button"
                onClick={() => onSelectDimension(dim.id)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-sans font-bold rounded-sm border transition-all shrink-0 ${
                  active
                    ? 'bg-[var(--sv-primary)] text-white border-[var(--sv-border)] shadow-[2px_2px_0_var(--sv-secondary)]'
                    : 'bg-[var(--sv-surface)] text-[var(--sv-muted)] border-[var(--sv-border-soft)] hover:border-[var(--sv-primary)]'
                }`}
              >
                {/* Live Dual-Color Swatch */}
                <span className="inline-flex items-center -space-x-1">
                  <span
                    className="w-3 h-3 rounded-full border border-black/50"
                    style={{ backgroundColor: dim.swatchA }}
                  />
                  <span
                    className="w-3 h-3 rounded-full border border-black/50"
                    style={{ backgroundColor: dim.swatchB }}
                  />
                </span>
                <span>{dim.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t-2 border-[var(--sv-primary)] px-4 pt-3 pb-5 space-y-3"
          style={{ backgroundColor: 'var(--sv-bg)' }}
        >
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 border font-sans text-sm font-bold text-[var(--sv-text)] hover:border-[var(--sv-primary)]"
                style={{
                  backgroundColor: 'var(--sv-surface)',
                  borderColor: 'var(--sv-border-soft)',
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={PROFILE.links.resume}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[var(--sv-accent)] text-[var(--sv-on-accent)] font-mono text-sm font-extrabold uppercase border-2 border-[#090a10]"
          >
            <FileText className="w-4 h-4" />
            <span>Open Resume PDF</span>
          </a>
        </div>
      )}
    </header>
  );
}
