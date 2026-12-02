import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GoldDivider, RevealBlock, SectionHeading } from '../components/RoyalOrnaments';

export default function LegacyPage() {
  const [ch1Expanded, setCh1Expanded] = useState(false);
  const [ch3Expanded, setCh3Expanded] = useState(false);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-20">
      <header className="mb-10 sm:mb-16 text-center">
        <p className="font-caps-gold mb-3 text-[11px] sm:text-[13px] tracking-[0.18em] sm:tracking-[0.28em] font-semibold">
          ✦ NIZAMI CULINARY HERITAGE ✦
        </p>
        <h1 className="font-display-gold gold-heading-glow text-[32px] sm:text-[48px]">
          Our Legacy
        </h1>
        <p
          className="mx-auto mt-3 sm:mt-4 max-w-[90%] sm:max-w-[65ch] text-[14px] sm:text-xl font-normal text-[#F5E6C8]/85"
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        >
          Heirloom recipes preserved from the royal kitchens of Hyderabad
        </p>
      </header>

      <div className="space-y-10 sm:space-y-16">
        {/* Story Block 1: Nizami-Era Origins */}
        <RevealBlock>
          <div className="royal-card-surface grid grid-cols-1 items-center gap-6 sm:gap-10 rounded-sm p-4 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-caps-gold mb-2 sm:mb-3 text-[11px] sm:text-[13px] tracking-[0.18em] sm:tracking-[0.28em] font-semibold">
                THE NIZAMI COURT
              </p>
              <h2
                className="mb-3 sm:mb-4 text-[26px] font-semibold text-[#F5E6C8] sm:text-[38px]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                Tehzeeb, Patience &amp; Royal Dastarkhwan
              </h2>
              <div className={ch1Expanded ? '' : 'line-clamp-3 sm:line-clamp-none'}>
                <p className="royal-dropcap mb-[1em] sm:mb-[1.2em] max-w-[65ch] text-[14px] sm:text-[17px] font-normal leading-[1.6] sm:leading-[1.8] text-[#F5E6C8]/90">
                  In the courts of the Asaf Jahi Nizams, hospitality was never hurried. Dishes were
                  conceived for gatherings where families broke bread together over steaming copper
                  handis. Begum&apos;s Authentic Hyderabadi Kitchen carries forward those exact family
                  heirloom proportions — uncompromised, unhurried, and cooked strictly by pre-order.
                </p>
                <p className="mb-[1em] sm:mb-[1.2em] max-w-[65ch] text-[14px] sm:text-[17px] font-normal leading-[1.6] sm:leading-[1.8] text-[#F5E6C8]/90">
                  Each order requires a 24-hour reservation window so our kitchen can source fresh
                  cuts, dry-roast whole spices to order, and allow marinades to rest overnight.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCh1Expanded((v) => !v)}
                className="mt-1 inline-block text-[13px] font-medium text-[#C9A24B] sm:hidden"
              >
                {ch1Expanded ? 'Show less' : 'Read more'}
              </button>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-sm border border-[#C9A24B]/30">
                <img
                  src="/images/charminar-dusk.jpg"
                  alt="Charminar in Hyderabad illuminated at dusk"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </RevealBlock>

        <GoldDivider className="mx-auto max-w-2xl" />

        {/* Story Block 3: Slow Dum & 100% Halal Promise */}
        <RevealBlock delay={200}>
          <SectionHeading
            flourish="Nizami Wada"
            label="SLOW DUM · 100% HALAL PROMISE"
          />
          <div className="royal-card-surface grid grid-cols-1 items-center gap-6 sm:gap-10 rounded-sm p-4 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className={ch3Expanded ? '' : 'line-clamp-3 sm:line-clamp-none'}>
                <p className="royal-dropcap mb-[1em] sm:mb-[1.2em] max-w-[65ch] text-[14px] sm:text-[17px] font-normal leading-[1.6] sm:leading-[1.8] text-[#F5E6C8]/90">
                  We cook with time-honoured Hyderabadi techniques — never artificial essence, and
                  never shortcuts. Every poultry and mutton cut is 100% Halal certified, selected to
                  order for your reserved kilogram handi.
                </p>
                <p className="mb-[1em] sm:mb-[1.2em] max-w-[65ch] text-[14px] sm:text-[17px] font-normal leading-[1.6] sm:leading-[1.8] text-[#F5E6C8]/90">
                  Whether you are hosting an intimate 6-guest family dinner or a 60-guest royal
                  daawat, every handi arrives sealed and piping hot.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCh3Expanded((v) => !v)}
                className="mb-4 mt-1 inline-block text-[13px] font-medium text-[#C9A24B] sm:hidden"
              >
                {ch3Expanded ? 'Show less' : 'Read more'}
              </button>
              <Link
                to="/menu"
                className="inline-block rounded-sm border border-[#C9A24B] bg-[#C9A24B] px-5 py-2.5 sm:px-7 sm:py-3 text-[13px] sm:text-[14px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#0A1128] transition-colors duration-300 hover:bg-transparent hover:text-[#F5E6C8]"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                Explore the Royal Menu →
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-video overflow-hidden rounded-sm border border-[#C9A24B]/30">
                <img
                  src="/images/banquet-legacy.jpg"
                  alt="Candlelit Hyderabadi banquet dastarkhwan"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </div>
  );
}
