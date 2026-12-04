import React, { useEffect, useRef, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, ThumbsUp } from 'lucide-react';
import RoyalCrown from './RoyalCrown';

const GOOGLE_SEARCH_URL =
  "https://www.google.com/search?q=Begum%27s+Authentic+Hyderabadi+Kitchen";

const GOOGLE_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Mahan Singh Sekhon',
    initial: 'M',
    avatarBg: '#7B2D3B',
    credential: 'Google Local Guide · 176 reviews · 2 weeks ago',
    leadPhrase: 'I felt like a nawab eating this.',
    body: "The nihari was excellent — deeply nourishing, with large soft pieces of mutton that fell apart effortlessly. The salan was top-notch, easily one of the best I've had in Bangalore. Every spice felt balanced and slow-simmered; will definitely be a regular.",
    editorHighlight: true,
    offsetClass: 'lg:mt-0',
  },
  {
    id: 'rev-2',
    name: 'Santosh Kumar Dhanewar',
    initial: 'S',
    avatarBg: '#1F6E6C',
    credential: 'Google Local Guide · 42 reviews · 1 month ago',
    leadPhrase: 'Freshly cooked to order — taste the care in every dish.',
    body: 'A wonderful place for authentic, homely Hyderabadi food. The flavours are rich, traditional, and genuinely homemade without feeling overly heavy.',
    editorHighlight: false,
    offsetClass: 'lg:mt-5',
  },
  {
    id: 'rev-3',
    name: 'Bipin Gajbhiye',
    initial: 'B',
    avatarBg: '#B46A28',
    credential: 'Google Local Guide · 64 reviews · 3 weeks ago',
    leadPhrase: 'Homely, aromatic, and remarkably well balanced.',
    body: 'Ordered the slow-simmered mutton paya and it was amazing — comforting, light on oil, and nicely cooked meat. Highly satisfying for a family dinner.',
    editorHighlight: false,
    offsetClass: 'lg:mt-1',
  },
  {
    id: 'rev-4',
    name: 'MD SC',
    initial: 'M',
    avatarBg: '#5D376E',
    credential: 'Google Review · Delivery 14 km away · 1 month ago',
    leadPhrase: 'Soft as butter — it just melts on the palate.',
    body: 'The parcel landed right on time exactly as committed by Mr Kumail, still piping hot. Shocked at both the generous quantity and authentic quality. This Hyderabadi kitchen is truly with a difference — zara se hutke.',
    editorHighlight: true,
    offsetClass: 'lg:mt-6',
  },
  {
    id: 'rev-5',
    name: 'Roopa R',
    initial: 'R',
    avatarBg: '#8C6239',
    credential: 'Google Review · 19 reviews · 3 weeks ago',
    leadPhrase: 'Do not think twice — just order!',
    body: 'Undoubtedly delicious dum biryani with fragrant long-grain basmati, and the hari mirch ka salan alongside it is too yum.',
    editorHighlight: false,
    offsetClass: 'lg:mt-2',
  },
  {
    id: 'rev-6',
    name: 'Amaan Siddiqui',
    initial: 'A',
    avatarBg: '#3F6346',
    credential: 'Google Local Guide · 88 reviews · 2 months ago',
    leadPhrase: 'Just like proper royal home-style biryani.',
    body: 'Authentic Hyderabadi dum flavour, never overly oily. The spices are layered gently, the meat is tender, and one handi easily feeds the whole table.',
    editorHighlight: false,
    offsetClass: 'lg:mt-5',
  },
];

function GoogleGLogo({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-label="Google"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.04 21.15 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.02c-.25-.73-.39-1.52-.39-2.32 0-.8.14-1.59.39-2.32V6.24H1.03A11.96 11.96 0 0 0 0 11.7c0 1.93.46 3.76 1.03 5.46l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.55c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.09 15.3 0 12 0 7.21 0 3.04 2.85 1.03 6.24l4 3.14c.98-2.94 3.73-5.13 6.97-5.13Z"
      />
    </svg>
  );
}

function ReviewCard({ review, index, isBreathing }) {
  const [expanded, setExpanded] = useState(false);
  const fullBody = review.body;
  const isLong = fullBody.length > 135;

  return (
    <article
      className={`group relative flex flex-col rounded-[12px] border bg-[#F7F3EA] p-4 sm:p-6 shadow-[0_12px_32px_rgba(4,7,18,0.45)] transition-all duration-500 ease-out hover:-translate-y-1 ${
        review.editorHighlight
          ? 'border-[#C9A24B]/80 ring-1 ring-[#C9A24B]/30 hover:border-[#C9A24B]'
          : 'border-[#E5DEC9] hover:border-[#C9A24B]/60'
      } ${review.offsetClass} ${isBreathing ? '-translate-y-[2px]' : ''}`}
    >
      {/* Subtle gold quote watermark in bottom-right corner */}
      <span
        className="pointer-events-none absolute right-5 bottom-3 select-none font-cormorant text-[56px] leading-none text-[#C9A24B]/[0.14]"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        aria-hidden="true"
      >
        ❝
      </span>

      {/* Optional Editor's Highlight tag */}
      {review.editorHighlight && (
        <div className="mb-3.5 flex">
          <span
            className="font-cinzel inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/60 bg-[#C9A24B]/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A5915]"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            <span aria-hidden="true">⭐</span>
            <span>Editor&apos;s Highlight</span>
          </span>
        </div>
      )}

      {/* Header row: Colored initial avatar + Name & metadata + Multicolor Google G */}
      <div className="mb-3.5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[17px] font-medium text-white shadow-sm"
            style={{
              backgroundColor: review.avatarBg,
              fontFamily: "'Jost', sans-serif",
            }}
            aria-hidden="true"
          >
            {review.initial}
          </div>
          <div className="min-w-0">
            <h3
              className="truncate text-[16px] sm:text-[17px] font-semibold leading-tight text-[#1A1D26]"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              {review.name}
            </h3>
            <p
              className="mt-1 truncate text-[11px] sm:text-[12.5px] font-normal text-[#5F6368]"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              {review.credential}
            </p>
          </div>
        </div>

        <GoogleGLogo size={20} />
      </div>

      {/* 5 Google Amber Stars (#F4A825) — sequential pop on card entrance */}
      <div
        className="mb-3 flex items-center gap-0.5"
        aria-label="5 out of 5 stars"
      >
        {[0, 1, 2, 3, 4].map((starIdx) => (
          <svg
            key={starIdx}
            viewBox="0 0 20 20"
            className="review-star-pop h-4 w-4 text-[#F4A825]"
            style={{
              '--rev-star-delay': `${180 + (index % 3) * 100 + starIdx * 70}ms`,
            }}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.12l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.5z" />
          </svg>
        ))}
      </div>

      {/* Review Text: Jost 400, dark ink on ivory */}
      <div
        className="relative z-10 flex-1 text-[13.5px] sm:text-[15.5px] font-normal leading-[1.6] sm:leading-[1.65] text-[#2D313B]"
        style={{ fontFamily: "'Jost', sans-serif" }}
      >
        <div
          className={`overflow-hidden transition-[max-height] duration-400 ease-out ${expanded || !isLong ? 'max-h-[320px]' : 'max-h-[106px]'
            }`}
        >
          <p>
            <strong className="font-semibold text-[#11131A]">
              {review.leadPhrase}
            </strong>{' '}
            {fullBody}
          </p>
        </div>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 inline-block cursor-pointer text-[13px] font-semibold text-[#8A6218] transition-colors hover:text-[#6B4A0F]"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Verified Google Review trust footer */}
      <div
        className="relative z-10 mt-4 flex items-center gap-1.5 border-t border-[#E5DEC9]/90 pt-3 text-[11px] font-medium text-[#5F6368]"
        style={{ fontFamily: "'Jost', sans-serif" }}
      >
        <GoogleGLogo size={13} />
        <span>Verified Google Review</span>
      </div>
    </article>
  );
}

export default function GoogleReviewsCarousel() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const dragStartX = useRef(null);
  const [inView, setInView] = useState(false);
  const [ratingCount, setRatingCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [breathingIdx, setBreathingIdx] = useState(0);

  const total = GOOGLE_REVIEWS.length;

  // Scroll-into-view trigger
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const id = setTimeout(() => setInView(true), 0);
      return () => clearTimeout(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Count-up animation for 4.9 rating when scrolled into view
  useEffect(() => {
    if (!inView) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const id = setTimeout(() => setRatingCount(4.9), 0);
      return () => clearTimeout(id);
    }

    const duration = 900;
    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setRatingCount(Number((4.9 * eased).toFixed(1)));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView]);

  // Auto-advance every 4.5s (pauses on hover/drag)
  useEffect(() => {
    if (isPaused || isDragging) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, isDragging, total]);

  // Idle ~8s breathing micro-lift on one card at a time
  useEffect(() => {
    const timer = setInterval(() => {
      setBreathingIdx((prev) => (prev + 2) % total);
    }, 8000);
    return () => clearInterval(timer);
  }, [total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Pointer swipe-drag support
  const handlePointerDown = (e) => {
    if (e.target.closest('button, a')) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || dragStartX.current === null) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (dragOffset < -55) {
      handleNext();
    } else if (dragOffset > 55) {
      handlePrev();
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <section
      ref={sectionRef}
      className={`relative z-10 overflow-hidden py-8 sm:py-12 ${inView ? 'is-visible' : ''}`}
      aria-label="Google Reviews"
    >
      {/* 3% scattered tiny gold stars backdrop + soft radial glow center */}
      <div
        className="reviews-star-backdrop pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[440px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08] blur-3xl"
        style={{
          background: 'radial-gradient(circle, #C9A24B 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Compact, Alive Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="relative mb-7 text-center">
          {/* Breathing soft radial gold glow behind title */}
          <div
            className="menu-header-glow-6s pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[180px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(201,162,75,0.95) 0%, transparent 70%)',
            }}
            aria-hidden="true"
          />

          {/* Live-style Google Rating Badge Row (replaces plain eyebrow) */}
          <div className="mb-3.5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#C9A24B]/30 bg-white/[0.04] px-4 py-1.5 backdrop-blur-sm">
            <span
              className="font-cormorant font-lining-nums flex items-center gap-1.5 text-[28px] font-semibold leading-none text-[#C9A24B] sm:text-[32px]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              <span
                className="crown-oct-glow text-[20px] sm:text-[22px]"
                aria-hidden="true"
              >
                ★
              </span>
              <span>{ratingCount.toFixed(1)}</span>
            </span>
            <span
              className="text-[14px] font-medium tracking-[0.04em] text-[#C9A24B] sm:text-[15px]"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              rated
            </span>
            <span
              className="text-[13px] font-normal text-[#F5E6C8]/80 sm:text-[14px]"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              based on real reviews on Google
            </span>
          </div>

          {/* Small crown divider (line — 👑 — line) that draws in */}
          <div
            className="mx-auto mb-2.5 flex max-w-[260px] items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="ornament-line-left h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A24B]/75" />
            <RoyalCrown size={15} hoverTilt={true} className="crown-drop-enter text-[#C9A24B]" />
            <span className="ornament-line-right h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A24B]/75" />
          </div>

          {/* Word-by-word blur-rise entrance + "Guests" in cursive gold */}
          <h2
            className="font-cormorant font-semibold text-[#F5E6C8]"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(28px, 5vw, 46px)',
            }}
          >
            {['Words', 'from', 'Our', 'Guests'].map((word, idx) => (
              <span
                key={word}
                className={`inline-block transition-all duration-700 ease-out ${inView
                  ? 'translate-y-0 opacity-100 blur-0'
                  : 'translate-y-5 opacity-0 blur-[6px]'
                  }`}
                style={{ transitionDelay: `${120 + idx * 90}ms` }}
              >
                {word === 'Guests' ? (
                  <span className="font-cursive-gold text-[1.18em] leading-[0.95] pr-1">
                    {word}
                  </span>
                ) : (
                  <span>{word}</span>
                )}
                {idx < 3 ? '\u00A0' : ''}
              </span>
            ))}
          </h2>

          <p
            className="mt-2 text-[14px] sm:text-[15px] font-normal text-[#F5E6C8]/75"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Based on 200+ Google reviews from real guests
          </p>

          {/* 3 Mini Stat Chips below (staggered fade-in + hover lift) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { icon: ThumbsUp, label: '98% recommend', delay: '220ms' },
              { icon: Award, label: "Local Guides' favourite", delay: '320ms' },
              { icon: RoyalCrown, label: 'Rated best biryani in the area', delay: '420ms', isCrown: true },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <span
                  key={stat.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/25 bg-white/[0.03] px-3.5 py-1 text-[12px] font-normal text-[#F5E6C8]/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A24B]/50 hover:text-[#F5E6C8] ${inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    transitionDelay: stat.delay,
                  }}
                >
                  {stat.isCrown ? (
                    <RoyalCrown size={12} className="text-[#C9A24B]" glow={false} />
                  ) : (
                    <Icon size={12} className="text-[#C9A24B]" aria-hidden="true" />
                  )}
                  <span>{stat.label}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Peeking Living Track with Swipe-Drag + Side Arrows */}
      <div
        className="relative mx-auto max-w-[1440px] px-4 sm:px-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          handlePointerUp();
        }}
      >
        {/* Left Gold Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous reviews"
          className="absolute top-1/2 left-2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/60 bg-[#0A1128]/90 text-[#C9A24B] shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0A1128] sm:left-4"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Right Gold Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next reviews"
          className="absolute top-1/2 right-2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/60 bg-[#0A1128]/90 text-[#C9A24B] shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0A1128] sm:right-4"
        >
          <ChevronRight size={18} />
        </button>

        {/* Viewport with peeking edges */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`overflow-hidden px-2 py-4 select-none sm:px-10 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
        >
          <div
            className="reviews-track-vars flex items-start gap-6"
            style={{
              transform: `translateX(calc(${activeIndex} * -1 * var(--rev-step) + ${dragOffset}px))`,
              transition: isDragging
                ? 'none'
                : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Render 2x for smooth wrap-around peeking */}
            {[...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS.slice(0, 3)].map(
              (review, idx) => (
                <div
                  key={`${review.id}-${idx}`}
                  className={`w-full shrink-0 md:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] ${idx % 2 === 0 ? 'review-card-fan-even' : 'review-card-fan-odd'
                    }`}
                  style={{ '--fan-delay': `${(idx % 4) * 120}ms` }}
                >
                  <ReviewCard
                    review={review}
                    index={idx}
                    isBreathing={idx % total === breathingIdx}
                  />
                </div>
              )
            )}
          </div>
        </div>

        {/* Stretching Gold Pill Dot Indicators */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Select review"
        >
          {GOOGLE_REVIEWS.map((rev, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={rev.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show review ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${isActive
                  ? 'w-7 bg-[#C9A24B] shadow-[0_0_10px_rgba(201,162,75,0.55)]'
                  : 'w-2 bg-[#C9A24B]/30 hover:bg-[#C9A24B]/65'
                  }`}
              />
            );
          })}
        </div>

        {/* Bottom CTA Button with hover shine sweep */}
        <div className="mt-10 text-center">
          <a
            href={GOOGLE_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-sheen font-cinzel inline-flex items-center gap-2.5 rounded-sm border border-[#C9A24B]/65 bg-transparent px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C9A24B] transition-all duration-300 hover:border-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0A1128]"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            <span aria-hidden="true">★</span>
            <span>READ ALL REVIEWS ON GOOGLE</span>
          </a>
        </div>
      </div>
    </section>
  );
}
