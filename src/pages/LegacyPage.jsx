import React from 'react';
import { Link } from 'react-router-dom';
import { GoldDivider, RevealBlock, SectionHeading } from '../components/RoyalOrnaments';

export default function LegacyPage() {
  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
      <header className="mb-16 text-center">
        <p className="font-caps-gold mb-3 text-[13px] font-semibold">
          ✦ NIZAMI CULINARY HERITAGE ✦
        </p>
        <h1 className="font-display-gold gold-heading-glow text-[32px] sm:text-[48px]">
          Our Legacy
        </h1>
        <p
          className="mx-auto mt-4 max-w-[65ch] text-lg font-normal text-[#F5E6C8]/85 sm:text-xl"
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        >
          Heirloom recipes preserved from the royal kitchens of Hyderabad
        </p>
      </header>

      <div className="space-y-16">
        {/* Story Block 1: Nizami-Era Origins */}
        <RevealBlock>
          <div className="royal-card-surface grid grid-cols-1 items-center gap-10 rounded-sm p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-caps-gold mb-3 text-[13px] font-semibold">
                CHAPTER I · THE NIZAMI COURT
              </p>
              <h2
                className="mb-4 text-[34px] font-semibold text-[#F5E6C8] sm:text-[38px]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                Tehzeeb, Patience &amp; Royal Dastarkhwan
              </h2>
              <p className="royal-dropcap mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
                In the courts of the Asaf Jahi Nizams, hospitality was never hurried. Dishes were
                conceived for gatherings where families broke bread together over steaming copper
                handis. Begum&apos;s Authentic Hyderabadi Kitchen carries forward those exact family
                heirloom proportions — uncompromised, unhurried, and cooked strictly by pre-order.
              </p>
              <p className="mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
                Each order requires a 24-hour reservation window so our kitchen can source fresh
                cuts, dry-roast whole spices to order, and allow marinades to rest overnight.
              </p>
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

        {/* Story Block 2: Slow Dum Cooking */}
        <RevealBlock delay={100}>
          <div className="royal-card-surface grid grid-cols-1 items-center gap-10 rounded-sm p-6 sm:p-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-sm border border-[#C9A24B]/30">
                <img
                  src="/images/mutton-biryani.jpg"
                  alt="Slow-cooked Hyderabadi Mutton Dum Biryani in copper deg"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="font-caps-gold mb-3 text-[13px] font-semibold">
                CHAPTER II · THE ART OF DUM
              </p>
              <h2
                className="mb-4 text-[34px] font-semibold text-[#F5E6C8] sm:text-[38px]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                Sealed with Dough Over Gentle Embers
              </h2>
              <p className="royal-dropcap mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
                True Hyderabadi Dum cannot be replicated in commercial steam kettles. We layer
                two-year-aged long-grain basmati over prime marinated meat, crown it with Kashmiri
                saffron milk and golden birista onions, and seal the handi lid with wheat dough
                (purdah) so every drop of aroma circulates within.
              </p>
              <p className="mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
                When the seal is broken at your dining table, the fragrance announces the feast
                before a single spoon is lifted.
              </p>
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
          <div className="royal-card-surface grid grid-cols-1 items-center gap-10 rounded-sm p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="royal-dropcap mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
                We cook with time-honoured Hyderabadi techniques — never artificial essence, and
                never shortcuts. Every poultry and mutton cut is 100% Halal certified, selected to
                order for your reserved kilogram handi.
              </p>
              <p className="mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
                Whether you are hosting an intimate 6-guest family dinner or a 60-guest royal
                daawat, every handi arrives sealed and piping hot.
              </p>
              <Link
                to="/menu"
                className="inline-block rounded-sm border border-[#C9A24B] bg-[#C9A24B] px-7 py-3 text-[14px] font-medium uppercase tracking-[0.2em] text-[#0A1128] transition-colors duration-300 hover:bg-transparent hover:text-[#F5E6C8]"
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
