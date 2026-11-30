import React from 'react';
import {
  Award,
  Palette,
  PenTool,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';
import { CAPABILITIES, CapabilityItem } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';

function CapabilityIcon({ name }: { name: CapabilityItem['icon'] }) {
  const cls = 'h-5 w-5 text-gold';
  switch (name) {
    case 'videocam-outline':
      return <Video className={cls} />;
    case 'sparkles-outline':
      return <Sparkles className={cls} />;
    case 'create-outline':
      return <PenTool className={cls} />;
    case 'color-palette-outline':
      return <Palette className={cls} />;
    case 'trending-up-outline':
      return <TrendingUp className={cls} />;
    case 'ribbon-outline':
      return <Award className={cls} />;
  }
}

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-10">
        <SectionHeader
          label="Capabilities"
          title="Everything a modern feed needs."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.id}
              className="flex flex-col justify-between rounded-[22px] border border-espresso/10 bg-surface-elevated p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-[0_14px_32px_rgba(27,22,19,0.06)] sm:p-9"
            >
              <div>
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
                  <CapabilityIcon name={cap.icon} />
                </div>

                <h3 className="font-serif text-2xl font-semibold leading-tight text-espresso">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-espresso-soft">
                  {cap.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {cap.highlights.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-espresso-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
