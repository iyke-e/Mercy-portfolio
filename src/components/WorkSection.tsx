import React from 'react';
import { CASE_STUDIES } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';

export function WorkSection() {
  return (
    <section id="work" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-10">
        <SectionHeader
          label="Selected Work"
          title="Brands & productions."
        />

        <div className="border-b border-espresso/12">
          {CASE_STUDIES.map((study, idx) => (
            <article
              key={study.id}
              className={`grid grid-cols-1 gap-7 border-t py-11 lg:grid-cols-12 lg:items-center lg:gap-10 ${
                idx === 0 ? 'border-espresso/25' : 'border-espresso/12'
              }`}
            >
              {/* Left client metadata */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/35 bg-espresso font-serif text-lg font-semibold tracking-wider text-gold-light">
                    {study.monogram}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold leading-tight text-espresso">
                      {study.client}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-espresso-muted">
                      {study.role} · {study.period}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {study.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-espresso/10 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-espresso-soft"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right crisp takeaway + metrics */}
              <div className="lg:col-span-8">
                <p className="text-[15px] leading-6 text-espresso-soft">
                  {study.brief}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-9 gap-y-3">
                  {study.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-serif text-3xl font-semibold leading-none text-espresso">
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs font-medium tracking-wide text-gold">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
