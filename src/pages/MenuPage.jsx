import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { CHAPTER_MENU, WHATSAPP_NUMBER } from '../data/menuData';
import MenuDishCard from '../components/MenuDishCard';
import RoyalCrown from '../components/RoyalCrown';

function BulkOrderStrip({ waUrl }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Bulk and Party Orders"
      className={`menu-bulk-strip menu-bulk-reveal relative z-10 w-full ${
        visible ? 'is-visible' : ''
      }`}
    >
      {/* One-time subtle gold shimmer along the top border */}
      <span className="menu-bulk-border-shimmer" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:gap-8">
        {/* Left: Crown + Heading + Subtitle */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <RoyalCrown size={18} className="shrink-0 text-[#D4A94A]" glow={false} />
            <h3
              className="font-cormorant text-[22px] sm:text-[26px] font-semibold leading-tight text-[#E8C87A]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Your Celebrations Made Royal
            </h3>
          </div>
          <p
            className="mt-1 text-[13.5px] sm:text-[14.5px] font-light leading-[1.5] text-[#EAD9C2]/85"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Family gatherings, birthdays, festivals, weddings or office parties — order by the handi and let Begum&apos;s take care of your entire feast.
          </p>
        </div>

        {/* Right: CTA + WhatsApp/Call + Trust Line */}
        <div className="flex w-full shrink-0 flex-col items-start gap-2 lg:w-auto lg:items-end">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/contact"
              className="menu-bulk-cta-glow font-cinzel inline-flex items-center justify-center rounded-[6px] border border-[#D4A94A]/80 bg-[#0A1128]/55 px-4 py-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E8C87A] transition-all duration-300 hover:-translate-y-[1px] hover:border-[#E8C87A] hover:bg-[#D4A94A] hover:text-[#0B0E17]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              Plan Your Bulk Order
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-cinzel inline-flex items-center justify-center rounded-[6px] border border-[#C9A24B]/35 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#EAD9C2]/90 transition-colors duration-300 hover:border-[#C9A24B] hover:text-[#E8C87A]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              WhatsApp
            </a>
            <a
              href="tel:+919916578655"
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#C9A24B]/35 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#EAD9C2]/90 transition-colors duration-300 hover:border-[#C9A24B] hover:text-[#E8C87A]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              aria-label="Call Begum's for bulk orders"
            >
              <Phone size={12} className="text-[#D4A94A]" aria-hidden="true" />
              <span>Call</span>
            </a>
          </div>
          <p
            className="text-[11px] sm:text-[12px] font-normal tracking-[0.04em] text-[#C9A24B]/85"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Serves 10–500 guests · pre-order · Cooked fresh in small batches
          </p>
        </div>
      </div>
    </section>
  );
}

function ChapterHeader({ title, subtitle, count, note }) {
  return (
    <div className="relative mb-9 py-4 text-center">
      {/* Category Name (Great Vibes cursive gold, fluid clamp) */}
      <h2
        className="font-cursive-gold inline-block leading-[1.25] pr-1"
        style={{
          fontSize: 'clamp(32px, 5.5vw, 64px)',
        }}
      >
        {title}
      </h2>

      {/* Thin single gold divider */}
      <div className="divider" aria-hidden="true" />

      {/* Subtitle Quote: italic Cormorant, rose-cream */}
      <p
        className="font-cormorant quote mx-auto mt-2 max-w-[95%] sm:max-w-[65ch] text-[17px] italic sm:text-[22px]"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        &ldquo;{subtitle}&rdquo;
      </p>

      {/* Optional Section Combo Note */}
      {note && (
        <p
          className="font-cinzel mx-auto mt-3.5 inline-block rounded-sm border border-[#C9A24B]/35 bg-[#162242] px-4 py-1.5 text-[12px] font-medium tracking-[0.16em] text-[#C9A24B]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          {note}
        </p>
      )}

      {/* Dish count on its own centered line */}
      <div className="mt-3 hidden sm:flex justify-center">
        <p
          className="font-cinzel inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.3em] text-[#C9A24B]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          <span>
            {count} {count === 1 ? 'DISH' : 'DISHES'}
          </span>
        </p>
      </div>
    </div>
  );
}

const PROTEIN_LABELS = {
  chicken: 'Chicken',
  mutton: 'Mutton',
  sweet: 'Sweets',
};

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const proteinParam = searchParams.get('protein');
  const activeProtein = ['chicken', 'mutton', 'sweet'].includes(proteinParam)
    ? proteinParam
    : null;

  const filteredChapters = useMemo(() => {
    if (!activeProtein) return CHAPTER_MENU;
    return CHAPTER_MENU.map((sec) => ({
      ...sec,
      items: sec.items.filter((dish) => dish.protein === activeProtein),
    })).filter((sec) => sec.items.length > 0);
  }, [activeProtein]);

  const [activeId, setActiveId] = useState(
    () => filteredChapters[0]?.id || CHAPTER_MENU[0].id
  );
  const [showFloatingWA, setShowFloatingWA] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const firstSectionRef = useRef(null);
  const navRef = useRef(null);
  const tabRefs = useRef({});

  useEffect(() => {
    setActiveId(filteredChapters[0]?.id || CHAPTER_MENU[0].id);
  }, [filteredChapters]);

  // Scroll-spy for sticky category nav + floating WA pill
  useEffect(() => {
    const handleScroll = () => {
      const firstEl = firstSectionRef.current;
      if (firstEl) {
        const rect = firstEl.getBoundingClientRect();
        setShowFloatingWA(rect.bottom < window.innerHeight * 0.65);
      }

      const scrollOffset = 210;
      let current = filteredChapters[0]?.id || CHAPTER_MENU[0].id;
      for (const sec of filteredChapters) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= scrollOffset) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredChapters]);

  // Measure active category button for sliding 300ms gold underline
  useEffect(() => {
    const updateUnderline = () => {
      const btn = tabRefs.current[activeId];
      if (btn) {
        setUnderlineStyle({
          left: btn.offsetLeft,
          width: btn.offsetWidth,
        });
      }
    };
    updateUnderline();
    window.addEventListener('resize', updateUnderline);
    return () => window.removeEventListener('resize', updateUnderline);
  }, [activeId, filteredChapters]);

  const scrollToCategory = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const waGeneralUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Assalamu Alaikum Begum's Authentic Hyderabadi Kitchen, I would like to reserve a royal handi (24-hour pre-order)."
  )}`;

  return (
    <div className="menu-section relative z-10 min-h-screen overflow-x-clip">
      {/* Menu Page Header — bigger & bolder */}
      <header className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-7 text-center sm:px-6 sm:pt-12">
        <p
          className="font-cinzel mb-2.5 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#C9A24B]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          PRE-ORDER · 24 HOURS BEFORE
        </p>
        <h1
          className="font-cormorant gold-heading-glow font-semibold leading-[1.08] text-[#F5E6C8]"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(34px, 6vw, 72px)',
          }}
        >
          The{' '}
          <span className="font-cursive-gold text-[1.18em] leading-[0.95] pr-1">
            Royal
          </span>{' '}
          Menu
        </h1>
        <p
          className="font-cormorant mx-auto mt-3 max-w-[65ch] text-[18px] font-normal text-[#F5E6C8]/85 sm:text-[20px]"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Every handi serves 6–8 guests · By pre-order only (24 hours ahead)
        </p>

        {/* Dismissible Protein Filter Pill when navigated from Home cards */}
        {activeProtein && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="font-cinzel inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C9A24B] bg-[#12162A] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C87A] transition-colors duration-200 hover:bg-[#C9A24B] hover:text-[#0B0E17]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              <span>Showing {PROTEIN_LABELS[activeProtein]} only — ✕ Show All</span>
            </button>
          </div>
        )}
      </header>

      {/* Sticky Category Nav Bar (14px links, bold gold active, backdrop blur, sliding underline) */}
      <div className="sticky top-[94px] z-30 border-b border-[#C9A24B]/35 bg-[#050814]/85 backdrop-blur-md sm:top-[105px]">
        <div className="relative mx-auto max-w-7xl">
          {/* Mobile fade-out gradient edges */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#050814] to-transparent md:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#050814] to-transparent md:hidden"
            aria-hidden="true"
          />

          <nav
            ref={navRef}
            className="relative flex items-center justify-start gap-3.5 overflow-x-auto px-6 py-4 whitespace-nowrap md:justify-center"
            style={{ scrollbarWidth: 'none' }}
            aria-label="Menu Categories"
          >
            {filteredChapters.map((cat, idx) => {
              const isActive = activeId === cat.id;
              return (
                <React.Fragment key={cat.id}>
                  {idx > 0 && (
                    <span
                      className="shrink-0 text-[12px] text-[#C9A24B]/50"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                  )}
                  <button
                    ref={(el) => {
                      tabRefs.current[cat.id] = el;
                    }}
                    type="button"
                    onClick={() => scrollToCategory(cat.id)}
                    className={`font-cinzel inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[14px] uppercase tracking-[0.24em] transition-colors duration-300 ${isActive
                      ? 'font-bold text-[#C9A24B]'
                      : 'font-medium text-[#F5E6C8]/75 hover:text-[#C9A24B]'
                      }`}
                    style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                  >
                    <span>{cat.navLabel}</span>
                  </button>
                </React.Fragment>
              );
            })}

            {/* Sliding gold underline (smooth 300ms) */}
            <span
              className="pointer-events-none absolute bottom-0 h-[2px] bg-[#C9A24B] shadow-[0_0_8px_rgba(201,162,75,0.65)] transition-all duration-300 ease-out"
              style={{
                left: `${underlineStyle.left}px`,
                width: `${underlineStyle.width}px`,
              }}
              aria-hidden="true"
            />
          </nav>
        </div>
      </div>

      {/* Slim Bulk & Party Orders Strip right below category tabs */}
      <BulkOrderStrip waUrl={waGeneralUrl} />

      {/* Chapter Sections */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-20 sm:px-6 sm:pb-24">
        {filteredChapters.map((section, sectionIdx) => {
          const total = section.items.length;
          const remainder = total % 3;

          return (
            <React.Fragment key={section.id}>
              <section
                id={section.id}
                ref={sectionIdx === 0 ? firstSectionRef : null}
                className="scroll-mt-[165px] py-5 sm:py-[56px]"
              >
                <ChapterHeader
                  title={section.title}
                  subtitle={section.subtitle}
                  count={total}
                  note={section.sectionNote}
                />

                {/* 2-col compact mobile, 3-col tablet, uniform 3-col centered desktop */}
                <div className="menu-items-grid mx-auto grid max-w-[1320px] grid-cols-2 gap-2.5 sm:gap-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-8 lg:gap-y-6">
                  {section.items.map((dish, idx) => {
                    let placementClass = 'col-span-1 lg:col-span-2';
                    if (remainder === 1 && idx === total - 1) {
                      placementClass = 'col-span-1 lg:col-span-2 lg:col-start-3';
                    } else if (remainder === 2 && idx === total - 2) {
                      placementClass = 'col-span-1 lg:col-span-2 lg:col-start-2';
                    }

                    return (
                      <div key={dish.id} className={placementClass}>
                        <MenuDishCard dish={dish} colIndex={idx % 3} />
                      </div>
                    );
                  })}
                </div>
              </section>
            </React.Fragment>
          );
        })}
      </div>

      {/* Floating Gold "Reserve on WhatsApp" Pill Bottom-Right (compact 44px, no icon) */}
      {showFloatingWA && (
        <a
          href={waGeneralUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-cinzel fixed right-4 bottom-4 z-40 inline-flex h-11 items-center justify-center rounded-full border border-[#C9A24B] bg-[#C9A24B] px-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0A1128] shadow-[0_8px_24px_rgba(5,8,20,0.85),0_0_16px_rgba(201,162,75,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          <span>Reserve on WhatsApp</span>
        </a>
      )}
    </div>
  );
}
