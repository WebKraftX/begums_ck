import React, { useEffect, useRef, useState } from 'react';
import { CHAPTER_MENU, WHATSAPP_NUMBER } from '../data/menuData';
import MenuDishCard from '../components/MenuDishCard';
import RoyalCrown from '../components/RoyalCrown';

const MENU_DUST_PARTICLES = [
  { left: '10%', top: '22%', dur: '14s', delay: '0s' },
  { left: '28%', top: '58%', dur: '17s', delay: '2.5s' },
  { left: '47%', top: '32%', dur: '16s', delay: '1.2s' },
  { left: '66%', top: '68%', dur: '15s', delay: '3.1s' },
  { left: '82%', top: '38%', dur: '18s', delay: '0.8s' },
  { left: '90%', top: '76%', dur: '15.5s', delay: '3.8s' },
];

function ChapterHeader({ title, subtitle, count, note }) {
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative mb-9 py-4 text-center ${visible ? 'is-visible' : ''}`}>
      {/* Soft gold radial glow behind category header (opacity ~6%, breathing 6s loop) */}
      <div
        className="menu-header-glow-6s pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[230px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(201,162,75,0.9) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Top Ornamental Gold Divider (~50% width) with palace-engraving curved flourishes */}
      <div
        className="mx-auto mb-5 flex w-full max-w-[540px] items-center justify-center gap-3 px-4"
        aria-hidden="true"
      >
        <span className="ornament-line-left h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A24B]/55 to-[#C9A24B]/90" />
        <svg viewBox="0 0 36 16" className="h-4 w-9 shrink-0 text-[#C9A24B]/80" fill="none">
          <path
            d="M34 8 C 24 8, 18 2, 2 4"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M34 8 C 24 8, 18 14, 2 12"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-base text-[#C9A24B]">
          <RoyalCrown size={18} hoverTilt={true} className="crown-drop-enter" />
        </span>
        <svg viewBox="0 0 36 16" className="h-4 w-9 shrink-0 text-[#C9A24B]/80" fill="none">
          <path
            d="M2 8 C 12 8, 18 2, 34 4"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M2 8 C 12 8, 18 14, 34 12"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        </svg>
        <span className="ornament-line-right h-px flex-1 bg-gradient-to-l from-transparent via-[#C9A24B]/55 to-[#C9A24B]/90" />
      </div>

      {/* Category Name (Great Vibes cursive gold, fluid clamp) */}
      <h2
        className="font-cursive-gold menu-chapter-title-rise inline-block leading-[1.25] pr-1"
        style={{
          fontSize: 'clamp(32px, 5.5vw, 64px)',
        }}
      >
        {title}
      </h2>

      {/* Subtitle Quote: italic Cormorant, 17px mobile / 22px desktop */}
      <p
        className="font-cormorant menu-quote-drift mx-auto mt-2 max-w-[95%] sm:max-w-[65ch] text-[17px] italic text-[#C9A24B]/90 sm:text-[22px]"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        &ldquo;{subtitle}&rdquo;
      </p>

      {/* Optional Section Combo Note */}
      {note && (
        <p
          className={`font-cinzel mx-auto mt-3.5 inline-block rounded-sm border border-[#C9A24B]/35 bg-[#0A1128]/80 px-4 py-1.5 text-[12px] font-medium tracking-[0.16em] text-[#C9A24B] transition-opacity duration-500 delay-300 ${visible ? 'opacity-100' : 'opacity-0'
            }`}
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          {note}
        </p>
      )}

      {/* Small gold line + "N DISHES" flanked by ✦ — hidden on mobile to keep compact */}
      <div
        className={`mt-4 hidden sm:flex flex-col items-center gap-2 transition-opacity duration-500 delay-500 ${visible ? 'opacity-100' : 'opacity-0'
          }`}
      >
        <span
          className="h-px w-20 bg-gradient-to-r from-transparent via-[#C9A24B]/65 to-transparent"
          aria-hidden="true"
        />
        <p
          className="font-cinzel inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.3em] text-[#C9A24B]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          <span className="text-[12px] text-[#C9A24B]/75" aria-hidden="true">
            ✦
          </span>
          <span>
            {count} {count === 1 ? 'DISH' : 'DISHES'}
          </span>
          <span className="text-[12px] text-[#C9A24B]/75" aria-hidden="true">
            ✦
          </span>
        </p>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [activeId, setActiveId] = useState(CHAPTER_MENU[0].id);
  const [showFloatingWA, setShowFloatingWA] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const firstSectionRef = useRef(null);
  const navRef = useRef(null);
  const tabRefs = useRef({});

  // Scroll-spy for sticky category nav + floating WA pill
  useEffect(() => {
    const handleScroll = () => {
      const firstEl = firstSectionRef.current;
      if (firstEl) {
        const rect = firstEl.getBoundingClientRect();
        setShowFloatingWA(rect.bottom < window.innerHeight * 0.65);
      }

      const scrollOffset = 210;
      let current = CHAPTER_MENU[0].id;
      for (const sec of CHAPTER_MENU) {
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
  }, []);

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
  }, [activeId]);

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
    <div
      className="relative z-10 min-h-screen overflow-x-clip"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #0d1530 0%, #050814 75%)',
      }}
    >
      {/* Layer 1: Faint Mughal jali / interlocking octagon-star lattice (4.5% opacity) */}
      <div
        className="menu-jali-pattern pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* Layer 2: Soft gold radial glows (4% opacity) drifting slowly (30s) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="menu-glow-drift-30s absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(201,162,75,0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="menu-glow-drift-30s absolute top-1/2 right-1/5 h-[480px] w-[480px] rounded-full blur-3xl"
          style={{
            animationDelay: '-14s',
            background: 'radial-gradient(circle, rgba(201,162,75,0.04) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Layer 3: 6 dimmer 2px gold dust particles drifting upward */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {MENU_DUST_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="menu-dust-particle absolute h-[2px] w-[2px] rounded-full bg-[#E8C87A]/70"
            style={{
              left: p.left,
              top: p.top,
              '--dust-dur': p.dur,
              '--dust-delay': p.delay,
            }}
          />
        ))}
      </div>

      {/* Menu Page Header — bigger & bolder */}
      <header className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-7 text-center sm:px-6 sm:pt-12">
        <p
          className="font-cinzel mb-2.5 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#C9A24B]"
          style={{ fontFamily: "'Cinzel', Georgia, serif" }}
        >
          ✦ PRE-ORDER · 24 HOURS BEFORE ✦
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
            {CHAPTER_MENU.map((cat, idx) => {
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
                    {isActive && <span className="text-[12px]">✦</span>}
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

      {/* Chapter Sections */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-20 sm:px-6 sm:pb-24">
        {CHAPTER_MENU.map((section, sectionIdx) => {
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
