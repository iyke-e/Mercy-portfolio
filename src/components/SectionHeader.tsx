import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 max-w-2xl sm:mb-14">
      <div className="mb-3.5 flex items-center gap-3">
        <span
          className={`h-px w-7 ${
            dark ? 'bg-gold-bright/60' : 'bg-gold/45'
          }`}
        />
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
            dark ? 'text-gold-bright' : 'text-espresso-muted'
          }`}
        >
          {label}
        </span>
        <span
          className={`h-px w-7 ${
            dark ? 'bg-gold-bright/60' : 'bg-gold/45'
          }`}
        />
      </div>

      <h2
        className={`font-serif text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl ${
          dark ? 'text-canvas' : 'text-espresso'
        }`}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-3.5 max-w-xl text-base leading-7 ${
            dark ? 'text-canvas/75' : 'text-espresso-soft'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
