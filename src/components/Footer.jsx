import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { ALL_DISHES, PHONE_DISPLAY, WHATSAPP_NUMBER, formatINR } from '../data/menuData';
import { GoldDivider } from './RoyalOrnaments';

export default function Footer() {
  const chickenDishes = ALL_DISHES.filter((d) => d.protein === 'Chicken');
  const muttonDishes = ALL_DISHES.filter((d) => d.protein === 'Mutton');

  return (
    <footer className="relative z-10 border-t border-[#C9A24B]/30 bg-[#0A1128] pt-14 pb-8 text-[#F5E6C8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand + Halal Note */}
          <div className="lg:col-span-3">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/begums-logo.png"
                alt="Begum's Authentic Hyderabadi Kitchen Logo"
                className="h-12 w-auto rounded-sm object-contain"
              />
            </Link>
            <p className="font-cursive-gold mt-2 pl-1 text-[26px] leading-snug">
              Authentic Hyderabadi Kitchen
            </p>
            <p className="mt-4 max-w-[65ch] text-[16px] font-normal leading-[1.8] text-[#F5E6C8]/85">
              Preserving the royal culinary traditions of the Nizams in Bangalore. Every handi is
              cooked to order with royal spices and sealed on slow dum.
            </p>
            <p
              className="mt-4 inline-block border border-[#C9A24B]/40 bg-[#101A3A]/90 px-3 py-1.5 text-[13px] font-medium uppercase tracking-[0.2em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              ☪ 100% Halal · Slow Dum · Pre-Order Only
            </p>
          </div>

          {/* Menu Summary Two Columns (Chicken / Mutton lists with prices) */}
          <div className="lg:col-span-4">
            <h3
              className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Begum&apos;s Menu Summary
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h4
                  className="mb-2 border-b border-[#C9A24B]/20 pb-1 text-xl font-semibold text-[#F5E6C8]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  Chicken (Murgh)
                </h4>
                <ul className="space-y-2 text-[15px] font-normal text-[#F5E6C8]/85">
                  {chickenDishes.map((dish) => (
                    <li key={dish.id} className="flex items-baseline justify-between gap-2">
                      <span>{dish.name}</span>
                      <span className="font-lining-nums shrink-0 font-medium text-[#C9A24B]">{formatINR(dish.price)}/kg</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4
                  className="mb-2 border-b border-[#C9A24B]/20 pb-1 text-xl font-semibold text-[#F5E6C8]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  Mutton (Gosht)
                </h4>
                <ul className="space-y-2 text-[15px] font-normal text-[#F5E6C8]/85">
                  {muttonDishes.map((dish) => (
                    <li key={dish.id} className="flex items-baseline justify-between gap-2">
                      <span>{dish.name}</span>
                      <span className="font-lining-nums shrink-0 font-medium text-[#C9A24B]">{formatINR(dish.price)}/kg</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Contact & Days */}
          <div className="lg:col-span-2">
            <h3
              className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Contact &amp; Days
            </h3>
            <div className="space-y-2.5 text-[14px] sm:text-[15px] font-normal text-[#F5E6C8]/85">
              <p>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9A24B]">
                  Phone
                </span>
                <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} className="hover:text-[#C9A24B]">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9A24B]">
                  WhatsApp
                </span>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Assalamu Alaikum Begum's Authentic Hyderabadi Kitchen, I would like to pre-order."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#C9A24B]/50 underline-offset-4 hover:text-[#C9A24B]"
                >
                  Message us on WhatsApp
                </a>
              </p>
              <p>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9A24B]">
                  Days
                </span>
                Cooked on order only
                <br />
                <span className="text-[13px] text-[#F5E6C8]/75">
                  Pre-order · 24 hours ahead
                </span>
              </p>
            </div>
          </div>

          {/* Find Us */}
          <div className="lg:col-span-3">
            <h3
              className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Find Us
            </h3>
            <div className="flex items-start gap-2.5 text-[14px] sm:text-[15px] font-normal leading-relaxed text-[#F5E6C8]/90">
              <MapPin size={16} className="mt-1 shrink-0 text-[#C9A24B]" aria-hidden="true" />
              <p className="leading-relaxed">
                House 6/11, Grape Gardens, Behind Crystal Girls School, Near Atfaa School, Austin
                Town, Neelasandra, Bengaluru, Karnataka 560047
              </p>
            </div>
          </div>
        </div>

        <GoldDivider className="my-7" />

        <div
          className="flex flex-col items-center justify-between gap-2 text-center text-[12px] font-normal text-[#F5E6C8]/70 lg:flex-row lg:text-left"
          style={{ fontFamily: "'Jost', sans-serif" }}
        >
          <p>© Begum&apos;s Authentic Hyderabadi Kitchen</p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[#F5E6C8]/75">
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
              className="hover:text-[#C9A24B]"
            >
              {PHONE_DISPLAY}
            </a>
            <span className="text-[#C9A24B]/60">·</span>
            <span>Pre-order · 24 hrs ahead</span>
            <span className="text-[#C9A24B]/60">·</span>
            <span>
              House 6/11, Grape Gardens, Austin Town, Neelasandra, Bengaluru 560047
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
