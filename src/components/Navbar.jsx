import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import RoyalCrown from './RoyalCrown';
import { PHONE_DISPLAY } from '../data/menuData';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/legacy', label: 'Our Legacy' },
  { to: '/contact', label: 'Contact' },
];

const NAV_SPARKLES = [
  { left: '9%', top: '26%', size: 2, dur: '3.4s', delay: '0s' },
  { left: '22%', top: '68%', size: 2.5, dur: '4.1s', delay: '1.1s' },
  { left: '36%', top: '34%', size: 2, dur: '3.8s', delay: '0.5s' },
  { left: '51%', top: '62%', size: 2.5, dur: '4.4s', delay: '1.8s' },
  { left: '64%', top: '28%', size: 2, dur: '3.6s', delay: '0.9s' },
  { left: '78%', top: '70%', size: 2.5, dur: '4.2s', delay: '2.2s' },
  { left: '91%', top: '36%', size: 2, dur: '3.9s', delay: '1.4s' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Embossed Antique-Gold Pre-Order Announcement Strip (~40px) with woven texture & flanking crowns */}
      <div
        className="relative flex min-h-[40px] items-center justify-center overflow-hidden border-y border-[#6B4B14] px-3 py-2 text-center text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.26em] text-[#F5E6C8]"
        style={{
          fontFamily: "'Cinzel', Georgia, serif",
          background:
            'linear-gradient(90deg, #3D2A0C 0%, #7C5A1E 30%, #A88032 50%, #7C5A1E 70%, #3D2A0C 100%)',
          textShadow: '0 1px 3px rgba(7, 12, 28, 0.9)',
        }}
      >
        {/* Woven gujri gold pattern texture */}
        <div
          className="announcement-woven-tex pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        {/* Slow 6s diagonal light sweep across the embossed gold band */}
        <div
          className="top-bar-shine-6s pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[#F5E6C8]/70 to-transparent"
          aria-hidden="true"
        />
        <span className="relative z-10 hidden items-center justify-center gap-3 whitespace-nowrap sm:inline-flex">
          <RoyalCrown size={15} className="top-diamond-twinkle-a text-[#F5E6C8]" />
          <span>By Pre-order Only · Reserve 24 Hours Ahead</span>
          <RoyalCrown size={15} className="top-diamond-twinkle-b text-[#F5E6C8]" />
        </span>
        <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap sm:hidden">
          <RoyalCrown size={12} className="top-diamond-twinkle-a text-[#F5E6C8]" />
          <span>Pre-order · 24 Hrs Ahead</span>
          <RoyalCrown size={12} className="top-diamond-twinkle-b text-[#F5E6C8]" />
        </span>
      </div>

      {/* Rich Deep Navy Gradient Navbar + 4% Gold Jali Texture + Sprinkled Particles */}
      <header
        className={`relative overflow-hidden transition-all duration-300 ${scrolled
          ? 'py-3 backdrop-blur-xl shadow-[0_6px_28px_rgba(7,12,28,0.8)]'
          : 'py-4 backdrop-blur-md'
          }`}
        style={{
          background: scrolled
            ? 'linear-gradient(180deg, rgba(16,26,58,0.97) 0%, rgba(7,12,28,0.99) 100%)'
            : 'linear-gradient(180deg, rgba(18,28,64,0.90) 0%, rgba(7,12,28,0.96) 100%)',
        }}
      >
        {/* 4% Gold Jali Texture */}
        <div
          className="nav-jali-4 pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        />

        {/* Light sprinkle of twinkling particles along the nav/top edge */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          {NAV_SPARKLES.map((sp, i) => (
            <span
              key={i}
              className="oct-star-twinkle absolute rounded-full bg-[#E8C87A]/70"
              style={{
                left: sp.left,
                top: sp.top,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                boxShadow: '0 0 6px rgba(232,200,122,0.7)',
                '--twinkle-dur': sp.dur,
                '--twinkle-delay': sp.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          {/* Brand Left: Logo with subtle 6s breathing gold halo */}
          <Link
            to="/"
            className="relative flex items-center"
            aria-label="Begum's Authentic Hyderabadi Kitchen Home"
          >
            <span
              className="logo-glow-breathe-6s pointer-events-none absolute -inset-3 rounded-full blur-xl"
              style={{
                background: 'radial-gradient(circle, #C9A24B 0%, transparent 70%)',
              }}
              aria-hidden="true"
            />
            <img
              src="/images/begums-logo.png"
              alt="Begum's Authentic Hyderabadi Kitchen"
              className="relative h-10 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Desktop Links Right (15px) — hover drops a small crown above the word */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group/nav relative pt-2 pb-2.5 text-[15px] font-semibold uppercase tracking-[0.24em] transition-colors duration-[250ms] ${isActive
                    ? 'text-[#C9A24B]'
                    : 'text-[#F5E6C8]/85 hover:text-[#C9A24B]'
                  }`
                }
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                {({ isActive }) => (
                  <>
                    {/* Small crown dropping in above word on hover (200ms bounce) */}
                    <span
                      className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 -translate-y-2 opacity-0 transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/nav:translate-y-0 group-hover/nav:opacity-100"
                      aria-hidden="true"
                    >
                      <RoyalCrown size={11} className="text-[#C9A24B]" />
                    </span>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C9A24B]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A24B]/40 text-[#C9A24B] md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon size={20} />
          </button>
        </div>

        {/* Ornamental repeating Mughal railing motif line (4px, gold 35%) */}
        <div
          className="nav-mughal-railing pointer-events-none absolute inset-x-0 bottom-0"
          aria-hidden="true"
        />
      </header>

      {/* Compact Floating Top-Right Mobile Panel */}
      {mobileOpen && (
        <div
          className="mobile-backdrop-enter fixed inset-0 z-[60] flex items-start justify-end bg-[#050814]/70 pt-[104px] backdrop-blur-sm md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="mobile-drawer-enter relative flex w-[78%] max-w-[320px] flex-col rounded-bl-[16px] border-b border-l border-[#C9A24B]/50 bg-[#0A1128] px-5 pt-4 pb-5 shadow-[-14px_18px_38px_rgba(5,8,20,0.88)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top row: small logo (~36px) + close ✕, then thin gold hairline */}
            <div className="flex items-center justify-between border-b border-[#C9A24B]/25 pb-3">
              <img
                src="/images/begums-logo.png"
                alt="Begum's"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                className="group inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#C9A24B]/40 text-[#C9A24B] transition-colors hover:border-[#C9A24B] hover:bg-[#C9A24B]/10"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              </button>
            </div>

            {/* Links immediately after (~12px gap): 16px normal sans, 14px spacing */}
            <nav className="mt-3 flex flex-col gap-3.5" aria-label="Mobile links">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `mobile-drawer-link flex items-center gap-2 text-[16px] font-normal leading-snug transition-colors duration-200 ${
                      isActive ? 'font-medium text-[#C9A24B]' : 'text-[#F5E6C8] hover:text-[#C9A24B]'
                    }`
                  }
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    '--mlink-delay': `${40 + idx * 40}ms`,
                  }}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <RoyalCrown size={12} className="text-[#C9A24B]" />}
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Small divider + compact footer */}
            <div
              className="mobile-drawer-link mt-4 border-t border-[#C9A24B]/20 pt-3.5"
              style={{ '--mlink-delay': '200ms' }}
            >
              <p
                className="text-center text-[12px] font-normal text-[#C9A24B]"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                Pre-order · 24 hours ahead
              </p>

              <div className="mt-3 flex items-center gap-2.5">
                <Link
                  to="/menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[#C9A24B] px-3.5 py-2 text-[12px] font-medium text-[#0A1128]"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  View Menu
                </Link>
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, '')}`}
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-[#C9A24B]/60 px-3.5 py-2 text-[12px] font-medium text-[#C9A24B]"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  Call Us
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
