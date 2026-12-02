import { useState, useEffect, useId } from 'react'
import { Link } from 'react-router-dom'
import RoyalCrown from './RoyalCrown'

const MAIN_SLIDES = [
  {
    src: '/images/mutton-biryani.jpg',
    alt: 'Kachi Yaqni Biryani in hammered copper handi',
    name: 'KACHI YAQNI BIRYANI',
    subtitle: 'sealed & slow-cooked',
  },
  {
    src: '/images/pepper-mutton-chops.jpg',
    alt: 'Pepper Mutton Chops seared with Tellicherry peppercorns',
    name: 'PEPPER MUTTON CHOPS',
    subtitle: 'crushed black pepper & smoke',
  },
  {
    src: '/images/chicken-kebab.jpg',
    alt: 'Murgh Kebab glazed in Kashmiri saffron',
    name: 'MURGH KEBAB',
    subtitle: 'char-grilled on skewers',
  },
  {
    src: '/images/qubani-ka-meetha.jpg',
    alt: 'Qubani ka Meetha stewed with apricots and saffron cream',
    name: 'QUBANI KA MEETHA',
    subtitle: 'rich & nutty',
  },
]

const SPARKLE_STARS = [
  { top: '-10%', left: '78%', size: 9, dur: '3.6s', delay: '0s' },
  { top: '18%', right: '-12%', size: 8, dur: '4.4s', delay: '1.1s' },
  { bottom: '16%', left: '-12%', size: 10, dur: '4.8s', delay: '0.6s' },
  { bottom: '-6%', right: '76%', size: 8, dur: '3.9s', delay: '1.9s' },
]

const TOP_LEFT_SATELLITE_SLIDES = [
  { src: '/images/chicken-kebab.jpg', alt: 'Charcoal-grilled Murgh Kebab' },
  { src: '/images/banquet-legacy.jpg', alt: 'Royal Hyderabadi dastarkhwan spread' },
]

const BOTTOM_RIGHT_SATELLITE_SLIDES = [
  { src: '/images/chilli-chicken-dry.jpg', alt: 'Spiced Hyderabadi starter' },
  { src: '/images/zafrani-kheer.jpg', alt: 'Zafrani Kheer garnished with pistachios' },
]

const INTRO_TEXT = "HYDERABAD · SINCE THE NIZAM'S ERA"
const PARAGRAPH_WORDS =
  'The same sealed handi that once graced the royal daawat — slow-cooked overnight, opened only at your table.'.split(
    ' '
  )

const TRUST_CHIPS = ['100% Halal', 'Slow Dum', 'Pre-order Only']

const BULK_TITLE_WORDS = 'BULK ORDERS · 10 TO 500 GUESTS'.split(' ')

const FALLING_EMBERS = [
  { left: '4%', size: 2.5, dur: '6.2s', delay: '0s', sway: '16px' },
  { left: '10%', size: 3.5, dur: '10.5s', delay: '-3s', sway: '-14px' },
  { left: '16%', size: 2, dur: '7.4s', delay: '-5.5s', sway: '12px' },
  { left: '23%', size: 3, dur: '9.2s', delay: '-1.5s', sway: '-18px' },
  { left: '30%', size: 2.5, dur: '6.8s', delay: '-4.2s', sway: '15px' },
  { left: '38%', size: 4, dur: '11.5s', delay: '-7s', sway: '-12px' },
  { left: '45%', size: 2, dur: '5.8s', delay: '-2.8s', sway: '18px' },
  { left: '53%', size: 3, dur: '8.6s', delay: '-6.1s', sway: '-16px' },
  { left: '61%', size: 2.5, dur: '7.1s', delay: '-1.9s', sway: '14px' },
  { left: '68%', size: 3.5, dur: '10.2s', delay: '-4.8s', sway: '-15px' },
  { left: '75%', size: 2, dur: '6.4s', delay: '-8.5s', sway: '13px' },
  { left: '83%', size: 3, dur: '9.6s', delay: '-3.4s', sway: '-17px' },
  { left: '89%', size: 2.5, dur: '7.8s', delay: '-5.9s', sway: '12px' },
  { left: '95%', size: 3.5, dur: '11s', delay: '-1.1s', sway: '-14px' },
]

const TWINKLE_STARS = [
  { left: '7%', top: '16%', size: 2, dur: '3.2s', delay: '0s' },
  { left: '15%', top: '44%', size: 1.5, dur: '4.1s', delay: '0.8s' },
  { left: '21%', top: '76%', size: 2.5, dur: '3.6s', delay: '1.5s' },
  { left: '32%', top: '24%', size: 2, dur: '4.5s', delay: '0.4s' },
  { left: '42%', top: '62%', size: 1.5, dur: '3.4s', delay: '2.1s' },
  { left: '49%', top: '14%', size: 3, dur: '4.8s', delay: '1.1s' },
  { left: '58%', top: '82%', size: 2, dur: '3.7s', delay: '0.6s' },
  { left: '65%', top: '28%', size: 1.5, dur: '4.3s', delay: '1.9s' },
  { left: '73%', top: '52%', size: 2.5, dur: '3.5s', delay: '2.6s' },
  { left: '80%', top: '18%', size: 2, dur: '4.6s', delay: '0.3s' },
  { left: '87%', top: '66%', size: 1.5, dur: '3.9s', delay: '1.4s' },
  { left: '92%', top: '36%', size: 2.5, dur: '4.2s', delay: '2.3s' },
  { left: '28%', top: '88%', size: 2, dur: '3.8s', delay: '1.7s' },
]

const COMET_STREAKS = [
  { left: '12%', top: '8%', dur: '5.5s', delay: '1.2s' },
  { left: '52%', top: '4%', dur: '6.8s', delay: '3.6s' },
  { left: '74%', top: '18%', dur: '4.8s', delay: '0.4s' },
]

const BOKEH_ORBS = [
  { left: '14%', bottom: '-12px', size: 8, dur: '24s', delay: '0s' },
  { left: '38%', bottom: '-16px', size: 10, dur: '28s', delay: '-7s' },
  { left: '58%', bottom: '-10px', size: 6, dur: '22s', delay: '-14s' },
  { left: '78%', bottom: '-14px', size: 9, dur: '26s', delay: '-4s' },
  { left: '91%', bottom: '-12px', size: 7, dur: '25s', delay: '-11s' },
]

const PILL_BURST_EMBERS = [
  { left: '22%', x: '-16px', y: '-38px', delay: '0ms' },
  { left: '44%', x: '-6px', y: '-46px', delay: '70ms' },
  { left: '62%', x: '10px', y: '-42px', delay: '40ms' },
  { left: '80%', x: '18px', y: '-34px', delay: '110ms' },
]

function OctagonFrame({
  slides,
  activeIndex,
  className = '',
  strokeDelay = '950ms',
  isHovered = false,
  gradientIdPrefix,
  showOutline = true,
  outlineClassName = '',
}) {
  const uid = useId().replace(/:/g, '')
  const gradId = `${gradientIdPrefix || 'octGrad'}-${uid}`

  return (
    <div className={`relative ${className}`}>
      {/* Clipped bright dish photography — NEVER rotates */}
      <div
        className="relative w-full h-full overflow-hidden"
        style={{
          clipPath:
            'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
        }}
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              style={{ filter: 'brightness(1.05) saturate(1.1)' }}
            />
          )
        })}

        {/* Max 20% bottom-only vignette; zero navy tinting over food */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0A1128]/20 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Exact 1.5px gold outline sitting directly ON the octagon edge (satellites) */}
      {showOutline && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`pointer-events-none absolute inset-0 w-full h-full overflow-visible transition-all duration-500 ${outlineClassName}`}
          style={{
            filter: isHovered
              ? 'drop-shadow(0 0 14px rgba(201,162,75,0.65))'
              : 'drop-shadow(0 0 6px rgba(201,162,75,0.22))',
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C9A24B" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#E8C87A" stopOpacity="1" />
              <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <polygon
            points="30,0 70,0 100,30 100,70 70,100 30,100 0,70 0,30"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={isHovered ? '2' : '1.5'}
            vectorEffect="non-scaling-stroke"
            className="hero-octagon-stroke-draw"
            style={{ '--stroke-delay': strokeDelay }}
          />
        </svg>
      )}
    </div>
  )
}

function OctagonLineRing({
  sizeClass,
  strokeWidth = '1.25',
  opacity = 0.9,
  baseRot = '0deg',
  ringClass = '',
  ringDur = '40s',
  strokeDelay = '950ms',
  isHovered = false,
  gradientIdPrefix,
}) {
  const uid = useId().replace(/:/g, '')
  const gradId = `${gradientIdPrefix}-${uid}`

  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${sizeClass}`}
      aria-hidden="true"
    >
      <div
        className="w-full h-full oct-ring-load-in"
        style={{ '--ring-enter-delay': strokeDelay }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`w-full h-full overflow-visible transition-all duration-500 ${ringClass}`}
          style={{
            opacity,
            '--base-rot': baseRot,
            '--ring-dur': ringDur,
            filter: isHovered
              ? 'drop-shadow(0 0 12px rgba(232,200,122,0.55))'
              : 'drop-shadow(0 0 4px rgba(201,162,75,0.2))',
          }}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C9A24B" />
              <stop offset="50%" stopColor="#E8C87A" />
              <stop offset="100%" stopColor="#C9A24B" />
            </linearGradient>
          </defs>
          <polygon
            points="30,0 70,0 100,30 100,70 70,100 30,100 0,70 0,30"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={strokeWidth}
            vectorEffect="non-scaling-stroke"
            className="hero-octagon-stroke-draw"
            style={{ '--stroke-delay': strokeDelay }}
          />
        </svg>
      </div>
    </div>
  )
}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [prevSlide, setPrevSlide] = useState(null)
  const [satSlide, setSatSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [btnRippleKey, setBtnRippleKey] = useState(0)

  const goToSlide = (nextIdx) => {
    setActiveSlide((current) => {
      if (current === nextIdx) return current
      setPrevSlide(current)
      return nextIdx
    })
  }

  useEffect(() => {
    if (isPaused) return undefined
    const timer = setInterval(() => {
      setActiveSlide((current) => {
        setPrevSlide(current)
        return (current + 1) % MAIN_SLIDES.length
      })
    }, 4000)
    return () => clearInterval(timer)
  }, [isPaused])

  useEffect(() => {
    if (isPaused) return undefined
    let intervalId
    const timeoutId = setTimeout(() => {
      setSatSlide((prev) => (prev + 1) % TOP_LEFT_SATELLITE_SLIDES.length)
      intervalId = setInterval(() => {
        setSatSlide((prev) => (prev + 1) % TOP_LEFT_SATELLITE_SLIDES.length)
      }, 6000)
    }, 2000)
    return () => {
      clearTimeout(timeoutId)
      if (intervalId) clearInterval(intervalId)
    }
  }, [isPaused])

  return (
    <section
      className="relative lg:min-h-[calc(100vh-114px)] flex items-center overflow-hidden bg-[#0A1128] py-6 sm:py-10 lg:py-0"
      aria-label="Begum's Royal Hyderabadi Cuisine"
    >
      {/* Full-bleed atmospheric palace background with dark navy vignette */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/mutton-biryani.jpg"
          alt=""
          className="w-full h-full object-cover opacity-35 animate-hero-ken-burns-20"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,17,40,0.95) 0%, rgba(10,17,40,0.88) 46%, rgba(10,17,40,0.68) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,17,40,0.85) 0%, rgba(10,17,40,0.08) 22%, rgba(10,17,40,0.08) 78%, rgba(10,17,40,0.95) 100%)',
          }}
        />
      </div>

      {/* 14 Falling golden embers + 5 slowly rising bokeh orbs behind text */}
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden="true">
        {FALLING_EMBERS.map((ember, idx) => (
          <span
            key={`fall-${idx}`}
            className="hero-ember-fall absolute top-0 rounded-full bg-[#E8C87A]"
            style={{
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              boxShadow: '0 0 8px rgba(232, 200, 122, 0.85)',
              '--ember-dur': ember.dur,
              '--ember-delay': ember.delay,
              '--ember-sway': ember.sway,
            }}
          />
        ))}
        {BOKEH_ORBS.map((orb, idx) => (
          <span
            key={`orb-${idx}`}
            className="hero-bokeh-orb absolute rounded-full bg-[#C9A24B] blur-[3px]"
            style={{
              left: orb.left,
              bottom: orb.bottom,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              opacity: 0.05,
              '--orb-dur': orb.dur,
              '--orb-delay': orb.delay,
            }}
          />
        ))}
        {TWINKLE_STARS.map((star, idx) => (
          <span
            key={`star-${idx}`}
            className="oct-star-twinkle absolute rounded-full bg-[#F5E6C8]"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: '0 0 6px rgba(232,200,122,0.75)',
              '--twinkle-dur': star.dur,
              '--twinkle-delay': star.delay,
            }}
          />
        ))}
        {COMET_STREAKS.map((comet, idx) => (
          <span
            key={`comet-${idx}`}
            className="hero-comet-streak absolute h-[1.5px] w-[150px] rounded-full opacity-0"
            style={{
              left: comet.left,
              top: comet.top,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(201,162,75,0.45) 55%, rgba(245,230,200,0.95) 100%)',
              boxShadow: '0 0 8px rgba(232,200,122,0.55)',
              '--comet-dur': comet.dur,
              '--comet-delay': comet.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-10 lg:px-12 py-4 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* LEFT TEXT BLOCK — Emotional, staggered royal typography */}
          <div className="relative lg:col-span-5 text-left">
            {/* Small gold intro line — fluid clamp(), clean wrap at ·, "Nizam's Era" in cursive gold */}
            <div className="mb-5">
              <p
                className="font-cinzel flex flex-wrap items-baseline gap-x-2 text-[#C9A24B] uppercase tracking-[0.14em] sm:tracking-[0.28em]"
                style={{ fontSize: 'clamp(11px, 2.5vw, 14px)' }}
                aria-label={INTRO_TEXT}
              >
                <span className="whitespace-nowrap">HYDERABAD ·</span>
                <span className="whitespace-nowrap">SINCE THE</span>
                <span className="font-cursive-gold inline-block whitespace-nowrap normal-case tracking-[0.04em] text-[1.45em] leading-[1.4] pt-1 pb-0.5">
                  Nizam&apos;s Era
                </span>
              </p>
            </div>

            {/* Main headline — fluid clamp(34px, 8vw, 76px), "remembered." in Great Vibes gold gradient */}
            <h1
              className="font-cormorant font-semibold text-[#F5E6C8] tracking-[-0.01em] max-w-[480px] mb-8 sm:mb-9"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 600,
                fontSize: 'clamp(34px, 8vw, 76px)',
                lineHeight: 1.05,
              }}
            >
              <span
                className="block hero-headline-blur-rise"
                style={{ '--stagger-delay': '250ms' }}
              >
                Some dishes
              </span>
              <span
                className="block hero-headline-blur-rise"
                style={{ '--stagger-delay': '450ms' }}
              >
                are cooked.
              </span>
              <span
                className="block hero-headline-blur-rise mt-1"
                style={{ '--stagger-delay': '650ms' }}
              >
                Others are{' '}
                <span className="relative inline-block">
                  <span className="font-cursive-gold inline-block text-[1.18em] leading-[1.15] pt-1 pr-1">
                    Remembered.
                  </span>
                  <svg
                    viewBox="0 0 280 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full h-[10px] overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 10 C 75 2, 185 2, 276 8"
                      stroke="#C9A24B"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      className="hero-underline-draw"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            {/* Emotional paragraph — crisp 1-line on mobile, full word-by-word on desktop */}
            <p
              className="sm:hidden font-jost font-normal leading-[1.55] text-[#F5E6C8]/88 mb-4"
              style={{ fontSize: '14px' }}
            >
              The same sealed handi that once graced the royal daawat.
            </p>
            <p
              className="hidden sm:block font-jost font-normal leading-[1.7] text-[#F5E6C8]/88 max-w-[44ch] mb-6"
              style={{ fontSize: 'clamp(14px, 3.5vw, 18px)' }}
            >
              {PARAGRAPH_WORDS.map((word, idx) => (
                <span
                  key={idx}
                  className="hero-word-fade"
                  style={{ '--word-delay': `${780 + idx * 20}ms` }}
                >
                  {word}
                  {idx < PARAGRAPH_WORDS.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>

            {/* Clipped-corner royal bulk-order callout card */}
            <div
              className="group/bulk relative max-w-[490px] mb-5 sm:mb-7 bulk-card-unfold transition-transform duration-300 hover:-translate-y-0.5"
              style={{ '--bulk-delay': '1140ms' }}
            >
              {/* Clipped-corner background + 8s shimmer sweep */}
              <div
                className="relative overflow-hidden px-4 py-3.5 sm:px-5 sm:py-4 transition-shadow duration-300 group-hover/bulk:shadow-[0_0_28px_rgba(201,162,75,0.22)]"
                style={{
                  clipPath:
                    'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
                  background:
                    'linear-gradient(135deg, rgba(20,30,60,0.68) 0%, rgba(16,26,58,0.56) 100%)',
                }}
              >
                {/* Faint 8s gold shimmer sweep */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E8C87A] to-transparent opacity-0 bulk-card-shimmer-8s"
                  aria-hidden="true"
                />

                {/* One-time gold clipped-corner border trace + 8s traveling border light */}
                <svg
                  viewBox="0 0 400 120"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <polygon
                    points="12,0.5 388,0.5 399.5,12 399.5,108 388,119.5 12,119.5 0.5,108 0.5,12"
                    fill="none"
                    stroke="#C9A24B"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                    className="bulk-card-border-trace transition-all duration-300 group-hover/bulk:stroke-[#E8C87A] group-hover/bulk:stroke-opacity-95"
                  />
                  <polygon
                    points="12,0.5 388,0.5 399.5,12 399.5,108 388,119.5 12,119.5 0.5,108 0.5,12"
                    fill="none"
                    stroke="#F5E6C8"
                    strokeOpacity="0.85"
                    strokeWidth="1.4"
                    vectorEffect="non-scaling-stroke"
                    className="bulk-border-travel-8s"
                  />
                </svg>

                <div className="relative z-10 flex items-start gap-4">
                  {/* Left crown inside small octagon outline — drops in with bounce + one-time ripple + idle halo */}
                  <div className="relative flex items-center justify-center w-10 h-10 shrink-0 mt-0.5 crown-drop-bounce">
                    <span
                      className="crown-ripple-once pointer-events-none absolute inset-0 rounded-full border border-[#E8C87A]"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-center justify-center w-full h-full crown-oct-glow">
                      <svg
                        viewBox="0 0 40 40"
                        className="absolute inset-0 w-full h-full"
                        aria-hidden="true"
                      >
                        <polygon
                          points="12,1 28,1 39,12 39,28 28,39 12,39 1,28 1,12"
                          fill="rgba(201,162,75,0.08)"
                          stroke="#C9A24B"
                          strokeWidth="1.2"
                        />
                      </svg>
                      <RoyalCrown size={16} className="relative text-[#C9A24B]" hoverTilt={true} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-jost font-medium text-[17px] sm:text-[18px] leading-[1.35] text-[#F5E6C8]">
                      Hosting a family daawat, wedding, or party?
                    </p>
                    <p
                      className="font-cinzel font-semibold text-[17px] sm:text-[20px] leading-[1.3] tracking-[0.12em] mt-1"
                      style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                    >
                      {BULK_TITLE_WORDS.map((word, idx) => (
                        <span
                          key={idx}
                          className="hero-word-fade hero-callout-gold-shimmer"
                          style={{ '--word-delay': `${1250 + idx * 55}ms` }}
                        >
                          {word}
                          {idx < BULK_TITLE_WORDS.length - 1 ? '\u00A0' : ''}
                        </span>
                      ))}
                    </p>
                    <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                      <p
                        className="font-cormorant italic text-[16px] leading-[1.3] text-[#F5E6C8]/70"
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                      >
                        Sealed handis, delivered royal-style to your door.
                      </p>
                      <Link
                        to="/contact"
                        className="btn-gold-sheen group/link relative inline-flex items-center gap-1 font-cinzel text-[11px] uppercase tracking-[0.18em] text-[#C9A24B] hover:text-[#E8C87A] transition-colors shrink-0 pb-0.5 px-1"
                      >
                        <span>Plan your daawat</span>
                        <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                          →
                        </span>
                        <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#E8C87A] transition-transform duration-300 group-hover/link:scale-x-100" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust chips — staggered 100ms, tiny crown at top-left, 12% gold tint on hover, 7s idle sparkle */}
            <div className="mb-8 flex flex-wrap items-center gap-2.5">
              {TRUST_CHIPS.map((chip, idx) => (
                <span
                  key={chip}
                  className="group/chip trust-chip-fade relative inline-flex items-center gap-1.5 overflow-hidden rounded-[2px] border border-[#C9A24B]/40 bg-transparent px-3 py-1 font-cinzel text-[11px] uppercase tracking-[0.18em] text-[#F5E6C8]/85 transition-all duration-300 hover:border-[#C9A24B] hover:bg-[#C9A24B]/12 hover:text-[#F5E6C8]"
                  style={{ '--chip-delay': `${1360 + idx * 100}ms` }}
                >
                  <span
                    className="chip-sparkle-7s pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F5E6C8]/60 to-transparent opacity-0"
                    style={{ '--chip-sparkle-delay': `${2 + idx * 1.6}s` }}
                    aria-hidden="true"
                  />
                  <RoyalCrown size={10} className="relative z-10 text-[#C9A24B]/85" />
                  <span className="relative z-10">{chip}</span>
                </span>
              ))}
            </div>

            {/* Action buttons — single row, 4s breath + hover shine + click ripple, ghost hover fill + arrow slide */}
            <div
              className="flex flex-wrap sm:flex-nowrap items-center gap-4 hero-btn-rise"
              style={{ '--btn-delay': '1620ms' }}
            >
              <Link
                to="/menu"
                onClick={() => setBtnRippleKey((k) => k + 1)}
                className="btn-gold-sheen btn-gold-breath-4s relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap px-[clamp(18px,4vw,28px)] py-[clamp(11px,2.5vw,14px)] rounded-[3px] bg-[#C9A24B] text-[#0A1128] font-cinzel font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D8B45E]"
                style={{ fontSize: 'clamp(13px, 3vw, 15px)' }}
              >
                {btnRippleKey > 0 && (
                  <span
                    key={btnRippleKey}
                    className="stepper-ripple-ring pointer-events-none absolute inset-0 bg-[#F5E6C8]/45"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">Taste the Royal Menu</span>
              </Link>
              <Link
                to="/legacy"
                className="group/story inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-[clamp(18px,4vw,28px)] py-[clamp(11px,2.5vw,14px)] rounded-[3px] border border-[#C9A24B]/60 text-[#F5E6C8] font-cinzel tracking-[0.16em] sm:tracking-[0.2em] uppercase transition-all duration-300 hover:border-[#C9A24B] hover:text-[#C9A24B] hover:bg-[#C9A24B]/10"
                style={{ fontSize: 'clamp(13px, 3vw, 15px)' }}
              >
                <span>Our Story</span>
                <span className="inline-block transition-transform duration-300 group-hover/story:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE — Layered Rotating Octagon Showcase */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center w-full max-w-full">
            <div
              className={`hero-carousel relative flex items-center justify-center w-full max-w-[560px] pt-4 pb-12 sm:py-8 overflow-hidden sm:overflow-visible hero-octagon-enter ${isPaused ? 'oct-cluster-hovered' : ''
                }`}
              style={{ '--oct-delay': '850ms' }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Ambient breathing gold radial glow (opacity 0.1 -> 0.16, 6s) */}
              <div
                className="pointer-events-none absolute inset-0 m-auto w-[min(85vw,430px)] h-[min(85vw,430px)] rounded-full blur-3xl oct-ambient-breathe"
                style={{
                  background: 'radial-gradient(circle, #C9A24B 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              {/* 4 restrained 4-point gold star twinkles outside 30px buffer */}
              {SPARKLE_STARS.map((star, idx) => (
                <svg
                  key={idx}
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute oct-star-twinkle"
                  style={{
                    top: star.top,
                    bottom: star.bottom,
                    left: star.left,
                    right: star.right,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    '--twinkle-dur': star.dur,
                    '--twinkle-delay': star.delay,
                  }}
                  aria-hidden="true"
                >
                  <path
                    d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z"
                    fill="#E8C87A"
                  />
                </svg>
              ))}

              {/* Cluster wrapper */}
              <div className="relative flex items-center justify-center">
                {/* Top-left overlapping satellite octagon — scaled & tucked inside mobile viewport */}
                <div
                  className="absolute top-1 left-0 sm:-top-8 sm:-left-10 z-20 sat-fall-left"
                  style={{ filter: 'drop-shadow(0 16px 28px rgba(5,9,22,0.88))' }}
                >
                  <div className="sat-float-7s">
                    <OctagonFrame
                      slides={TOP_LEFT_SATELLITE_SLIDES}
                      activeIndex={satSlide % TOP_LEFT_SATELLITE_SLIDES.length}
                      className="w-[72px] h-[72px] sm:w-[155px] sm:h-[155px] lg:w-[180px] lg:h-[180px]"
                      strokeDelay="1100ms"
                      gradientIdPrefix="satTopLeft"
                      outlineClassName="sat-land-glow-left"
                    />
                  </div>
                </div>

                {/* Main center octagon (~440px desktop, min(78vw,310px) mobile so outer rings fit 92vw) */}
                <div className="relative z-10">
                  <OctagonFrame
                    slides={MAIN_SLIDES}
                    activeIndex={activeSlide}
                    className="w-[min(78vw,310px)] h-[min(78vw,310px)] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px]"
                    showOutline={true}
                    strokeDelay="900ms"
                    isHovered={isPaused}
                    gradientIdPrefix="mainOct"
                  />

                  {/* Subtle expanding gold ring ripple on each slide change */}
                  <svg
                    key={`ripple-${activeSlide}`}
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full overflow-visible oct-ripple-pulse"
                    aria-hidden="true"
                  >
                    <polygon
                      points="30,0 70,0 100,30 100,70 70,100 30,100 0,70 0,30"
                      fill="none"
                      stroke="#E8C87A"
                      strokeWidth="1.2"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* 2 tightly layered rotating SVG octagon line rings hugging the main octagon */}
                  <OctagonLineRing
                    sizeClass="w-[calc(100%+20px)] h-[calc(100%+20px)]"
                    strokeWidth="1.5"
                    opacity={0.8}
                    baseRot="20deg"
                    ringClass="oct-ring-spin-cw"
                    ringDur="30s"
                    strokeDelay="950ms"
                    isHovered={isPaused}
                    gradientIdPrefix="octTightInner"
                  />
                  <OctagonLineRing
                    sizeClass="w-[calc(100%+32px)] h-[calc(100%+32px)]"
                    strokeWidth="1"
                    opacity={0.5}
                    baseRot="40deg"
                    ringClass="oct-ring-spin-ccw"
                    ringDur="45s"
                    strokeDelay="1100ms"
                    isHovered={isPaused}
                    gradientIdPrefix="octTightOuter"
                  />
                </div>

                {/* Dish name pill + slide-change ember burst (z-30 ABOVE satellites so never clipped) */}
                <div className="absolute bottom-2 sm:-bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center w-[90%] sm:w-max">
                  <div
                    key={`burst-${activeSlide}`}
                    className="pointer-events-none absolute -top-2 inset-x-0 h-8"
                    aria-hidden="true"
                  >
                    {PILL_BURST_EMBERS.map((b, i) => (
                      <span
                        key={i}
                        className="pill-ember-burst absolute top-2 h-1.5 w-1.5 rounded-full bg-[#E8C87A]"
                        style={{
                          left: b.left,
                          boxShadow: '0 0 6px rgba(232,200,122,0.9)',
                          '--burst-x': b.x,
                          '--burst-y': b.y,
                          '--burst-delay': b.delay,
                        }}
                      />
                    ))}
                  </div>
                  <div
                    key={`pill-${activeSlide}`}
                    className="dish-pill-sweep relative flex items-center justify-center gap-2 sm:gap-2.5 px-3 sm:px-5 py-1.5 rounded-full bg-[#0A1128]/95 border border-[#C9A24B]/55 max-w-[90%] sm:max-w-none"
                  >
                    <span
                      key={`star-l-${activeSlide}`}
                      className="dish-star-spin text-[#C9A24B] text-[9px] sm:text-[10px] shrink-0"
                      aria-hidden="true"
                    >
                      ✦
                    </span>

                    <span className="relative inline-grid items-center justify-items-center text-center">
                      {prevSlide !== null && prevSlide !== activeSlide && (
                        <span
                          key={`out-${prevSlide}-${activeSlide}`}
                          className="col-start-1 row-start-1 font-cinzel text-[#C9A24B] uppercase tracking-[0.12em] sm:tracking-[0.2em] leading-snug dish-name-out"
                          style={{ fontSize: 'clamp(12px, 3.8vw, 15px)' }}
                          aria-hidden="true"
                        >
                          {MAIN_SLIDES[prevSlide].name}
                        </span>
                      )}
                      <span
                        key={`in-${activeSlide}`}
                        className="col-start-1 row-start-1 font-cinzel text-[#C9A24B] uppercase tracking-[0.12em] sm:tracking-[0.2em] leading-snug dish-name-in"
                        style={{ fontSize: 'clamp(12px, 3.8vw, 15px)' }}
                      >
                        {MAIN_SLIDES[activeSlide].name}
                      </span>
                    </span>

                    <span
                      key={`star-r-${activeSlide}`}
                      className="dish-star-spin text-[#C9A24B] text-[9px] sm:text-[10px] shrink-0"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                  </div>
                </div>

                {/* Bottom-right overlapping satellite octagon — kept inside mobile viewport */}
                <div
                  className="absolute bottom-5 -right-4 sm:-bottom-6 sm:-right-8 z-20 sat-fall-right"
                  style={{ filter: 'drop-shadow(0 16px 28px rgba(5,9,22,0.88))' }}
                >
                  <div className="sat-float-9s">
                    <OctagonFrame
                      slides={BOTTOM_RIGHT_SATELLITE_SLIDES}
                      activeIndex={satSlide % BOTTOM_RIGHT_SATELLITE_SLIDES.length}
                      className="w-[68px] h-[68px] sm:w-[120px] sm:h-[120px] lg:w-[140px] lg:h-[140px]"
                      strokeDelay="1250ms"
                      gradientIdPrefix="satBottomRight"
                      outlineClassName="sat-land-glow-right"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Progress dots — active dot fills left-to-right over 4s */}
            <div
              className="mt-9 flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Featured dishes"
            >
              {MAIN_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide
                return (
                  <button
                    key={slide.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.name}`}
                    onClick={() => goToSlide(idx)}
                    className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${isActive
                      ? 'w-7 bg-[#C9A24B]/25 shadow-[0_0_10px_rgba(201,162,75,0.45)]'
                      : 'w-2 bg-[#C9A24B]/35 hover:bg-[#C9A24B]/70'
                      }`}
                  >
                    {isActive && (
                      <span
                        key={`prog-${activeSlide}`}
                        className={`block h-full w-full rounded-full bg-[#C9A24B] hero-progress-bar ${isPaused ? 'is-paused' : ''
                          }`}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
