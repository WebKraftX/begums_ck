import React, { useEffect, useRef, useState } from 'react';
import { WHATSAPP_NUMBER, formatINR } from '../data/menuData';

const MIN_KG = 0.5;
const MAX_KG = 25;
const STEP_KG = 0.5;

export function CompactDishCard({ dish, cascadeDelay = 0 }) {
  const [count, setCount] = useState(1);
  const [popKey, setPopKey] = useState(0);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const total = dish.price * count;
  const waText = `Assalamu Alaikum Begum's Authentic Hyderabadi Kitchen,\nI would like to pre-order:\n• Dish: ${dish.name}\n• Quantity: ${count} (${dish.unit.replace('/', '')})\n• Total: ${formatINR(total)}\n\nPlease confirm availability (24 hours advance pre-order).`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

  return (
    <article
      ref={cardRef}
      className={`royal-card-surface group relative flex h-full flex-col overflow-hidden rounded-sm !border-[#C9A24B]/20 !bg-transparent p-4 transition-[opacity,transform,border-color] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:!border-[#C9A24B]/55 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-[12px] opacity-0'
      }`}
    >
      {/* Gold L-shaped corner ornaments */}
      <span
        className="pointer-events-none absolute top-2 left-2 z-20 h-3 w-3 border-t border-l border-[#C9A24B]/75"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-2 bottom-2 z-20 h-3 w-3 border-r border-b border-[#C9A24B]/75"
        aria-hidden="true"
      />

      {/* Compact Double-Frame Mughal Arch Image */}
      <div className="dish-arch-outer mx-auto mb-3.5 w-full max-w-[185px] border border-[#C9A24B]/60 p-[5px]">
        <div className="dish-arch-inner relative aspect-[4/5] max-h-[210px] w-full overflow-hidden bg-[#0A1128]">
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
          />
          {dish.badge && (
            <span
              className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap border border-[#C9A24B]/75 bg-[#0A1128]/75 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B] backdrop-blur-sm"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              {dish.badge}
            </span>
          )}
        </div>
      </div>

      {/* Name + 1-line Description */}
      <h3
        className="mb-1 text-[23px] font-semibold leading-snug text-[#F5E6C8]"
        style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
      >
        {dish.name}
      </h3>
      <p
        className="mb-3 line-clamp-1 text-[14px] font-normal text-[#F5E6C8]/75"
        style={{ fontFamily: '"Jost", sans-serif' }}
        title={dish.description}
      >
        {dish.description}
      </p>

      {/* Price + Quick Add Stepper */}
      <div className="mt-auto border-t border-[#C9A24B]/25 pt-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1">
            <span
              className="font-lining-nums text-2xl font-semibold text-[#C9A24B]"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              {formatINR(total)}
            </span>
            <span
              className="text-[12px] text-[#F5E6C8]/70"
              style={{ fontFamily: '"Jost", sans-serif' }}
            >
              {count > 1 ? `(${count}×)` : dish.unit}
            </span>
          </div>

          {/* Quick Stepper */}
          <div className="flex items-center gap-2" role="group" aria-label={`Quantity for ${dish.name}`}>
            <button
              type="button"
              onClick={() => {
                setCount((c) => Math.max(1, c - 1));
                setPopKey((k) => k + 1);
              }}
              disabled={count <= 1}
              aria-label={`Decrease ${dish.name}`}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/80 text-xs text-[#C9A24B] transition-colors hover:bg-[#C9A24B] hover:text-[#0A1128] disabled:opacity-35"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              −
            </button>
            <span
              key={popKey}
              className="stepper-pop font-lining-nums min-w-[1.2rem] text-center text-base font-semibold text-[#C9A24B]"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              {count}
            </span>
            <button
              type="button"
              onClick={() => {
                setCount((c) => Math.min(20, c + 1));
                setPopKey((k) => k + 1);
              }}
              aria-label={`Increase ${dish.name}`}
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/80 text-xs text-[#C9A24B] transition-colors hover:bg-[#C9A24B] hover:text-[#0A1128]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              +
            </button>
          </div>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-reserve-draw flex h-[36px] w-full items-center justify-center rounded-sm border border-[#C9A24B]/80 bg-transparent px-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[#F5E6C8] transition-colors duration-300 hover:bg-[#C9A24B] hover:text-[#0A1128]"
          style={{ fontFamily: '"Cinzel", Georgia, serif' }}
        >
          Add · Reserve →
        </a>
      </div>
    </article>
  );
}

export default function DishCard({ dish, reverse = false }) {
  const [quantity, setQuantity] = useState(1);
  const [displayTotal, setDisplayTotal] = useState(dish.price);
  const [popKey, setPopKey] = useState(0);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);
  const prevTotalRef = useRef(dish.price);

  const targetTotal = Math.round(dish.price * quantity);
  const hasExtra = quantity >= 5;

  // Entrance observer for cascade & divider animations
  useEffect(() => {
    const el = cardRef.current;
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
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth 300ms number tween for live total price
  useEffect(() => {
    const startVal = prevTotalRef.current;
    const endVal = targetTotal;
    if (startVal === endVal) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayTotal(endVal);
      prevTotalRef.current = endVal;
      return;
    }

    const duration = 300;
    const startTime = performance.now();
    let frameId;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayTotal(Math.round(startVal + (endVal - startVal) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        prevTotalRef.current = endVal;
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [targetTotal]);

  const decreaseKg = () => {
    setQuantity((prev) => {
      const next = Math.max(MIN_KG, Number((prev - STEP_KG).toFixed(1)));
      if (next !== prev) setPopKey((k) => k + 1);
      return next;
    });
  };

  const increaseKg = () => {
    setQuantity((prev) => {
      const next = Math.min(MAX_KG, Number((prev + STEP_KG).toFixed(1)));
      if (next !== prev) setPopKey((k) => k + 1);
      return next;
    });
  };

  const waText = `Assalamu Alaikum Begum's Authentic Hyderabadi Kitchen,\nI would like to pre-order:\n• Dish: ${dish.name}\n• Quantity: ${quantity} kg${
    hasExtra ? ' (+ Complimentary ½ kg Shahi Extra)' : ''
  }\n• Total: ${formatINR(targetTotal)}\n\nPlease confirm availability (24 hours advance pre-order).`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

  return (
    <article
      ref={cardRef}
      className={`royal-card-surface group relative flex h-full flex-col overflow-hidden rounded-sm !border-[#C9A24B]/20 !bg-transparent p-4 transition-[opacity,transform,border-color] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:!border-[#C9A24B]/55 ${
        visible ? 'translate-y-0 opacity-100 is-visible' : 'translate-y-[12px] opacity-0'
      }`}
    >
      {/* Gold L-shaped corner ornaments (top-left & bottom-right) */}
      <span
        className="pointer-events-none absolute top-2 left-2 z-20 h-3.5 w-3.5 border-t border-l border-[#C9A24B]/75"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-2 bottom-2 z-20 h-3.5 w-3.5 border-r border-b border-[#C9A24B]/75"
        aria-hidden="true"
      />

      <div className="grid flex-1 grid-cols-1 items-center gap-5 md:grid-cols-12">
        {/* Left (~40%): Double-Frame Mughal Mehrab Arch Image */}
        <div
          className={`dish-cascade md:col-span-5 ${
            reverse ? 'md:order-2' : 'md:order-1'
          }`}
          style={{ '--cascade-delay': '0ms' }}
        >
          <div className="dish-arch-outer mx-auto max-w-[230px] border border-[#C9A24B]/60 p-[6px]">
            <div className="dish-arch-inner relative aspect-[4/5] max-h-[300px] w-full overflow-hidden bg-[#0A1128]">
              <img
                src={dish.image}
                alt={dish.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Right: Tight Stacked Content */}
        <div
          className={`flex h-full flex-col justify-between md:col-span-7 ${
            reverse ? 'md:order-1' : 'md:order-2'
          }`}
        >
          <div>
            {/* Badge + Dish Name Area */}
            <div
              className="dish-cascade mb-1.5 flex flex-wrap items-center gap-2"
              style={{ '--cascade-delay': '60ms' }}
            >
              {dish.badge && (
                <span
                  className="border border-[#C9A24B]/80 bg-[#0A1128]/65 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A24B] backdrop-blur-sm"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  {dish.badge}
                </span>
              )}
              <h3 className="font-dish-name w-full">{dish.name}</h3>
            </div>

            {/* Description: Jost 400, 16px, cream 80%, max 2 lines */}
            <p
              className="dish-cascade mb-2 line-clamp-2 max-w-[65ch] text-[16px] leading-[1.65] text-[#F5E6C8]/80"
              style={{
                fontFamily: '"Jost", sans-serif',
                fontWeight: 400,
                '--cascade-delay': '120ms',
              }}
            >
              {dish.description}
            </p>

            {/* Italic Story Line: 15px, gold 70% opacity, with small ✦ */}
            {dish.story && (
              <p
                className="dish-cascade mb-3 text-[15px] italic leading-[1.55] text-[#C9A24B]/70"
                style={{
                  fontFamily: '"Jost", sans-serif',
                  fontWeight: 400,
                  '--cascade-delay': '180ms',
                }}
              >
                ✦ {dish.story}
              </p>
            )}
          </div>

          <div>
            {/* Thin Gold Hairline Divider (30% opacity) with centered ✦ */}
            <div className="relative my-2.5 flex items-center justify-center" aria-hidden="true">
              <div className="card-divider-draw h-px w-full bg-[#C9A24B]/30" />
              <span className="absolute bg-[#0A1128] px-2 text-[9px] text-[#C9A24B]/80">
                ✦
              </span>
            </div>

            {/* Price Row + Quiet Serves Text */}
            <div
              className="dish-cascade mb-2.5 flex flex-wrap items-baseline justify-between gap-2"
              style={{ '--cascade-delay': '240ms' }}
            >
              <div className="flex items-baseline gap-1">
                <span
                  className="font-lining-nums gold-heading-glow text-[28px] font-semibold text-[#C9A24B]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  {formatINR(dish.price)}
                </span>
                <span
                  className="text-[13px] font-normal text-[#F5E6C8]/80"
                  style={{ fontFamily: '"Jost", sans-serif' }}
                >
                  /kg
                </span>
              </div>

              <span
                className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#C9A24B]/90"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                <span aria-hidden="true">🍲</span>
                <span>Serves 6–8 Guests</span>
              </span>
            </div>

            {/* Stepper Row + Live Total */}
            <div
              className="dish-cascade mb-2.5 flex items-center justify-between gap-3"
              style={{ '--cascade-delay': '300ms' }}
            >
              <div
                className="flex items-center gap-2.5"
                role="group"
                aria-label={`Quantity stepper for ${dish.name}`}
              >
                <button
                  type="button"
                  onClick={decreaseKg}
                  disabled={quantity <= MIN_KG}
                  aria-label={`Decrease ${dish.name} quantity`}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/80 text-xs font-semibold text-[#C9A24B] transition-colors duration-300 hover:bg-[#C9A24B] hover:text-[#0A1128] disabled:cursor-not-allowed disabled:opacity-35"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  −
                </button>

                <span
                  key={popKey}
                  className="stepper-pop font-lining-nums min-w-[3.5rem] text-center text-lg font-semibold text-[#C9A24B]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  aria-live="polite"
                >
                  {quantity} kg
                </span>

                <button
                  type="button"
                  onClick={increaseKg}
                  disabled={quantity >= MAX_KG}
                  aria-label={`Increase ${dish.name} quantity`}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#C9A24B]/80 text-xs font-semibold text-[#C9A24B] transition-colors duration-300 hover:bg-[#C9A24B] hover:text-[#0A1128] disabled:cursor-not-allowed disabled:opacity-35"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <span
                  className="font-lining-nums text-lg font-semibold text-[#C9A24B]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  {formatINR(displayTotal)}
                </span>
              </div>
            </div>

            {hasExtra && (
              <p
                className="mb-2 rounded-sm border border-[#C9A24B]/35 bg-[#C9A24B]/10 px-2 py-1 text-center text-[13px] font-normal text-[#F5E6C8]/90"
                style={{ fontFamily: '"Jost", sans-serif' }}
              >
                🎁 Complimentary ½ kg Shahi Extra, on us
              </p>
            )}

            {/* Slimmer Reserve Button (40px height) + 100% Halal note */}
            <div className="dish-cascade" style={{ '--cascade-delay': '360ms' }}>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-reserve-draw flex h-[40px] w-full items-center justify-center rounded-sm border border-[#C9A24B] bg-transparent px-4 text-[14px] font-medium uppercase tracking-[0.18em] text-[#F5E6C8] transition-colors duration-300 ease-out hover:bg-[#C9A24B] hover:text-[#0A1128]"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                Reserve This Handi →
              </a>
              <p
                className="mt-1.5 text-center text-[12px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]/85"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                100% Halal
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
