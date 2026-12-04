import React, { useEffect, useRef, useState } from 'react';
import RoyalCrown from './RoyalCrown';

export function RevealBlock({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`royal-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function GoldDivider({ className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`royal-divider-line h-px w-full bg-gradient-to-r from-transparent via-[#C9A24B]/70 to-transparent ${visible ? 'is-visible' : ''
        } ${className}`}
      aria-hidden="true"
    />
  );
}

export function SectionScrollDivider() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`my-10 flex items-center justify-center gap-3 px-4 ${visible ? 'is-visible' : ''
        }`}
      aria-hidden="true"
    >
      <span className="ornament-line-left h-px max-w-[140px] flex-1 bg-gradient-to-r from-transparent to-[#C9A24B]/70" />
      <RoyalCrown size={16} hoverTilt={true} className="crown-drop-enter text-[#C9A24B]" />
      <span className="ornament-line-right h-px max-w-[140px] flex-1 bg-gradient-to-l from-transparent to-[#C9A24B]/70" />
    </div>
  );
}

export function SectionHeading({ flourish, label, subtitle, bannerImage, unCroppedBanner, note }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (bannerImage && unCroppedBanner) {
    return (
      <div ref={ref} className={`mb-12 ${visible ? 'is-visible' : ''}`}>
        <div className="mb-6 text-center">
          <div
            className={`section-title-drift mb-2 flex items-center justify-center gap-4 sm:gap-5 ${
              visible ? 'is-visible' : ''
            }`}
          >
            <span className="ornament-rotate-once text-sm text-[#C9A24B]" aria-hidden="true">
              ✦
            </span>
            <span
              className="ornament-line-left h-px w-10 bg-gradient-to-r from-transparent to-[#C9A24B]/80 sm:w-20"
              aria-hidden="true"
            />
            <h2
              className={`font-flourish section-title-shimmer text-[34px] font-semibold tracking-wide sm:text-[38px] ${
                visible ? 'is-visible' : ''
              }`}
            >
              {flourish}
            </h2>
            <span
              className="ornament-line-right h-px w-10 bg-gradient-to-l from-transparent to-[#C9A24B]/80 sm:w-20"
              aria-hidden="true"
            />
            <span className="ornament-rotate-once text-sm text-[#C9A24B]" aria-hidden="true">
              ✦
            </span>
          </div>

          <p className="font-caps-gold text-[13px] font-semibold sm:text-[14px]">
            {label}
          </p>

          {subtitle && (
            <p
              className="mx-auto mt-2 max-w-[65ch] text-lg italic text-[#F5E6C8]/90 sm:text-xl"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              &ldquo;{subtitle}&rdquo;
            </p>
          )}
        </div>

        {/* Full Uncropped 16:9 Banner Image (no cutting or cropping) */}
        <div className="mx-auto w-[95%] overflow-hidden rounded-2xl border border-[#C9A24B]/45 bg-[#0A1128] shadow-[0_12px_36px_rgba(10,17,40,0.65)] sm:w-[94%]">
          <img
            src={bannerImage}
            alt={label}
            loading="lazy"
            className="block h-auto w-full object-contain"
          />
        </div>
      </div>
    );
  }

  if (bannerImage) {
    return (
      <div ref={ref} className={`mb-12 ${visible ? 'is-visible' : ''}`}>
        {/* Full-Width Royal Header Band with Thin Gold Arch Outline at Top Edge */}
        <div className="relative overflow-hidden rounded-t-[120px] rounded-b-sm border border-[#C9A24B]/45 bg-[#0A1128] shadow-[0_12px_36px_rgba(10,17,40,0.65)] sm:rounded-t-[180px]">
          {/* Wide Banner Image behind Navy 70% Overlay */}
          <img
            src={bannerImage}
            alt={label}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#0A1128]/70 backdrop-blur-[1px]"
            aria-hidden="true"
          />

          {/* Thin Gold Arch Inner Hairline */}
          <div
            className="pointer-events-none absolute inset-2 rounded-t-[112px] rounded-b-sm border border-[#C9A24B]/25 sm:rounded-t-[172px]"
            aria-hidden="true"
          />

          <div className="relative z-10 px-6 py-8 text-center sm:px-10 sm:py-10">
            <div
              className={`section-title-drift mb-2 flex items-center justify-center gap-4 sm:gap-5 ${visible ? 'is-visible' : ''
                }`}
            >
              <span className="ornament-rotate-once text-sm text-[#C9A24B]" aria-hidden="true">
                ✦
              </span>
              <span
                className="ornament-line-left h-px w-10 bg-gradient-to-r from-transparent to-[#C9A24B]/80 sm:w-20"
                aria-hidden="true"
              />
              <h2
                className={`font-flourish section-title-shimmer text-[34px] font-semibold tracking-wide sm:text-[38px] ${visible ? 'is-visible' : ''
                  }`}
              >
                {flourish}
              </h2>
              <span
                className="ornament-line-right h-px w-10 bg-gradient-to-l from-transparent to-[#C9A24B]/80 sm:w-20"
                aria-hidden="true"
              />
              <span className="ornament-rotate-once text-sm text-[#C9A24B]" aria-hidden="true">
                ✦
              </span>
            </div>

            <p className="font-caps-gold text-[13px] font-semibold sm:text-[14px]">
              {label}
            </p>

            {subtitle && (
              <p
                className="mx-auto mt-3 max-w-[65ch] text-lg italic text-[#F5E6C8]/90 sm:text-xl"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                &ldquo;{subtitle}&rdquo;
              </p>
            )}

            {note && (
              <p
                className="mx-auto mt-4 inline-block rounded-sm border border-[#C9A24B]/40 bg-[#0A1128]/70 px-4 py-1.5 text-[13px] font-medium tracking-[0.16em] text-[#C9A24B] sm:text-sm"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                {note}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={`mb-10 text-center ${visible ? 'is-visible' : ''}`}>
      <div
        className={`section-title-slide mb-3 flex items-center justify-center gap-4 sm:gap-6 ${visible ? 'is-visible' : ''
          }`}
      >
        <span
          className="ornament-line-left h-px w-10 bg-gradient-to-r from-transparent to-[#C9A24B]/70 sm:w-20"
          aria-hidden="true"
        />
        <h2
          className={`font-flourish section-title-shimmer text-[34px] font-semibold tracking-wide sm:text-[38px] ${visible ? 'is-visible' : ''
            }`}
        >
          {flourish}
        </h2>
        <span
          className="ornament-line-right h-px w-10 bg-gradient-to-l from-transparent to-[#C9A24B]/70 sm:w-20"
          aria-hidden="true"
        />
      </div>

      <p className="font-caps-gold text-[13px] font-semibold sm:text-[14px]">
        {label}
      </p>

      <GoldDivider className="mx-auto mt-4 max-w-md" />

      {note && (
        <p
          className="mt-4 text-sm tracking-wide text-[#C9A24B]"
          style={{ fontFamily: '"Cinzel", Georgia, serif' }}
        >
          {note}
        </p>
      )}
    </div>
  );
}
