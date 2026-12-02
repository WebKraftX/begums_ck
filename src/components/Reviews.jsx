import React, { useEffect, useRef, useState } from 'react';
import { Star, Quote, Crown, ExternalLink, MapPin } from 'lucide-react';
import { ROYAL_REVIEWS } from '../data/products';

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=begum%27s+authentic+hyderabadi+kitchen&oq=begums+authentic&gs_lcrp=EgZjaHJvbWUqCAgBEAAYFhgeMgYIABBFGDkyCAgBEAAYFhgeMgcIAhAAGO8FMgoIAxAAGKIEGIkFMgoIBBAAGKIEGIkFMgoIBRAAGIAEGKIE0gEJNzcwMmowajE1qAIIsAIB8QU4FggDFXVpFQ&sourceid=chrome&source=chrome.rb&ie=UTF-8#";

function getInitials(name) {
  if (!name) return 'B';
  const parts = name.split(/[\s&]+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export default function Reviews() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    const curr = sectionRef.current;
    if (curr) observer.observe(curr);

    return () => {
      if (curr) observer.unobserve(curr);
    };
  }, []);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className={`begums-section reviews-section section-divider-bottom mughal-watermark-bg ${inView ? 'is-inview' : ''}`}
    >
      <div className="radial-glow glow-gold-reviews blur-3xl" aria-hidden="true" />
      <div className="radial-glow glow-indigo-reviews blur-3xl" aria-hidden="true" />

      <div className="container">
        <div className="section-header-compact">
          <div className="section-pretitle">
            <Crown size={14} className="pretitle-icon" />
            <span>VERIFIED GOOGLE REVIEWS</span>
          </div>
          <h2 className="section-title font-royal">
            Words from <span className="gold-text">Our Guests</span>
          </h2>
          <div className="gold-decorative-divider">
            <span className="divider-line" />
            <span className="divider-emblem">❖</span>
            <span className="divider-line" />
          </div>
          <p className="section-subtitle-compact">
            Authentic 5-star praise from Bangalore families and patrons who experienced our royal Dum cooking.
          </p>
        </div>

        {/* 6 Google Review Cards Grid */}
        <div className="reviews-cards-grid reviews-google-grid">
          {ROYAL_REVIEWS.map((review, idx) => {
            const initials = getInitials(review.author);
            return (
              <article
                key={review.id}
                className={`review-card review-card-${(idx % 3) + 1} is-visible`}
              >
                <div className="review-top-bar">
                  <div className="review-stars-strip" aria-label={`Rating ${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={15}
                        className={`review-star star-pop-${starIdx + 1}`}
                      />
                    ))}
                  </div>
                  <span className="review-google-source">
                    {review.source || 'via Google'}
                  </span>
                </div>

                <div className="review-quote-top-left" aria-hidden="true">
                  <Quote size={20} className="review-gold-quote-icon" />
                </div>

                <h3 className="review-headline-quote font-royal">
                  "{review.headline}"
                </h3>

                <p className="review-detail-note">
                  {review.text}
                </p>

                <div className="review-signature-row">
                  <div className="review-avatar-circle font-royal" aria-hidden="true">
                    {initials}
                  </div>
                  <div className="review-author-meta">
                    <strong className="signature-name font-royal">{review.author}</strong>
                    <span className="signature-meta">★ 5.0 • {review.source || 'via Google'}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Google Review & Google Maps CTAs */}
        <div className="reviews-cta-row">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold reviews-google-btn"
          >
            <span>⭐ Read All Reviews on Google</span>
            <ExternalLink size={16} />
          </a>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-outline reviews-maps-btn"
          >
            <MapPin size={16} className="text-gold" />
            <span>View More Reviews on Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
