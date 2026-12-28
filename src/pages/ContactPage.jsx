import React from 'react';
import { Clock, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/menuData';
import { GoldDivider, RevealBlock } from '../components/RoyalOrnaments';

export default function ContactPage() {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Assalamu Alaikum Begum's Authentic Hyderabadi Kitchen, I would like to reserve a handi (24-hour pre-order)."
  )}`;

  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-20">
      <header className="mb-14 text-center">
        <p className="font-caps-gold mb-3 text-[13px] font-semibold">
          ✦ PRE-ORDER &amp; CONTACT ✦
        </p>
        <h1 className="font-display-gold gold-heading-glow text-[32px] sm:text-[48px]">
          Reserve Your Handi
        </h1>
        <p
          className="mx-auto mt-4 max-w-[65ch] text-lg font-normal text-[#F5E6C8]/85 sm:text-xl"
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        >
          Every feast is cooked fresh to order — reserve at least 24 hours ahead
        </p>
      </header>

      <RevealBlock>
        <div className="royal-card-surface rounded-sm p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Direct WhatsApp & Phone */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <p className="font-caps-gold mb-2 text-[13px] font-semibold">
                  DIRECT RESERVATIONS
                </p>
                <h2
                  className="mb-3 text-[34px] font-semibold text-[#F5E6C8]"
                  style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                >
                  Order or Get in Touch
                </h2>
                <p className="max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/85">
                  Share your preferred dishes, kilogram weights, delivery neighbourhood, and
                  preferred meal slot directly on WhatsApp.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-3 rounded-sm border border-[#C9A24B] bg-[#C9A24B] px-6 py-3.5 text-[14px] font-medium uppercase tracking-[0.2em] text-[#0A1128] shadow-[0_0_24px_rgba(201,162,75,0.25)] transition-colors duration-300 hover:bg-transparent hover:text-[#F5E6C8]"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  <MessageCircle size={17} />
                  <span>Reserve on WhatsApp</span>
                </a>

                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
                  className="flex w-full items-center justify-center gap-3 rounded-sm border border-[#C9A24B]/45 bg-transparent px-6 py-3 text-[14px] font-medium uppercase tracking-[0.2em] text-[#F5E6C8] transition-colors duration-300 hover:border-[#C9A24B] hover:text-[#C9A24B]"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  <Phone size={16} className="text-[#C9A24B]" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Days & Pre-Order Instructions */}
            <div className="space-y-6 border-t border-[#C9A24B]/20 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-1 shrink-0 text-[#C9A24B]" />
                <div>
                  <h3
                    className="text-xl font-semibold text-[#F5E6C8]"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    Days
                  </h3>
                  <p className="text-[16px] font-normal leading-[1.8] text-[#F5E6C8]/85">
                    Cooked on order only · Pre-order based
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#C9A24B]" />
                <div>
                  <h3
                    className="text-xl font-semibold text-[#F5E6C8]"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    Address
                  </h3>
                  <p className="text-[16px] font-normal leading-relaxed text-[#F5E6C8]/90">
                    House 6/11, Grape Gardens, Austin Town, Neelasandra, Bengaluru 560047
                  </p>
                  <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#F5E6C8]/65">
                    Landmark: Behind Crystal Girls School, near Atfaa School
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles size={18} className="mt-1 shrink-0 text-[#C9A24B]" />
                <div>
                  <h3
                    className="text-xl font-semibold text-[#F5E6C8]"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    Pre-Order Instructions
                  </h3>
                  <ul className="mt-1 max-w-[65ch] list-disc space-y-2 pl-4 text-[16px] font-normal leading-[1.8] text-[#F5E6C8]/85">
                    <li>Reserve at least 24 hours prior to your lunch or dinner slot.</li>
                    <li>Each 1 kg handi serves 6–8 guests comfortably.</li>
                    <li>Orders of 5 kg or more receive a complimentary ½ kg Shahi Extra.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <GoldDivider className="my-8" />

          <p
            className="text-center text-[13px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]"
            style={{ fontFamily: '"Cinzel", Georgia, serif' }}
          >
            ☪ 100% Halal · Slow Dum · Cooked Fresh for Your Occasion
          </p>
        </div>
      </RevealBlock>
    </div>
  );
}
