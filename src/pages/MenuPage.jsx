import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone, X } from 'lucide-react';
import { CHAPTER_MENU, WHATSAPP_NUMBER, formatINR } from '../data/menuData';
import {
  confirmOrderSent,
  createOrder,
  fetchDishes,
  fetchNextOrderNumber,
} from '../utils/api';
import MenuDishCard from '../components/MenuDishCard';
import RoyalCrown from '../components/RoyalCrown';

const SUB_CAT_TO_CHAPTER = {
  starter: 'starters',
  gravy: 'gravies',
  biryani: 'dum-biryani',
  dessert: 'desserts',
};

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
              href="tel:+919916578600"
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

  const [chapters, setChapters] = useState(CHAPTER_MENU);
  const [orderItems, setOrderItems] = useState([]);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [previewOrderNumber, setPreviewOrderNumber] = useState('');
  const [pendingSentOrder, setPendingSentOrder] = useState(null); // { id, order_number }
  const [showSentPrompt, setShowSentPrompt] = useState(false);
  const [confirmingSent, setConfirmingSent] = useState(false);
  const [sentNotice, setSentNotice] = useState('');

  // Show "Did you send your order on WhatsApp?" when customer returns to tab
  useEffect(() => {
    if (!pendingSentOrder) return undefined;
    const handleReturn = () => {
      if (document.visibilityState === 'visible') {
        setShowSentPrompt(true);
      }
    };
    window.addEventListener('focus', handleReturn);
    document.addEventListener('visibilitychange', handleReturn);
    const fallbackTimer = setTimeout(() => setShowSentPrompt(true), 1200);
    return () => {
      window.removeEventListener('focus', handleReturn);
      document.removeEventListener('visibilitychange', handleReturn);
      clearTimeout(fallbackTimer);
    };
  }, [pendingSentOrder]);

  // Load dishes live from MongoDB API (falls back to CHAPTER_MENU if API is offline)
  useEffect(() => {
    let active = true;
    fetchDishes()
      .then((apiDishes) => {
        if (!active || !Array.isArray(apiDishes) || apiDishes.length === 0) return;
        const grouped = CHAPTER_MENU.map((chap) => {
          const matching = apiDishes
            .filter((d) => SUB_CAT_TO_CHAPTER[d.sub_category] === chap.id)
            .map((d) => ({
              id: d.id,
              name: d.name,
              price: d.price,
              unit: d.unit ?? '/kg',
              description: d.description,
              badge: d.badge || undefined,
              image: d.image_url,
              protein: d.category === 'sweets' ? 'sweet' : d.category,
              subCategory: d.sub_category,
            }));
          return {
            ...chap,
            items: matching.length > 0 ? matching : chap.items,
          };
        });
        setChapters(grouped);
      })
      .catch(() => {
        // Keep initial CHAPTER_MENU fallback silently
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredChapters = useMemo(() => {
    if (!activeProtein) return chapters;
    return chapters
      .map((sec) => ({
        ...sec,
        items: sec.items.filter((dish) => dish.protein === activeProtein),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [activeProtein, chapters]);

  const handleAddToOrder = (dish, qty) => {
    setOrderItems((prev) => {
      const existing = prev.find((it) => it.dish.id === dish.id);
      if (existing) {
        return prev.map((it) =>
          it.dish.id === dish.id ? { ...it, qty: it.qty + qty } : it
        );
      }
      return [...prev, { dish, qty }];
    });
  };

  const handleUpdateOrderQty = (dishId, delta) => {
    setOrderItems((prev) =>
      prev
        .map((it) => (it.dish.id === dishId ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  };

  const orderTotalQty = useMemo(
    () => orderItems.reduce((sum, it) => sum + it.qty, 0),
    [orderItems]
  );
  const orderTotalAmount = useMemo(
    () => orderItems.reduce((sum, it) => sum + it.dish.price * it.qty, 0),
    [orderItems]
  );

  const handleSubmitWhatsAppOrder = async (e) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.replace(/\D/g, '').slice(0, 10);
    if (!cleanName || orderItems.length === 0) return;
    if (cleanPhone.length !== 10) {
      setOrderError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmittingOrder(true);
    setOrderError('');

    // Pre-open window synchronously on user gesture so mobile browsers do not block WhatsApp
    const waWindow = window.open('', '_blank');

    const payloadItems = orderItems.map((it) => ({
      dish_id: it.dish.id,
      dish_name: it.dish.name,
      qty: it.qty,
      price: it.dish.price,
      unit: it.dish.unit ?? '/kg',
    }));

    let created = null;
    try {
      created = await createOrder({
        customer_name: cleanName,
        phone: cleanPhone,
        items: payloadItems,
      });
    } catch {
      // Fall back gracefully if backend API is unavailable (e.g. static deployment)
      created = null;
    }

    const orderNumber =
      created?.order_number ||
      previewOrderNumber ||
      `BB-${String(Date.now()).slice(-4)}`;
    const orderName = created?.customer_name || cleanName;
    const itemsForMsg = created?.items || payloadItems;
    const totalForMsg = created?.total ?? orderTotalAmount;

    const lines = [
      `Order ${orderNumber}`,
      `Name: ${orderName}`,
      `Phone: +91 ${cleanPhone}`,
      ...itemsForMsg.map(
        (it) => `${it.qty}× ${it.dish_name} — ${formatINR(it.price * it.qty)}`
      ),
      `Total: ${formatINR(totalForMsg)}`,
    ];

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    if (waWindow && !waWindow.closed) {
      waWindow.location.href = waUrl;
    } else {
      window.location.href = waUrl;
    }

    if (created?.id) {
      setPendingSentOrder({ id: created.id, order_number: created.order_number });
    } else {
      setOrderItems([]);
      setCustomerName('');
      setCustomerPhone('');
    }
    setOrderModalOpen(false);
    setSubmittingOrder(false);
  };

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
                        <MenuDishCard
                          dish={dish}
                          colIndex={idx % 3}
                          onAddToOrder={handleAddToOrder}
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            </React.Fragment>
          );
        })}
      </div>

      {/* Sticky Bottom Order Tray when dishes are selected */}
      {orderItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C9A24B]/45 bg-[#0A1128]/95 px-4 py-3 backdrop-blur-md shadow-[0_-10px_30px_rgba(5,8,20,0.75)]">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-sm text-[#F5E6C8]">
              <span className="font-semibold text-[#E8C87A]">
                {orderTotalQty} {orderTotalQty === 1 ? 'Item' : 'Items'}
              </span>
              <span className="text-[#C9A24B]/60">·</span>
              <span className="font-lining-nums font-semibold text-[#E8C87A]">
                {formatINR(orderTotalAmount)}
              </span>
              <button
                type="button"
                onClick={() => setOrderItems([])}
                className="ml-2 cursor-pointer text-xs text-[#F5E6C8]/65 underline hover:text-[#F5E6C8]"
              >
                Clear
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setOrderError('');
                setPreviewOrderNumber('');
                setOrderModalOpen(true);
                fetchNextOrderNumber()
                  .then((num) => setPreviewOrderNumber(num))
                  .catch(() => {});
              }}
              className="font-cinzel cursor-pointer rounded-[8px] bg-[#D4A94A] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0B0E17] transition-colors hover:bg-[#C29639]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              Place Order
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp Order Confirmation Modal */}
      {orderModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050814]/80 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-order-title"
        >
          <div className="w-full max-w-md rounded-[12px] border border-[#C9A24B]/50 bg-[#12162A] p-6 text-[#F5E6C8] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C9A24B]/20 pb-3">
              <div>
                <h2
                  id="wa-order-title"
                  className="font-cormorant text-[26px] font-semibold text-[#E8C87A]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Review Your Order
                </h2>
                {previewOrderNumber && (
                  <p className="mt-0.5 text-lg font-bold tracking-wider text-[#F5E6C8]">
                    {previewOrderNumber}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                className="cursor-pointer rounded-full p-1 text-[#F5E6C8]/70 hover:text-[#E8C87A]"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <ul className="mt-4 max-h-48 space-y-2.5 overflow-y-auto pr-1 text-sm">
              {orderItems.map((it) => (
                <li
                  key={it.dish.id}
                  className="flex items-center justify-between gap-2 border-b border-[#C9A24B]/10 pb-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-[#F5E6C8]">{it.dish.name}</p>
                    <p className="text-xs text-[#C9A24B]">
                      {formatINR(it.dish.price * it.qty)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateOrderQty(it.dish.id, -1)}
                      className="h-6 w-6 cursor-pointer rounded-full border border-[#C9A24B]/50 text-xs text-[#E8C87A]"
                    >
                      −
                    </button>
                    <span className="w-4 text-center text-xs font-semibold">{it.qty}</span>
                    <button
                      type="button"
                      onClick={() => handleUpdateOrderQty(it.dish.id, 1)}
                      className="h-6 w-6 cursor-pointer rounded-full border border-[#C9A24B]/50 text-xs text-[#E8C87A]"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between text-base font-semibold text-[#E8C87A]">
              <span>Total</span>
              <span className="font-lining-nums">{formatINR(orderTotalAmount)}</span>
            </div>

            <form onSubmit={handleSubmitWhatsAppOrder} className="mt-5 space-y-3">
              <div>
                <label
                  htmlFor="wa-customer-name"
                  className="mb-1 block text-xs uppercase tracking-[0.14em] text-[#C9A24B]"
                >
                  Your Name *
                </label>
                <input
                  id="wa-customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-[8px] border border-[#C9A24B]/40 bg-[#0A1128] px-3.5 py-2.5 text-sm text-[#F5E6C8] outline-none focus:border-[#C9A24B]"
                />
              </div>
              <div>
                <label
                  htmlFor="wa-customer-phone"
                  className="mb-1 block text-xs uppercase tracking-[0.14em] text-[#C9A24B]"
                >
                  Phone *
                </label>
                <input
                  id="wa-customer-phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  value={customerPhone}
                  onChange={(e) =>
                    setCustomerPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full rounded-[8px] border border-[#C9A24B]/40 bg-[#0A1128] px-3.5 py-2.5 text-sm text-[#F5E6C8] outline-none focus:border-[#C9A24B]"
                />
              </div>

              {orderError && (
                <p className="rounded-md border border-red-400/40 bg-red-950/50 px-3 py-2 text-xs text-red-200">
                  {orderError}
                </p>
              )}

              <button
                type="submit"
                disabled={submittingOrder || orderItems.length === 0}
                className="font-cinzel mt-2 w-full cursor-pointer rounded-[8px] bg-[#D4A94A] px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B0E17] transition-colors hover:bg-[#C29639] disabled:opacity-60"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                {submittingOrder ? 'Preparing Order...' : 'Confirm & Send on WhatsApp'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Dignified "Did you send your order on WhatsApp?" prompt */}
      {pendingSentOrder && showSentPrompt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050814]/80 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-[12px] border border-[#C9A24B]/50 bg-[#12162A] p-6 text-center text-[#F5E6C8] shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A24B]">
              {pendingSentOrder.order_number}
            </p>
            <h3
              className="font-cormorant mt-1 text-[24px] font-semibold text-[#E8C87A]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Did you send your order on WhatsApp?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#F5E6C8]/75">
              Tap Yes once you&apos;ve sent the message so our kitchen begins preparing your
              order.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                disabled={confirmingSent}
                onClick={async () => {
                  setConfirmingSent(true);
                  try {
                    await confirmOrderSent(pendingSentOrder.id);
                    setSentNotice(
                      `Order ${pendingSentOrder.order_number} confirmed and sent to the kitchen.`
                    );
                    setOrderItems([]);
                    setCustomerName('');
                    setCustomerPhone('');
                  } catch {
                    // Ignore if already confirmed/expired
                  } finally {
                    setConfirmingSent(false);
                    setPendingSentOrder(null);
                    setShowSentPrompt(false);
                    setTimeout(() => setSentNotice(''), 4500);
                  }
                }}
                className="font-cinzel flex-1 cursor-pointer rounded-[8px] bg-[#D4A94A] px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0B0E17] hover:bg-[#C29639] disabled:opacity-60"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                {confirmingSent ? 'Confirming...' : 'Yes, I Sent It'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPendingSentOrder(null);
                  setShowSentPrompt(false);
                }}
                className="font-cinzel flex-1 cursor-pointer rounded-[8px] border border-[#C9A24B]/45 px-4 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#F5E6C8]/85 hover:border-[#C9A24B]"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                No / Not Yet
              </button>
            </div>
          </div>
        </div>
      )}

      {sentNotice && (
        <div className="fixed right-4 bottom-4 z-50 rounded-[8px] border border-[#C9A24B]/60 bg-[#12162A] px-4 py-3 text-xs font-medium text-[#E8C87A] shadow-xl">
          {sentNotice}
        </div>
      )}

      {/* Floating Gold "Reserve on WhatsApp" Pill Bottom-Right (compact 44px, no icon) */}
      {showFloatingWA && orderItems.length === 0 && (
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
