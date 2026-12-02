import React, { useEffect, useId, useRef, useState } from 'react';
import { WHATSAPP_NUMBER, formatINR } from '../data/menuData';

const ARCH_CLIP_PATH_D =
  'M 0.03,1 L 0.03,0.40 C 0.03,0.28 0.10,0.21 0.18,0.20 C 0.22,0.12 0.30,0.08 0.37,0.10 C 0.42,0.04 0.50,0.015 0.50,0.015 C 0.50,0.015 0.58,0.04 0.63,0.10 C 0.70,0.08 0.78,0.12 0.82,0.20 C 0.90,0.21 0.97,0.28 0.97,0.40 L 0.97,1 Z';

const ARCH_STROKE_PATH_D =
  'M 3,100 L 3,40 C 3,28 10,21 18,20 C 22,12 30,8 37,10 C 42,4 50,1.5 50,1.5 C 50,1.5 58,4 63,10 C 70,8 78,12 82,20 C 90,21 97,28 97,40 L 97,100 Z';

export default function MenuDishCard({ dish, colIndex = 0 }) {
  const [count, setCount] = useState(1);
  const [popKey, setPopKey] = useState(0);
  const [rippleKey, setRippleKey] = useState(0);
  const [addRippleKey, setAddRippleKey] = useState(0);
  const [clickFlashKey, setClickFlashKey] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);
  const flashTimerRef = useRef(null);
  const uid = useId().replace(/:/g, '');
  const clipId = `mughalArch-${uid}`;
  const gradId = `mughalGrad-${uid}`;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const id = setTimeout(() => setVisible(true), 0);
      return () => clearTimeout(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, []);

  const triggerClickGlow = () => {
    setClickFlashKey((k) => k + 1);
    setIsFlashing(true);
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    flashTimerRef.current = setTimeout(() => setIsFlashing(false), 250);
  };

  const total = dish.price * count;
  const waUnit = dish.unit ? ` (${dish.unit.replace('/', '')})` : '×';
  const waText = `Assalamu Alaikum Begum's Authentic Hyderabadi Kitchen,\nI would like to pre-order:\n• Dish: ${dish.name}\n• Quantity: ${count}${waUnit}\n• Total: ${formatINR(total)}\n\nPlease confirm availability (24 hours advance pre-order).`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

  return (
    <article
      ref={cardRef}
      onClick={triggerClickGlow}
      className={`group/card relative flex h-full cursor-pointer flex-col overflow-hidden bg-transparent p-3 sm:p-6 lg:p-7 transition-all duration-500 ease-out hover:-translate-y-1.5 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
      style={{
        transitionDelay: visible ? `${colIndex * 90}ms` : '0ms',
        boxShadow: isFlashing ? '0 0 25px rgba(201,162,75,0.5)' : undefined,
        clipPath:
          'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)',
      }}
    >
      {/* Slim 1px gold 20% cut-corner card border (brightens to 60% on hover, 100% on click flash) */}
      <svg
        viewBox="0 0 380 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full transition-all duration-300 group-hover/card:drop-shadow-[0_0_12px_rgba(201,162,75,0.28)]"
        aria-hidden="true"
      >
        <polygon
          points="10,0.5 370,0.5 379.5,10 379.5,590 370,599.5 10,599.5 0.5,590 0.5,10"
          fill="none"
          stroke={isFlashing ? '#E8C87A' : '#C9A24B'}
          strokeOpacity={isFlashing ? '1' : '0.2'}
          strokeWidth={isFlashing ? '1.6' : '1'}
          vectorEffect="non-scaling-stroke"
          className="transition-all duration-250 group-hover/card:stroke-opacity-60"
        />
        {/* One-time gold line trace on hover */}
        <polygon
          points="10,0.5 370,0.5 379.5,10 379.5,590 370,599.5 10,599.5 0.5,590 0.5,10"
          fill="none"
          stroke="#E8C87A"
          strokeOpacity="0.85"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          className="menu-card-border-trace"
        />
      </svg>

      {/* Blueprint-style gold corner tick marks */}
      <span
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#C9A24B]/55 transition-colors duration-300 group-hover/card:border-[#E8C87A]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#C9A24B]/55 transition-colors duration-300 group-hover/card:border-[#E8C87A]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#C9A24B]/55 transition-colors duration-300 group-hover/card:border-[#E8C87A]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#C9A24B]/55 transition-colors duration-300 group-hover/card:border-[#E8C87A]"
        aria-hidden="true"
      />

      {/* Cusped Mughal Arch Image Top (compact 130px mobile, 320px desktop) */}
      <div className="relative mx-auto mt-1 mb-3.5 sm:mt-2 sm:mb-7 h-[130px] w-full max-w-[110px] sm:h-[260px] sm:max-w-[216px] lg:h-[320px] lg:max-w-[264px] shrink-0">
        {/* Top apex gold finial accent */}
        <span
          className="pointer-events-none absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 text-[12px] text-[#C9A24B] transition-transform duration-500 group-hover/card:scale-125"
          aria-hidden="true"
        >
          ✦
        </span>

        {/* Second offset outline 8px outside at 35% opacity */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-[8px] h-[calc(100%+16px)] w-[calc(100%+16px)] overflow-visible transition-all duration-500 group-hover/card:drop-shadow-[0_0_10px_rgba(201,162,75,0.4)]"
          aria-hidden="true"
        >
          <path
            d={ARCH_STROKE_PATH_D}
            fill="none"
            stroke="#C9A24B"
            strokeOpacity="0.35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Expanding arch ripple pulse on click */}
        {clickFlashKey > 0 && (
          <svg
            key={`arch-ripple-${clickFlashKey}`}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="menu-arch-click-ripple pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              d={ARCH_STROKE_PATH_D}
              fill="none"
              stroke="#E8C87A"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}

        {/* SVG clipPath definition */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={ARCH_CLIP_PATH_D} />
            </clipPath>
          </defs>
        </svg>

        {/* Clipped Vivid Dish Image with 12s Ken Burns + 1.08 hover zoom */}
        <div
          className="relative h-full w-full overflow-hidden bg-[#070c1c]"
          style={{ clipPath: `url(#${clipId})` }}
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover/card:scale-[1.08]">
            <img
              src={dish.image}
              alt={dish.name}
              loading="lazy"
              className="menu-arch-ken-burns h-full w-full object-cover"
              style={{ filter: 'brightness(1.08) saturate(1.15)' }}
            />
          </div>

          {/* Faint 5% gold crescent-arch shadow overlay at arch top */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(201,162,75,0.05) 0%, transparent 75%)',
            }}
            aria-hidden="true"
          />

          {/* Faint 20% bottom-only gradient */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#070c1c]/20 to-transparent"
            aria-hidden="true"
          />

          {/* Soft diagonal gold light sweep once on hover */}
          <div
            className="arch-sheen-sweep pointer-events-none absolute -inset-y-10 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#F5E6C8]/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Exact 1.5px gold gradient stroke tracing cusped arch */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-all duration-500 group-hover/card:drop-shadow-[0_0_12px_rgba(232,200,122,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C9A24B" />
              <stop offset="50%" stopColor="#E8C87A" />
              <stop offset="100%" stopColor="#C9A24B" />
            </linearGradient>
          </defs>
          <path
            d={ARCH_STROKE_PATH_D}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={isFlashing ? '2.2' : '1.5'}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Centered gold-outlined badge pill overlapping arch bottom edge — cursive gold */}
        {dish.badge && (
          <span
            className="absolute -bottom-2.5 sm:-bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#C9A24B]/80 bg-[#0A1128]/95 px-3 py-0.5 sm:px-4 shadow-[0_4px_12px_rgba(7,12,28,0.9)]"
          >
            <span className="font-cursive-gold text-[15px] sm:text-[18px] leading-[1.15] pr-0.5">
              {dish.badge}
            </span>
          </span>
        )}
      </div>

      {/* Dish Name: Cormorant 600 — 15px 2-line clamp on mobile, 30px desktop */}
      <div className="mb-1.5 sm:mb-2.5 flex min-h-[38px] sm:min-h-[72px] items-start justify-center">
        <h3
          className="font-cormorant relative inline-block pb-0.5 sm:pb-1 line-clamp-2 sm:line-clamp-none text-center text-[15px] sm:text-[26px] lg:text-[30px] font-semibold leading-[1.2] text-[#F5E6C8]"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {dish.name}
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#C9A24B] via-[#E8C87A] to-[#C9A24B] transition-transform duration-300 ease-out group-hover/card:scale-x-100"
            aria-hidden="true"
          />
        </h3>
      </div>

      {/* Description: hidden on mobile for compact 2-col fit, 17px 2-line on desktop */}
      <p
        className="hidden sm:block font-jost mb-3 min-h-[48px] line-clamp-2 text-center text-[16px] lg:text-[17px] font-light leading-[1.4] text-[#F5E6C8]/65"
        style={{ fontFamily: "'Jost', sans-serif" }}
        title={dish.description}
      >
        {dish.description}
      </p>

      {/* Serves 6–8 note */}
      <p
        className="font-cinzel mb-2 sm:mb-4 text-center text-[11px] sm:text-[13px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-[#C9A24B]/80"
        style={{ fontFamily: "'Cinzel', Georgia, serif" }}
      >
        Serves 6–8 guests
      </p>

      {/* Price Row + Full-Width Ghost Gold Button pinned to bottom */}
      <div className="mt-auto border-t border-[#C9A24B]/20 pt-2.5 sm:pt-4">
        <div className="mb-2.5 sm:mb-4 flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          {/* Gold price 14px mobile / 28px desktop + optional unit */}
          <div
            key={popKey}
            className={`flex items-baseline gap-0.5 sm:gap-1 ${popKey > 0 ? 'price-pulse-once' : ''}`}
          >
            <span
              className="font-cinzel font-lining-nums text-[14px] sm:text-[24px] lg:text-[28px] font-semibold text-[#C9A24B]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {formatINR(total)}
            </span>
            {(count > 1 || dish.unit) && (
              <span
                className="font-cinzel text-[9.5px] sm:text-[14px] tracking-[0.04em] sm:tracking-[0.08em] text-[#F5E6C8]/75"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                {count > 1 ? `(${count}×)` : dish.unit}
              </span>
            )}
          </div>

          {/* Stepper: 26px circles on mobile (gap 6px), 40px on desktop */}
          <div
            className="flex items-center gap-1.5 sm:gap-3"
            role="group"
            aria-label={`Quantity for ${dish.name}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setCount((c) => Math.max(1, c - 1));
                setPopKey((k) => k + 1);
                triggerClickGlow();
              }}
              disabled={count <= 1}
              aria-label={`Decrease ${dish.name}`}
              className="font-cinzel flex h-[26px] w-[26px] sm:h-10 sm:w-10 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/75 text-xs sm:text-base text-[#C9A24B] transition-colors duration-300 hover:bg-[#C9A24B] hover:text-[#0A1128] disabled:cursor-not-allowed disabled:opacity-35"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              −
            </button>
            <span
              className="font-cinzel font-lining-nums min-w-[14px] sm:min-w-[22px] text-center text-[13px] sm:text-[18px] font-semibold text-[#F5E6C8]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {count}
            </span>
            <button
              type="button"
              onClick={() => {
                setCount((c) => Math.min(20, c + 1));
                setPopKey((k) => k + 1);
                setRippleKey((k) => k + 1);
                triggerClickGlow();
              }}
              aria-label={`Increase ${dish.name}`}
              className="font-cinzel relative flex h-[26px] w-[26px] sm:h-10 sm:w-10 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/75 text-xs sm:text-base text-[#C9A24B] transition-colors duration-300 hover:bg-[#C9A24B] hover:text-[#0A1128]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {rippleKey > 0 && (
                <span
                  key={rippleKey}
                  className="stepper-ripple-ring pointer-events-none absolute inset-0 rounded-full bg-[#C9A24B]/55"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">+</span>
            </button>
          </div>
        </div>

        {/* Full-width ADD button: 11px mobile, 8px x 10px compact padding */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            setAddRippleKey((k) => k + 1);
            triggerClickGlow();
          }}
          className="group/btn font-cinzel relative flex w-full items-center justify-center overflow-hidden rounded-[2px] border border-[#C9A24B]/65 bg-transparent px-2.5 py-2 sm:px-4 sm:py-3 text-[11px] sm:text-[14px] lg:text-[15px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.25em] whitespace-nowrap text-[#C9A24B] transition-colors duration-300 hover:border-[#C9A24B] hover:text-[#0A1128]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          <span
            className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#C9A24B] transition-transform duration-300 ease-out group-hover/btn:scale-x-100"
            aria-hidden="true"
          />
          {addRippleKey > 0 && (
            <span
              key={addRippleKey}
              className="stepper-ripple-ring pointer-events-none absolute inset-0 bg-[#F5E6C8]/35"
              aria-hidden="true"
            />
          )}
          <span className="relative z-10">ADD · RESERVE →</span>
        </a>
      </div>
    </article>
  );
}
