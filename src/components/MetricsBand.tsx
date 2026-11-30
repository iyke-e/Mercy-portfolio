import React from 'react';
import { IMPACT_METRICS } from '@/data/portfolio';

export function MetricsBand() {
  return (
    <section className="border-y border-espresso/10 bg-surface py-14 sm:py-16">
      <div className="mx-auto grid max-w-[1140px] grid-cols-2 gap-y-8 px-5 sm:px-10 lg:grid-cols-4">
        {IMPACT_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`px-3 sm:px-5 ${
              idx < IMPACT_METRICS.length - 1
                ? 'lg:border-r lg:border-espresso/10'
                : ''
            }`}
          >
            <p className="font-serif text-4xl font-semibold leading-none tracking-tight text-espresso sm:text-5xl">
              {metric.value}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              {metric.label}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-espresso-muted sm:text-[13px]">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
