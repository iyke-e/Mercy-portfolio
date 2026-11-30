'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { getWhatsAppUrl, PROFILE } from '@/data/portfolio';
import { copyToClipboard } from '@/utils/copyToClipboard';
import { BrandLogo } from './BrandLogo';

type CopyTarget = 'email' | 'phone' | null;

export function ContactFooter() {
  const [copied, setCopied] = useState<CopyTarget>(null);

  const handleCopy = async (target: Exclude<CopyTarget, null>, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(target);
      setTimeout(() => {
        setCopied((prev) => (prev === target ? null : prev));
      }, 2200);
    }
  };

  return (
    <footer id="contact" className="pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-gold-bright/25 bg-gradient-to-br from-espresso via-[#231D1A] to-[#1B1613] p-10 text-canvas sm:p-16">
          {/* Oversized editorial illustration clipped cleanly along the right edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-1/2 h-[340px] w-[340px] -translate-y-1/2 select-none mix-blend-lighten sm:-right-12 sm:h-[440px] sm:w-[440px]"
          >
            <Image
              src="/images/illustrations/growth-spark.jpg"
              alt=""
              fill
              className="object-contain opacity-45 sm:opacity-60"
              sizes="440px"
            />
          </div>

          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-gold-bright/60" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                Contact
              </span>
              <span className="h-px w-7 bg-gold-bright/60" />
            </div>

            <h2 className="max-w-xl font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-canvas sm:text-5xl">
              Ready to build a feed{' '}
              <span className="font-serif italic text-gold-light">
                people remember?
              </span>
            </h2>

            <p className="mt-3 max-w-md text-base leading-7 text-canvas/75">
              Share your brand and goals — let&apos;s plan your next 30 days.
            </p>
          </div>

          {/* Primary WhatsApp + Click-to-Copy Email & Phone */}
          <div className="relative z-10 mt-8 flex flex-wrap gap-3.5">
            <a
              href={getWhatsAppUrl(
                'Hi Mercy, I came across your portfolio and would love to discuss working together.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold-light px-6 py-3.5 text-sm font-semibold text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-light/90"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => handleCopy('email', PROFILE.email)}
              aria-label="Click to copy email address"
              className={`group inline-flex cursor-pointer items-center gap-2.5 rounded-full border py-3 pl-5 pr-3.5 text-sm font-semibold text-canvas transition-all ${
                copied === 'email'
                  ? 'border-gold-bright bg-gold-bright/15'
                  : 'border-canvas/20 bg-canvas/4 hover:border-gold-bright/60 hover:bg-canvas/8'
              }`}
            >
              {copied === 'email' ? (
                <CheckCircle2 className="h-4 w-4 text-gold-light" />
              ) : (
                <Mail className="h-4 w-4 text-canvas/85" />
              )}
              <span>{PROFILE.email}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-bright/20 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                {copied === 'email' ? (
                  <>
                    <Check className="h-3 w-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy('phone', PROFILE.phone)}
              aria-label="Click to copy phone number"
              className={`group inline-flex cursor-pointer items-center gap-2.5 rounded-full border py-3 pl-5 pr-3.5 text-sm font-semibold text-canvas transition-all ${
                copied === 'phone'
                  ? 'border-gold-bright bg-gold-bright/15'
                  : 'border-canvas/20 bg-canvas/4 hover:border-gold-bright/60 hover:bg-canvas/8'
              }`}
            >
              {copied === 'phone' ? (
                <CheckCircle2 className="h-4 w-4 text-gold-light" />
              ) : (
                <Phone className="h-4 w-4 text-canvas/85" />
              )}
              <span>{PROFILE.phone}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-bright/20 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                {copied === 'phone' ? (
                  <>
                    <Check className="h-3 w-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Social & Video Drive row */}
          <div className="relative z-10 mt-8 flex flex-wrap gap-x-8 gap-y-3 pt-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-85"
              >
                <span className="text-canvas/55">{social.label}</span>
                <span className="font-semibold text-canvas">{social.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold-bright transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}

            <a
              href={PROFILE.videoSamplesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-85"
            >
              <span className="text-canvas/55">Video Drive</span>
              <span className="font-semibold text-canvas">Sample Edits</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-gold-bright transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Minimal copyright bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/12 pt-5 text-[13px] text-espresso-muted">
          <div className="flex items-center gap-2.5">
            <BrandLogo size={24} variant="dark" />
            <span>© 2026 {PROFILE.fullName}</span>
          </div>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
