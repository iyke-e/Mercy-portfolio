import React from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight, Video } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function HeroSection() {
  return (
    <section id="top" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-12 px-5 sm:px-10 lg:flex-row lg:gap-12">
        {/* Left editorial copy */}
        <div className="w-full max-w-[640px] flex-1">
          <div className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
              {PROFILE.availability}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-espresso sm:text-5xl lg:text-[58px]">
            Stories that{' '}
            <span className="whitespace-nowrap font-serif italic text-gold">
              stop the scroll.
            </span>
            <br />
            Presence that stays.
          </h1>

          <p className="mt-5 max-w-[500px] text-base leading-7 text-espresso-soft sm:text-lg">
            Video editor &amp; social media manager crafting reels, talking-head
            stories, Canva visuals, and organic growth for modern brands.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              'Reels & Talking-Head',
              'On-Camera Comfort',
              'Writing & Hooks',
              'Canva Design',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold/25 bg-gold/8 px-3.5 py-1.5 text-xs font-medium text-espresso"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:bg-espresso/90"
            >
              Explore Selected Work
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-espresso/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-espresso transition-all hover:-translate-y-0.5 hover:border-espresso hover:bg-espresso hover:text-canvas"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right studio portrait in refined gallery frame */}
        <div className="flex w-full max-w-[395px] shrink-0 justify-center">
          <div className="relative w-full pr-3 pt-3">
            {/* Offset antique-gold editorial border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 right-0 top-0 rounded-[22px] border border-gold/55"
            />

            <div className="relative overflow-hidden rounded-[22px] bg-surface-elevated shadow-[0_20px_42px_rgba(44,38,35,0.14)]">
              <div className="relative h-[460px] w-full sm:h-[540px]">
                <Image
                  src="/images/nifemi.jpeg"
                  alt="Portrait of Mercy Bosede Joseph"
                  fill
                  priority
                  className="object-cover object-[center_14%]"
                  sizes="395px"
                />
              </div>

              <div className="flex items-center justify-between gap-2 bg-surface-elevated px-4 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-semibold leading-tight text-espresso">
                    {PROFILE.shortName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-espresso-muted">
                    Benin City, Nigeria
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold/10 px-3 py-1.5 text-[11px] font-semibold text-gold">
                  <Video className="h-3.5 w-3.5 shrink-0" />
                  On-Camera Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
