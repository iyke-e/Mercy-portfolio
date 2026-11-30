'use client';

import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#craft', label: 'Craft' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#plans', label: 'Plans' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between px-5 py-3.5 sm:px-10">
        <a
          href="#top"
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <BrandLogo size={38} variant="dark" />
          <div className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-tight text-espresso">
              {PROFILE.name}
            </span>
            <span className="hidden text-[10.5px] font-medium uppercase tracking-[0.14em] text-espresso-muted sm:block">
              {PROFILE.title}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-espresso-soft transition-colors hover:text-espresso"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-[13px] font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:bg-espresso/90"
          >
            Let&apos;s Talk
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-colors hover:bg-surface md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div className="border-t border-espresso/10 bg-canvas px-5 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-espresso/10 py-3.5 font-serif text-2xl font-medium text-espresso"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-espresso py-3.5 text-sm font-semibold text-canvas"
          >
            Let&apos;s Talk
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </header>
  );
}
