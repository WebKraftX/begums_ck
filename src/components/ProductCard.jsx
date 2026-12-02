import React, { useState } from 'react';
import { Users, Sparkles, Quote } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

const KG_OPTIONS = [1, 3, 5, 10];

export default function ProductCard({ product, onOpenDetails }) {
  const [selectedKg, setSelectedKg] = useState(1);

  const {
    id,
    name,
    price,
    unit = '/kg',
    serves = '1 kg serves 6–8 pax',
    isVeg,
    description,
    desc,
    image,
    badge,
    quoteBadge
  } = product;

  const totalPrice = price * selectedKg;
  const hasComplimentaryExtra = selectedKg >= 5;

  const whatsappMessage = `Hello Begum's Authentic Hyderabadi Kitchen, I would like to reserve:\n\n• Dish: ${name}\n• Weight: ${selectedKg} kg${hasComplimentaryExtra ? ' (+ ½ kg complimentary Shahi Extra)' : ''}\n• Estimated Total: ${formatPrice(totalPrice)}\n\nPlease confirm availability for my dastarkhwan.`;
  const whatsappUrl = `https://wa.me/919845012345?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <article
      className={`menu-card reveal ${id.includes('qubani') || id.includes('zafrani') ? 'menu-card-dessert' : ''}`}
      id={`product-${id}`}
    >
      {/* Small Gold Diamond Icon that sparkles once in corner on entrance */}
      <span className="card-corner-sparkle" aria-hidden="true">✦</span>

      {/* Royal Photo Frame: 4:5 aspect ratio */}
      {image && (
        <div className="menu-card-frame">
          <div
            className="menu-card-media"
            onClick={() => onOpenDetails && onOpenDetails(product)}
            title={`View details of ${name}`}
          >
            <img
              src={image}
              alt={name}
              className="menu-card-img"
              loading="lazy"
            />

            {/* Veg / Non-Veg Indicator */}
            <div
              className={`diet-badge ${isVeg ? 'diet-veg' : 'diet-nonveg'}`}
              title={isVeg ? 'Pure Veg' : 'Non-Veg'}
            >
              <span className="diet-dot" />
            </div>

            {/* Optional Ribbon Badge */}
            {badge && (
              <span className="card-ribbon-badge">
                {badge}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Small Gold ✦ Ornament Centered Between Image and Name */}
      <div className="menu-card-ornament" aria-hidden="true">
        <span className="ornament-line" />
        <span className="ornament-star">✦</span>
        <span className="ornament-line" />
      </div>

      {/* Card Content */}
      <div className="menu-card-body">
        <h3
          className="card-title font-royal"
          onClick={() => onOpenDetails && onOpenDetails(product)}
        >
          {name}
        </h3>

        {/* Optional Google Review Quote Badge (e.g. Mutton Nihari) */}
        {quoteBadge && (
          <div className="card-quote-badge">
            <Quote size={11} />
            <span>{quoteBadge}</span>
          </div>
        )}

        {/* Description */}
        <p className="card-desc">{desc || description}</p>

        {/* Serves Note */}
        <div className="card-serves-inline">
          <Users size={12} className="text-gold" />
          <span>{serves}</span>
        </div>

        {/* Price Row */}
        <div className="card-price-row">
          <div className="card-price-group">
            <span className="card-price font-royal">{formatPrice(price)}</span>
            <span className="card-unit">{unit}</span>
          </div>
          {selectedKg > 1 && (
            <span className="card-selected-total">
              Total: <strong>{formatPrice(totalPrice)}</strong> ({selectedKg} kg)
            </span>
          )}
        </div>

        {/* kg Selector (1 / 3 / 5 / 10 kg) */}
        <div className="card-kg-selector" role="group" aria-label={`Select weight for ${name}`}>
          {KG_OPTIONS.map((kg) => {
            const isActive = selectedKg === kg;
            return (
              <button
                key={kg}
                type="button"
                className={`kg-pill-btn ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedKg(kg)}
                aria-pressed={isActive}
              >
                {kg} kg
              </button>
            );
          })}
        </div>

        {/* 5kg+ Complimentary Note */}
        <div className={`card-extra-note ${hasComplimentaryExtra ? 'is-unlocked' : ''}`}>
          <Sparkles size={11} />
          <span>5kg+ gets ½ kg complimentary Shahi Extra</span>
        </div>

        {/* Reserve This Handi CTA -> WhatsApp with dish + weight pre-filled */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-reserve-handi"
          aria-label={`Reserve ${selectedKg} kg of ${name} on WhatsApp`}
        >
          <span>Reserve This Handi →</span>
        </a>
      </div>
    </article>
  );
}
