import React from 'react';
import { PROFILE, TOOLS_AND_PLATFORMS, VALUES } from '@/data/portfolio';
import { BrandLogo } from './BrandLogo';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-y border-espresso/10 bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-stretch gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-14">
        {/* Left espresso colophon card */}
        <aside className="flex flex-col justify-between rounded-[22px] border border-gold-bright/25 bg-espresso p-9 text-canvas sm:p-10 lg:col-span-4">
          <div>
            <BrandLogo size={48} variant="light" />

            <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-bright">
              Colophon &amp; Ethos
            </p>
            <h3 className="mt-1.5 font-serif text-3xl font-semibold text-canvas">
              {PROFILE.fullName}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-6 text-canvas/70">
              {PROFILE.location}
              <br />
              {PROFILE.education}
            </p>
          </div>

          <div className="mt-9 space-y-6">
            {VALUES.map((val) => (
              <div key={val.title}>
                <p className="font-serif text-xl font-semibold text-gold-light">
                  {val.title}
                </p>
                <p className="mt-0.5 text-[13.5px] leading-5 text-canvas/72">
                  {val.detail}
                </p>
              </div>
            ))}
          </div>
        </aside>

        {/* Right story & toolkit */}
        <div className="flex flex-col justify-center lg:col-span-8">
          <SectionHeader
            label="About"
            title="Strategy, camera & edit timeline under one roof."
          />

          <p className="max-w-xl text-base leading-7 text-espresso-soft">
            I&apos;m a video editor and social media manager with a B.Sc. in
            Entrepreneurship — comfortable on camera, sharp in CapCut, Premiere Pro,
            and Canva, and dependable from content calendar to final cut.
          </p>

          <div className="mt-8">
            <p className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Platforms &amp; Toolkit
            </p>
            <div className="flex flex-wrap gap-2.5">
              {TOOLS_AND_PLATFORMS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-espresso/12 bg-surface-elevated px-3.5 py-1.5 text-[13px] font-medium text-espresso"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
