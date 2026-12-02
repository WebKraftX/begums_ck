import React from 'react';
import { Link } from 'react-router-dom';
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
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/begums-logo.png"
                alt="Begum's Authentic Hyderabadi Kitchen Logo"
                className="h-12 w-auto rounded-sm object-contain"
              />
            </Link>
            <p
              className="mt-2 text-[13px] font-medium uppercase tracking-[0.24em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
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
          <div className="lg:col-span-5">
            <h3
              className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Royal Menu Summary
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

          {/* Contact & Hours */}
          <div className="lg:col-span-3">
            <h3
              className="mb-4 text-[13px] font-semibold uppercase tracking-[0.3em] text-[#C9A24B]"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Contact &amp; Hours
            </h3>
            <div className="space-y-4 text-[16px] font-normal text-[#F5E6C8]/85">
              <p>
                <span className="block text-[13px] font-medium uppercase tracking-[0.2em] text-[#C9A24B]">
                  Concierge Phone
                </span>
                <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`} className="hover:text-[#C9A24B]">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <span className="block text-[13px] font-medium uppercase tracking-[0.2em] text-[#C9A24B]">
                  WhatsApp Reservations
                </span>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#C9A24B]/50 underline-offset-4 hover:text-[#C9A24B]"
                >
                  Message Royal Concierge
                </a>
              </p>
              <p>
                <span className="block text-[13px] font-medium uppercase tracking-[0.2em] text-[#C9A24B]">
                  Dispatch Hours
                </span>
                Wed – Sun · 11:30 AM – 10:30 PM
                <br />
                <span className="text-[14px] text-[#F5E6C8]/80">
                  Reserve 24 hours in advance · Bangalore
                </span>
              </p>
            </div>
          </div>
        </div>

        <GoldDivider className="my-8" />

        <p
          className="text-center text-[13px] font-medium uppercase tracking-[0.22em] text-[#F5E6C8]/70"
          style={{ fontFamily: '"Cinzel", Georgia, serif' }}
        >
          © Begum&apos;s Authentic Hyderabadi Kitchen.
        </p>
      </div>
    </footer>
  );
}
