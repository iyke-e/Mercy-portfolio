'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CONTENT_FORMATS, FormatCategory, PROFILE } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: FormatCategory[] = [
  'All',
  'On-Camera & Reels',
  'Canva Design',
  'Writing & Hooks',
];

interface VideoReelItem {
  id: string;
  tag: string;
  title: string;
  src: string;
}

const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'fit-check-reel',
    tag: 'Social Media Reel',
    title: 'Fit Check Reel',
    src: '/videos/fit-check-reel.mp4',
  },
  {
    id: 'luxury-commercial',
    tag: 'Luxury Commercial',
    title: 'Luxury Car Commercial',
    src: '/videos/luxury-commercial.mp4',
  },
  {
    id: 'event-highlight',
    tag: 'Event Highlight',
    title: 'Live Event Recap',
    src: '/videos/event-highlight.mp4',
  },
];

export function ContentCraftSection() {
  const [selected, setSelected] = useState<FormatCategory>('All');
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [modalMuted, setModalMuted] = useState(false);

  const reelScrollerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastWheelAtRef = useRef<number>(0);

  const items =
    selected === 'All'
      ? CONTENT_FORMATS
      : CONTENT_FORMATS.filter((f) => f.category === selected);

  const openModal = (idx: number) => {
    setUnmutedId(null); // Mute background grid reels while lightbox is open
    setModalMuted(false);
    setModalIndex(idx);
  };

  const closeModal = useCallback(() => {
    setModalIndex(null);
  }, []);

  const stepModal = useCallback((delta: number) => {
    setModalIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + VIDEO_REELS.length) % VIDEO_REELS.length;
    });
  }, []);

  // Keyboard navigation + body scroll lock when standalone reel modal is open
  useEffect(() => {
    if (modalIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') stepModal(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') stepModal(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalIndex, closeModal, stepModal]);

  const toggleAudio = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setUnmutedId((prev) => (prev === id ? null : id));
  };

  const handleReelScroll = () => {
    const el = reelScrollerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82;
    if (cardWidth > 0) {
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveReelIdx(Math.max(0, Math.min(VIDEO_REELS.length - 1, idx)));
    }
  };

  const scrollToReel = (index: number) => {
    const el = reelScrollerRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveReelIdx(index);
    }
  };

  // Pointer / touch swipe handlers inside standalone modal
  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (Math.abs(dx) > 45 || Math.abs(dy) > 45) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        stepModal(dx < 0 ? 1 : -1);
      } else {
        stepModal(dy < 0 ? 1 : -1);
      }
    }
  };

  // Mouse wheel / trackpad scroll navigation inside standalone modal
  const handleModalWheel = (e: React.WheelEvent) => {
    const dominant = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(dominant) < 20) return;

    const now = Date.now();
    if (now - lastWheelAtRef.current < 420) return;
    lastWheelAtRef.current = now;

    stepModal(dominant > 0 ? 1 : -1);
  };

  const activeModalReel = modalIndex !== null ? VIDEO_REELS[modalIndex] : null;

  return (
    <section
      id="craft"
      className="bg-espresso py-20 text-canvas sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            label="Content Craft"
            title="Watch the work. See the formats."
            dark
          />

          <a
            href={PROFILE.videoSamplesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light transition-opacity hover:opacity-80 sm:mb-14"
          >
            Full Archive (9 Cuts)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile TikTok-style swipeable reels · Desktop 3-column grid (click to open standalone reel) */}
        <div className="mb-14">
          <div
            ref={reelScrollerRef}
            onScroll={handleReelScroll}
            className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {VIDEO_REELS.map((reel, idx) => {
              const isUnmuted = unmutedId === reel.id && modalIndex === null;
              return (
                <div
                  key={reel.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openModal(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openModal(idx);
                    }
                  }}
                  aria-label={`Open ${reel.title} in standalone viewer`}
                  className="group relative w-[82vw] max-w-[320px] shrink-0 cursor-pointer snap-center overflow-hidden rounded-[22px] border border-canvas/15 bg-black/40 transition-transform duration-200 sm:w-auto sm:max-w-none sm:hover:-translate-y-1 sm:hover:border-gold-light/45"
                >
                  <div className="relative aspect-[9/14] w-full">
                    <video
                      src={reel.src}
                      autoPlay
                      loop
                      muted={!isUnmuted}
                      playsInline
                      preload="auto"
                      className="h-full w-full object-cover"
                    />

                    {/* Subtle top/bottom gradient for legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                    />

                    {/* Category pill + subtle expand hint on desktop hover */}
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-canvas/20 bg-espresso/75 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur-sm">
                      {reel.tag}
                    </span>

                    <span className="pointer-events-none absolute right-3.5 top-3.5 hidden h-8 w-8 items-center justify-center rounded-full border border-canvas/20 bg-espresso/70 text-canvas/85 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 sm:flex">
                      <Expand className="h-3.5 w-3.5" />
                    </span>

                    {/* Bottom title + mute toggle */}
                    <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
                      <p className="font-serif text-xl font-semibold leading-tight text-canvas">
                        {reel.title}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => toggleAudio(e, reel.id)}
                        aria-label={isUnmuted ? 'Mute video' : 'Unmute video'}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-canvas/25 bg-espresso/80 text-canvas backdrop-blur-sm transition-colors hover:border-gold-light hover:text-gold-light"
                      >
                        {isUnmuted ? (
                          <Volume2 className="h-4 w-4 text-gold-light" />
                        ) : (
                          <VolumeX className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile swipe indicator dots */}
          <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
            {VIDEO_REELS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => scrollToReel(idx)}
                aria-label={`View ${reel.title}`}
                className={`h-1.5 rounded-full transition-all ${
                  activeReelIdx === idx
                    ? 'w-7 bg-gold-light'
                    : 'w-2 bg-canvas/25'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Interactive filter pills */}
        <div className="mb-7 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] transition-all ${
                  active
                    ? 'border-gold-light bg-gold-light font-semibold text-espresso'
                    : 'border-canvas/20 bg-transparent font-medium text-canvas/75 hover:border-gold-bright/60 hover:text-canvas'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Format cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[22px] border border-canvas/15 bg-white/3 p-8 transition-colors hover:border-gold-bright/35 sm:p-9"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-bright">
                    {item.tag}
                  </span>
                  <span className="rounded-full border border-canvas/15 px-3 py-1 text-[11px] font-medium text-canvas/70">
                    {item.aspectLabel}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold leading-tight text-canvas">
                  {item.title}
                </h3>

                <div className="mt-5 rounded-lg border-l-2 border-gold-bright bg-white/4 px-5 py-4">
                  <p className="font-serif text-lg italic leading-relaxed text-canvas/90">
                    {item.hookExample}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
                {item.deliverables.map((del) => (
                  <span
                    key={del}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-canvas/85"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-bright" />
                    {del}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Standalone centered swipeable Reel Lightbox */}
      {activeModalReel && modalIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalReel.title}
          onClick={closeModal}
          onWheel={handleModalWheel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close reel viewer"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-canvas/20 bg-espresso/80 text-canvas transition-colors hover:border-gold-light hover:text-gold-light"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous reel arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepModal(-1);
            }}
            aria-label="Previous reel"
            className="mr-4 hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-canvas/20 bg-espresso/75 text-canvas transition-all hover:border-gold-light hover:text-gold-light sm:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Centered standalone swipeable vertical reel */}
          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative aspect-[9/16] h-[84vh] max-h-[760px] max-w-[92vw] cursor-grab overflow-hidden rounded-3xl border border-gold-light/30 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.65)] active:cursor-grabbing"
          >
            {/* Top progress bars */}
            <div className="absolute inset-x-4 top-3.5 z-10 flex gap-1.5">
              {VIDEO_REELS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setModalIndex(i)}
                  aria-label={`Jump to ${r.title}`}
                  className={`h-1 flex-1 cursor-pointer rounded-full transition-all ${
                    i === modalIndex ? 'bg-gold-light' : 'bg-canvas/30'
                  }`}
                />
              ))}
            </div>

            <video
              key={activeModalReel.id}
              src={activeModalReel.src}
              autoPlay
              loop
              muted={modalMuted}
              playsInline
              className="h-full w-full object-cover"
            />

            {/* Top/bottom gradients */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/65 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
            />

            {/* Category pill */}
            <span className="absolute left-4 top-8 rounded-full border border-canvas/20 bg-espresso/75 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur-sm">
              {activeModalReel.tag}
            </span>

            {/* Bottom info + audio control */}
            <div className="absolute inset-x-4 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="font-serif text-2xl font-semibold leading-tight text-canvas">
                  {activeModalReel.title}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-canvas/65">
                  Scroll, swipe or use arrows · {modalIndex + 1} / {VIDEO_REELS.length}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalMuted((prev) => !prev)}
                aria-label={modalMuted ? 'Unmute video' : 'Mute video'}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-canvas/25 bg-espresso/80 text-canvas backdrop-blur-sm transition-colors hover:border-gold-light hover:text-gold-light"
              >
                {modalMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4 text-gold-light" />
                )}
              </button>
            </div>
          </div>

          {/* Next reel arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepModal(1);
            }}
            aria-label="Next reel"
            className="ml-4 hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-canvas/20 bg-espresso/75 text-canvas transition-all hover:border-gold-light hover:text-gold-light sm:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
