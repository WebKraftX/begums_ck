import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    src: '/images/begums-favourites.jpg',
    alt: "Begum's Favourites — Handpicked by the Begum herself, from her kitchen to your table",
    pos: 'object-center',
  },
  {
    src: '/images/fire-and-flavour.jpg',
    alt: 'Fire & Flavour — Chicken Kebab skewers and Chilli Chicken Dry with mint chutney',
    pos: 'object-center',
  },
  {
    src: '/images/the-nizams-own-cut.jpg',
    alt: "The Nizam's Own Cut — Tender shredded mutton plated on a gold-rimmed platter over saffron rice",
    pos: 'object-[50%_48%]',
  },
  {
    src: '/images/gravy-expectations.jpg',
    alt: 'Gravy Expectations — Butter Chicken and Chicken Hyderabadi Koorma',
    pos: 'object-center',
  },
  {
    src: '/images/worth-to-wait.jpg',
    alt: 'Worth To Wait — Slow-simmered Mutton Nihari, Mutton Pasinpey, and Mutton Marag in hammered brass bowls',
    pos: 'object-center',
  },
  {
    src: '/images/do-you-have-dum.jpg',
    alt: 'Do You Have Dum? — Chicken Dum Biryani and Mutton Dum Biryani in copper handis',
    pos: 'object-center',
  },
  {
    src: '/images/the-mutton-masterpiece.jpg',
    alt: 'The Mutton Masterpiece — Char-grilled pepper mutton chops on black slate with brass bowls',
    pos: 'object-center',
  },
  {
    src: '/images/the-sweet-spot.jpg',
    alt: 'The Sweet Spot — Qubani Ka Meetha and Zafrani Kheer with saffron and pistachios',
    pos: 'object-center',
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused || total <= 1) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % total);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const goToPrev = () => setActiveSlide((prev) => (prev - 1 + total) % total);
  const goToNext = () => setActiveSlide((prev) => (prev + 1) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      if (deltaX < -45) goToNext();
      else if (deltaX > 45) goToPrev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goToPrev();
    else if (e.key === 'ArrowRight') goToNext();
  };

  return (
    <section
      aria-label="Begum's Royal Specialties Banner"
      className="relative w-full bg-[#070C1C] pt-3 pb-3 sm:pt-5 sm:pb-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      {/* Contained Empire-style Royal Banner (~95% mobile, ~94% desktop, 16:9 uncropped fit, Mughal gold frame) */}
      <div className="group relative mx-auto w-[95%] max-w-6xl overflow-hidden rounded-[16px] border border-[#C9A24B]/60 bg-[#0A1128] shadow-[0_16px_44px_rgba(0,0,0,0.55),0_0_24px_rgba(201,162,75,0.12)] sm:w-[94%] sm:rounded-[20px]">
        {/* Carousel Slide Track */}
        <div
          className="flex w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div key={slide.src} className="w-full shrink-0">
              <img
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className={`block aspect-video w-full object-contain ${slide.pos}`}
              />
            </div>
          ))}
        </div>

        {/* Subtle Top Mughal Cusped-Arch Gold Accent + Corner Flourishes */}
        <svg
          viewBox="0 0 240 22"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-10 w-[160px] sm:w-[220px] h-[15px] sm:h-[20px] text-[#E8C87A]/80 drop-shadow-[0_1px_4px_rgba(7,12,28,0.8)]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 2 H82 C95 2, 102 10, 110 12 C115 13.5, 118 16, 120 19 C122 16, 125 13.5, 130 12 C138 10, 145 2, 158 2 H236"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="120" cy="7" r="1.8" fill="currentColor" />
        </svg>

        <span
          className="pointer-events-none absolute top-2.5 left-2.5 z-10 h-3.5 w-3.5 rounded-tl-[6px] border-t border-l border-[#E8C87A]/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2.5 right-2.5 z-10 h-3.5 w-3.5 rounded-tr-[6px] border-t border-r border-[#E8C87A]/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-3.5 w-3.5 rounded-bl-[6px] border-b border-l border-[#E8C87A]/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-3.5 w-3.5 rounded-br-[6px] border-b border-r border-[#E8C87A]/70"
          aria-hidden="true"
        />

        {/* Desktop Previous / Next Arrow Controls */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous hero banner"
          className="hidden sm:flex items-center justify-center absolute left-3.5 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full border border-[#C9A24B]/60 bg-[#070C1C]/70 text-[#E8C87A] backdrop-blur-sm opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 hover:bg-[#0A1128] hover:border-[#E8C87A] cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next hero banner"
          className="hidden sm:flex items-center justify-center absolute right-3.5 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full border border-[#C9A24B]/60 bg-[#070C1C]/70 text-[#E8C87A] backdrop-blur-sm opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 hover:bg-[#0A1128] hover:border-[#E8C87A] cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Gold Pagination Dots BELOW Banner (active = elongated gold pill) */}
      <div
        className="mt-3 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Hero banner slides"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-7 bg-[#C9A24B] shadow-[0_0_8px_rgba(201,162,75,0.65)]'
                  : 'w-2 bg-[#F5E6C8]/30 hover:bg-[#C9A24B]/70'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
