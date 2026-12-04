import React from 'react';
import { Link } from 'react-router-dom';
import { Crown } from 'lucide-react';
import { CHAPTER_MENU } from '../data/menuData';
import { GoldDivider, RevealBlock, SectionHeading } from '../components/RoyalOrnaments';
import HeroSection from '../components/HeroSection';
import GoogleReviewsCarousel from '../components/GoogleReviewsCarousel';
import RoyalCrown from '../components/RoyalCrown';

const HOME_CATEGORIES = [
  {
    id: 'starters',
    name: 'Starters',
    badge: 'SMOKE & FIRE',
    image: '/images/chicken-kebab.jpg',
    description:
      'Charcoal-seared kebabs, pepper-crusted chops, and fiery Hyderabadi starters steeped overnight in saffron and royal spices.',
  },
  {
    id: 'gravies',
    name: 'Mughlai Gravies',
    badge: 'ROYAL HANDIS',
    image: '/images/mutton-nihari.jpg',
    description:
      'Velvety makhani, slow-dum koormas, and overnight-simmered marrow nihari finished with saffron and whole garam masala.',
  },
  {
    id: 'dum-biryani',
    name: 'Biryani & Rice',
    badge: 'CROWN SIGNATURE',
    image: '/images/mutton-biryani.jpg',
    description:
      'Aged basmati layered with marinated chicken and saffron — sealed and slow-cooked on dum.',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    badge: 'SHAHI MEETHA',
    image: '/images/qubani-ka-meetha.jpg',
    description:
      'Slow-reduced saffron kheer and royal stewed apricots crowned with malai, crafted the Nizami way.',
  },
];

export default function HomePage() {
  const categories = HOME_CATEGORIES.map((cat) => {
    const chapter = CHAPTER_MENU.find((c) => c.id === cat.id);
    return {
      ...cat,
      count: chapter ? chapter.items.length : 0,
    };
  });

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

          <div className="home-category-grid grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {categories.map((cat) => (
              <RevealBlock key={cat.id} className="h-full">
                <Link
                  to={`/menu#${cat.id}`}
                  className="royal-card-surface group flex h-full flex-col overflow-hidden p-2.5 sm:p-4 transition-[transform,border-color,box-shadow] duration-[600ms] ease-out hover:-translate-y-[2px]"
                >
                <div className="home-cat-img-box relative mb-2.5 sm:mb-4 h-[160px] sm:h-auto sm:aspect-[4/5] w-full overflow-hidden rounded-t-lg rounded-b-sm border border-[#C9A24B]/25 bg-[#0A1128]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    className="font-cinzel absolute top-2 left-2 sm:top-3 sm:left-3 z-10 inline-flex items-center border border-[#C9A24B] bg-[#0A1128]/90 px-1.5 py-0.5 sm:px-2 sm:py-0.5 text-[8px] sm:text-[9.5px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] whitespace-nowrap text-[#E8C87A] backdrop-blur-md"
                    style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                  >
                    {cat.badge}
                  </span>
                </div>

                <h3
                  className="font-cormorant mb-1 sm:mb-2 text-[20px] font-semibold leading-[1.2] text-[#E8C87A] sm:text-[28px]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {cat.name}
                </h3>
                <p
                  className="font-jost mb-3 sm:mb-4 line-clamp-2 min-h-[36px] sm:min-h-[48px] text-[12.5px] font-light leading-[1.45] text-[#F5E6C8]/80 sm:text-[14.5px]"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  {cat.description}
                </p>

                <div className="mt-auto flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between border-t border-[#C9A24B]/25 pt-2.5 sm:pt-3.5">
                  <span
                    className="font-cinzel font-lining-nums text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#C9A24B]/85"
                    style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                  >
                    {cat.count} {cat.count === 1 ? 'DISH' : 'DISHES'}
                  </span>
                  <span
                    className="home-view-menu-btn font-cinzel inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-[#C9A24B] px-3 py-1.5 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] whitespace-nowrap text-[#E8C87A] transition-colors duration-300 group-hover:bg-[#C9A24B]/20"
                    style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                  >
                    <span>View Menu</span>
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </RevealBlock>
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
