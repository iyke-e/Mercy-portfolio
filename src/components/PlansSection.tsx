import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, PLANS } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';

export function PlansSection() {
  return (
    <section id="plans" className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-10">
        <SectionHeader
          label="Engagement Plans"
          title="Simple ways to work together."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const dark = Boolean(plan.featured);
            const whatsappHref = getWhatsAppUrl(
              `Hi Mercy, I'm interested in the ${plan.name} scope for my brand. Can we discuss details?`
            );

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between gap-9 rounded-[22px] border p-9 transition-all sm:p-10 ${
                  dark
                    ? 'border-gold bg-espresso text-canvas shadow-[0_20px_40px_rgba(27,22,19,0.14)]'
                    : 'border-espresso/12 bg-surface-elevated text-espresso'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`font-serif text-3xl font-semibold ${
                        dark ? 'text-canvas' : 'text-espresso'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.badge ? (
                      <span className="rounded-full bg-gold-light px-3 py-1 text-[10.5px] font-semibold uppercase tracking-widest text-espresso">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <p
                    className={`mt-3 text-[14.5px] leading-6 ${
                      dark ? 'text-canvas/75' : 'text-espresso-soft'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-7 py-2">
                    <p
                      className={`font-serif text-2xl font-semibold ${
                        dark ? 'text-gold-light' : 'text-espresso'
                      }`}
                    >
                      Custom Quote
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        dark ? 'text-canvas/60' : 'text-espresso-muted'
                      }`}
                    >
                      {plan.pricingNote}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm leading-5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            dark ? 'text-gold-bright' : 'text-gold'
                          }`}
                        />
                        <span className={dark ? 'text-canvas/80' : 'text-espresso-soft'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[13.5px] font-semibold transition-all hover:-translate-y-0.5 ${
                    dark
                      ? 'bg-gold-light text-espresso hover:bg-gold-light/90'
                      : 'bg-espresso text-canvas hover:bg-espresso/90'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  Request This Scope
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-7 flex items-center gap-3.5 rounded-2xl border border-dashed border-espresso/25 bg-surface px-5 py-4 text-sm leading-6 text-espresso-soft">
          <MessageCircle className="h-5 w-5 shrink-0 text-gold" />
          <p>
            Open to full-time, part-time, and freelance brand retainers — all scopes are
            flexible and negotiable around your budget and content goals.
          </p>
        </div>
      </div>
    </section>
  );
}
