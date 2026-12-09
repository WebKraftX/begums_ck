import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { Crown } from 'lucide-react';
import { CHAPTER_DISHES } from '../data/menuData';
import { GoldDivider, RevealBlock, SectionHeading } from '../components/RoyalOrnaments';
import HeroSection from '../components/HeroSection';
import GoogleReviewsCarousel from '../components/GoogleReviewsCarousel';
import RoyalCrown from '../components/RoyalCrown';

const ARCH_CLIP_PATH_D =
  'M 0.03,1 L 0.03,0.40 C 0.03,0.28 0.10,0.21 0.18,0.20 C 0.22,0.12 0.30,0.08 0.37,0.10 C 0.42,0.04 0.50,0.015 0.50,0.015 C 0.50,0.015 0.58,0.04 0.63,0.10 C 0.70,0.08 0.78,0.12 0.82,0.20 C 0.90,0.21 0.97,0.28 0.97,0.40 L 0.97,1 Z';

const ARCH_STROKE_PATH_D =
  'M 3,100 L 3,40 C 3,28 10,21 18,20 C 22,12 30,8 37,10 C 42,4 50,1.5 50,1.5 C 50,1.5 58,4 63,10 C 70,8 78,12 82,20 C 90,21 97,28 97,40 L 97,100 Z';

const HOME_CATEGORIES = [
  {
    id: 'chicken',
    name: 'Chicken',
    badge: 'The Royal Bird',
    image: '/images/butter-chicken.jpg',
    description:
      'Charcoal-kissed kebabs, velvet handi gravies, and saffron dum biryanis — a full royal journey in every course.',
  },
  {
    id: 'mutton',
    name: 'Mutton',
    badge: 'The Crown Jewel',
    image: '/images/mutton-nihari.jpg',
    description:
      'Overnight-simmered nihari, fiery rogan josh, and aged-basmati mutton dum biryani fit for a nawab.',
  },
  {
    id: 'sweet',
    name: 'Sweets',
    badge: 'Shahi Meetha',
    image: '/images/qubani-ka-meetha.jpg',
    description:
      'Slow-reduced saffron kheer and malai-stewed apricots — a golden ending to the royal table.',
  },
];

function HomeCategoryCard({ cat }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `homeArch-${uid}`;
  const gradId = `homeArchGrad-${uid}`;

  return (
    <RevealBlock className="h-full">
      <Link
        to={`/menu?protein=${cat.id}`}
        className="royal-card-surface group flex h-full flex-col overflow-hidden p-4 sm:p-6 transition-[transform,border-color,box-shadow] duration-[600ms] ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(10,17,40,0.36),0_0_18px_rgba(201,162,75,0.22)]"
      >
        {/* Mughal Arch-Shaped Image Frame */}
        <div className="relative mx-auto mt-1 mb-5 h-[200px] w-full max-w-[175px] sm:h-[250px] sm:max-w-[215px] shrink-0">
          <span
            className="pointer-events-none absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 text-[12px] text-[#C9A24B]"
            aria-hidden="true"
          >
            ✦
          </span>

          {/* Offset outer hairline arch */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -inset-[7px] h-[calc(100%+14px)] w-[calc(100%+14px)] overflow-visible"
            aria-hidden="true"
          >
            <path
              d={ARCH_STROKE_PATH_D}
              fill="none"
              stroke="#C9A24B"
              strokeOpacity="0.35"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path d={ARCH_CLIP_PATH_D} />
              </clipPath>
            </defs>
          </svg>

          <div
            className="relative h-full w-full overflow-hidden bg-[#070c1c]"
            style={{ clipPath: `url(#${clipId})` }}
          >
            <img
              src={cat.image}
              alt={cat.name}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
            />
          </div>

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C9A24B" />
                <stop offset="50%" stopColor="#E8C87A" />
                <stop offset="100%" stopColor="#C9A24B" />
              </linearGradient>
            </defs>
            <path
              d={ARCH_STROKE_PATH_D}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Overlapping royal badge pill */}
          <span className="absolute -bottom-2.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#C9A24B]/80 bg-[#0A1128]/95 px-3 py-0.5 shadow-[0_4px_12px_rgba(7,12,28,0.9)]">
            <span className="font-cursive-gold text-[15px] sm:text-[17px] leading-[1.15] pr-0.5">
              {cat.badge}
            </span>
          </span>
        </div>

        <h3
          className="font-cormorant mt-1 text-center text-[24px] font-semibold leading-[1.2] text-[#E8C87A] sm:text-[30px]"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {cat.name}
        </h3>

        {/* Small gold ornamental divider between title and description */}
        <div className="my-2.5 flex items-center justify-center gap-2.5" aria-hidden="true">
          <span className="text-[10px] text-[#C9A24B]/80">✦</span>
          <span className="h-px w-14 bg-gradient-to-r from-[#C9A24B]/40 via-[#C9A24B] to-[#C9A24B]/40" />
          <span className="text-[10px] text-[#C9A24B]/80">✦</span>
        </div>

        <p
          className="font-jost mb-4 line-clamp-3 min-h-[54px] text-center text-[13px] font-light leading-[1.5] text-[#F5E6C8]/80 sm:text-[14.5px]"
          style={{ fontFamily: "'Jost', sans-serif" }}
        >
          {cat.description}
        </p>

        <div className="mt-auto flex w-full flex-col items-center gap-2.5 sm:flex-row sm:items-center sm:justify-between border-t border-[#C9A24B]/25 pt-3.5">
          <span
            className="font-cinzel font-lining-nums text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C9A24B]/85"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            {cat.count} {cat.count === 1 ? 'DISH' : 'DISHES'}
          </span>
          <div className="flex w-full sm:w-auto flex-col items-center sm:items-end gap-1">
            <span
              className="home-view-menu-btn font-cinzel inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-[#C9A24B] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap text-[#E8C87A] transition-colors duration-300 group-hover:bg-[#C9A24B]/20"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              <span>EXPLORE</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
            <span
              className="text-[10px] tracking-[0.06em] text-[#F5E6C8]/55"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Opens full menu
            </span>
          </div>
        </div>
      </Link>
    </RevealBlock>
  );
}

export default function HomePage() {
  const categories = HOME_CATEGORIES.map((cat) => ({
    ...cat,
    count: CHAPTER_DISHES.filter((d) => d.protein === cat.id).length,
  }));

  return (
    <div className="home-page">
      {/* Full-Bleed Cinematic 3-Depth Hero */}
      <HeroSection />

      {/* Bulk Orders Gold Invitation Banner */}
      <RevealBlock>
        <section
          aria-label="Bulk Orders and Celebrations"
          className="home-gold-invite relative z-10 w-full"
        >
          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 py-5 text-center sm:px-8 sm:py-6">
            {/* Top label with crown */}
            <p
              className="font-cinzel inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#0A1128]/90"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              <RoyalCrown size={14} className="home-crown-sparkle text-[#0A1128]" glow={false} />
              <span>BULK ORDERS · 10–500 GUESTS</span>
            </p>

            {/* Heading */}
            <h3
              className="font-cormorant mt-1.5 text-[26px] sm:text-[34px] font-bold leading-tight text-[#0A1128]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Feast Together. Celebrate Together.
            </h3>

            {/* Thin decorative ornament line under the heading */}
            <div className="my-2 flex items-center justify-center gap-2.5" aria-hidden="true">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#0A1128]/55" />
              <span className="text-[10px] text-[#0A1128]/70">❖</span>
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#0A1128]/55" />
            </div>

            {/* One-line subtext */}
            <p
              className="max-w-3xl text-[13.5px] sm:text-[15.5px] font-medium leading-[1.45] text-[#0A1128]/85"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Weddings, Parties, family gatherings — cooked fresh, delivered hot, served like royalty.
            </p>

            {/* Deep navy CTA with gold text & slow glow pulse */}
            <Link
              to="/contact"
              className="home-gold-invite-cta font-cinzel mt-3.5 inline-flex items-center justify-center rounded-[8px] px-6 py-2.5 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.16em]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              Plan Your Bulk Order →
            </Link>
          </div>
        </section>
      </RevealBlock>

      {/* Signature of the Kitchen Strip — Warm Ivory Background with Navy Cards */}
      <section className="signature-page relative z-10 w-full">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-20">
          <SectionHeading
            flourish="Shahi Intikhaab"
            label="SIGNATURE OF THE KITCHEN"
          />

          <div className="home-category-grid mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            {categories.map((cat) => (
              <HomeCategoryCard key={cat.id} cat={cat} />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <GoldDivider />
      </div>

      {/* Our Heritage — The Story of Begum's */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-20">
        {/* Centered Header */}
        <RevealBlock className="mb-8 sm:mb-14 text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-[#C9A24B]">
            <Crown size={15} />
            <span className="font-caps-gold text-[13px] font-semibold">OUR HERITAGE</span>
          </div>

          <h2
            className="text-[32px] font-semibold text-[#F5E6C8] sm:text-[46px]"
            style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            The Story of <span className="text-gold-gradient inline-block">Begum&apos;s</span>
          </h2>

          <div className="my-4 flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C9A24B]/70" />
            <span className="text-sm text-[#C9A24B]" aria-hidden="true">❖</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C9A24B]/70" />
          </div>

          <p className="mx-auto max-w-[90%] sm:max-w-[65ch] text-[14px] sm:text-[17px] font-normal leading-[1.6] sm:leading-[1.8] text-[#F5E6C8]/85">
            Preserving the timeless culinary traditions of the Nizami Nawabs in Bangalore.
          </p>

          <GoldDivider className="mx-auto mt-6 max-w-2xl" />
        </RevealBlock>

        {/* 2-Column Layout: 3-Image Collage Left, Narrative + Glass Cards Right */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-14 lg:grid-cols-12">
          {/* LEFT: 3-Image Collage */}
          <RevealBlock className="flex justify-center lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[380px] py-6">
              {/* Floating Gold Sparkles */}
              <span
                className="animate-ornament-pulse pointer-events-none absolute top-2 left-6 z-20 text-base text-[#C9A24B]"
                aria-hidden="true"
              >
                ✦
              </span>
              <span
                className="animate-ornament-pulse pointer-events-none absolute top-1/2 -right-3 z-20 text-sm text-[#C9A24B]"
                aria-hidden="true"
              >
                ✦
              </span>
              <span
                className="animate-ornament-pulse pointer-events-none absolute bottom-10 -left-4 z-20 text-xs text-[#C9A24B]"
                aria-hidden="true"
              >
                ✦
              </span>

              {/* Main Tall Charminar Frame */}
              <div className="relative h-[430px] w-full overflow-hidden rounded-3xl border border-[#C9A24B]/50 bg-[#0A1128] shadow-[0_20px_50px_rgba(10,17,40,0.8),0_0_32px_rgba(201,162,75,0.2)] sm:h-[470px]">
                <img
                  src="/images/charminar-dusk.jpg"
                  alt="Historic Charminar in Hyderabad at dusk"
                  loading="lazy"
                  className="animate-hero-ken-burns h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1128]/85 via-transparent to-[#0A1128]/15"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#C9A24B]/40 bg-[#0A1128]/85 px-3.5 py-1.5 text-[12px] font-medium text-[#F5E6C8] backdrop-blur-md">
                  <Crown size={12} className="text-[#C9A24B]" />
                  <span>Historic Hyderabad • The Seat of Nizami Flavours</span>
                </div>
              </div>

              {/* Overlapping Top-Right: Heirloom Kebabs */}
              <div className="absolute -top-2 -right-3 z-10 h-32 w-32 rotate-[3deg] overflow-hidden rounded-2xl border-2 border-[#C9A24B]/65 bg-[#0A1128] shadow-[0_14px_34px_rgba(10,17,40,0.85)] transition-transform duration-300 hover:rotate-[1deg] hover:scale-105 sm:-right-6 sm:h-36 sm:w-36">
                <img
                  src="/images/chicken-kebab.jpg"
                  alt="Heirloom Hyderabadi Kebabs"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1128]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-x-2 bottom-2 rounded-md border border-[#C9A24B]/40 bg-[#0A1128]/85 px-1.5 py-0.5 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C9A24B]"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  Heirloom Kebabs
                </span>
              </div>

              {/* Overlapping Bottom-Left: Shahi Dum Biryani */}
              <div className="absolute -bottom-2 -left-3 z-10 h-36 w-36 -rotate-[3deg] overflow-hidden rounded-2xl border-2 border-[#C9A24B]/65 bg-[#0A1128] shadow-[0_14px_34px_rgba(10,17,40,0.85)] transition-transform duration-300 hover:-rotate-[1deg] hover:scale-105 sm:-left-6 sm:h-40 sm:w-40">
                <img
                  src="/images/mutton-biryani.jpg"
                  alt="Shahi Dum Biryani in copper handi"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1128]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-x-2 bottom-2 rounded-md border border-[#C9A24B]/40 bg-[#0A1128]/85 px-1.5 py-0.5 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C9A24B]"
                  style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                >
                  Shahi Dum Biryani
                </span>
              </div>
            </div>
          </RevealBlock>

          {/* RIGHT: Narrative + Curator Card + Urdu Couplet Card */}
          <RevealBlock delay={100} className="space-y-5 lg:col-span-7">
            <h3
              className="text-gold-gradient inline-block text-[34px] font-semibold italic"
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
            >
              The Legacy of Shahi Aghaaz
            </h3>

            <p className="mb-[1em] sm:mb-[1.2em] max-w-[65ch] text-[14px] sm:text-[17px] font-normal leading-[1.6] sm:leading-[1.8] text-[#F5E6C8]/90">
              In the heart of Bangalore, where traditions are timeless and flavours are legendary,{' '}
              <strong className="font-medium text-[#F5E6C8]">
                Begum&apos;s Authentic Hyderabadi Kitchen
              </strong>{' '}
              was born out of a passion to preserve the rich culinary heritage of the Nawabs.
              <span className="sm:hidden"> …</span>
              <span className="hidden sm:inline">
                {' '}Our recipes are sacred heirlooms passed down through generations—slow-cooked on
                sealed Dum over fragrant charcoal embers, with patience and the finest hand-selected
                spices.
              </span>
            </p>

            <p className="hidden sm:block mb-[1.2em] max-w-[65ch] text-[17px] font-normal leading-[1.8] text-[#F5E6C8]/90">
              Every dish we create is a tribute crafted with royal tehzeeb, bringing the grandeur of
              Hyderabad&apos;s princely dastarkhwans directly to your family table.
            </p>

            {/* Curator Card */}
            <div className="rounded-lg border border-[#C9A24B]/25 border-l-2 border-l-[#C9A24B] bg-[#101A3A]/75 p-4 sm:p-5 backdrop-blur-md">
              <div className="mb-1.5 flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.22em] text-[#C9A24B]">
                <Crown size={14} />
                <span style={{ fontFamily: '"Cinzel", Georgia, serif' }}>
                  CURATED WITH DEVOTION
                </span>
              </div>
              <p
                className="text-2xl font-semibold text-[#C9A24B]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                Tahera Kirmani &amp; Kumail Kirmani
              </p>
              <p className="mt-1 text-[14px] font-normal text-[#F5E6C8]/80">
                Bangalore, India • Custodians of Royal Nizami Recipes
              </p>
            </div>

            {/* Urdu Couplet Card */}
            <div className="rounded-lg border border-[#C9A24B]/25 border-l-2 border-l-[#C9A24B] bg-[#101A3A]/75 p-5 backdrop-blur-md">
              <blockquote
                className="text-xl font-medium italic leading-relaxed text-[#C9A24B]"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                &ldquo;Na sirf zaaika, na sirf khushboo ka safar hai,
                <br />
                Yeh Begum ki rasoi se tehzeeb ka asar hai.
                <br />
                Jo ek dafa is dastarkhwan ka mehmaan hua,
                <br />
                Uske dil mein Hyderabad umr bhar basar hai.&rdquo;
              </blockquote>
              <p
                className="mt-3 text-[13px] font-medium uppercase tracking-[0.22em] text-[#F5E6C8]/80"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                — Begum&apos;s Heritage Dastarkhwan
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Google Reviews Sliding Section */}
      <GoogleReviewsCarousel />
    </div>
  );
}
