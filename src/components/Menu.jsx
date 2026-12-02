import React, { useState, useMemo } from 'react';
import { Crown, Sparkles, Search, X } from 'lucide-react';
import { MENU } from '../data/menuData';
import ProductCard from './ProductCard';

export default function Menu({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetails
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU.filter(
      (section) => activeCategory === 'all' || section.id === activeCategory
    )
      .map((section) => {
        const filteredGroups = section.groups
          .map((group) => {
            const items = group.items.filter((item) => {
              if (!query) return true;
              return (
                item.name.toLowerCase().includes(query) ||
                item.desc.toLowerCase().includes(query) ||
                group.type.toLowerCase().includes(query) ||
                section.label.toLowerCase().includes(query) ||
                section.sub.toLowerCase().includes(query)
              );
            });
            return { ...group, items };
          })
          .filter((group) => group.items.length > 0);

        return { ...section, groups: filteredGroups };
      })
      .filter((section) => section.groups.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="begums-section begums-menu-section section-divider-bottom">
      <div className="container">
        {/* Section Header */}
        <div className="section-header-compact">
          <div className="section-pretitle">
            <Crown size={14} className="text-gold" />
            <span>AUTHENTIC HYDERABADI TASTE</span>
          </div>
          <h2 className="section-title font-royal">
            Shahi Dastarkhwan <span className="gold-text">Menu</span>
          </h2>
          <div className="gold-decorative-divider">
            <span className="divider-line" />
            <span className="divider-emblem">❖</span>
            <span className="divider-line" />
          </div>
          <p className="section-subtitle-compact">
            Every dish is prepared using heirloom royal recipes from Hyderabad. Reserve generous kilogram
            handis for your home dastarkhwan, delivered steaming hot across Bangalore.
          </p>
        </div>

        {/* Search Bar */}
        <div className="royal-filter-controls">
          <div className="royal-search-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="royal-search-input"
              placeholder="Search biryani, palwa chosh, nihari, maragh, qubani..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search dishes"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="royal-category-nav" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`cat-tab-btn ${activeCategory === 'all' ? 'cat-active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            <span className="cat-icon-wrap">
              <Crown size={15} />
            </span>
            <span className="cat-label">All Offerings</span>
          </button>

          {MENU.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`cat-tab-btn ${activeCategory === cat.id ? 'cat-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="cat-arabic" dir="rtl" lang="ar">{cat.arabic}</span>
              <span className="cat-label">{cat.label}</span>
              <span className="cat-sub">({cat.sub})</span>
            </button>
          ))}
        </div>

        {/* Categorized Menu Sections & Groups */}
        {filteredSections.length > 0 ? (
          <div className="menu-sections-stack">
            {filteredSections.map((section, sectionIdx) => (
              <React.Fragment key={section.id}>
                {sectionIdx > 0 && (
                  <div className="gold-decorative-divider menu-section-gold-divider" aria-hidden="true">
                    <span className="divider-line" />
                    <span className="divider-emblem">❖</span>
                    <span className="divider-line" />
                  </div>
                )}

                <div className="menu-category-section">
                  {/* Large Amiri Arabic Word Above Heading + Section-Level Banner Image */}
                  <div className="menu-section-header-block">
                    <div className="menu-section-arabic-amiri" dir="rtl" lang="ar">
                      {section.arabic}
                    </div>

                    <div className="menu-section-banner">
                      <img
                        src={section.bannerImage}
                        alt={`${section.label} (${section.sub})`}
                        className="menu-section-banner-img"
                        loading="lazy"
                      />
                      <div className="menu-section-banner-overlay" />
                      <div className="menu-section-banner-content">
                        <h3 className="menu-category-heading font-royal">
                          {section.label} <span className="menu-category-sub">({section.sub})</span>
                        </h3>
                        <p className="menu-category-tagline">{section.tagline}</p>
                      </div>
                    </div>
                  </div>

                  {section.groups.map((group) => (
                    <div key={`${section.id}-${group.type}`} className="menu-group-block">
                      <div className="menu-group-header">
                        <h4 className="menu-group-title font-royal">{group.type}</h4>
                        {group.comboNote && (
                          <div className="menu-group-combo-note">
                            <Sparkles size={13} className="text-gold" />
                            <span>{group.comboNote}</span>
                          </div>
                        )}
                      </div>

                      <div className="royal-products-grid">
                        {group.items.map((product) => {
                          const cartItem = cart.find((item) => item.id === product.id);
                          return (
                            <ProductCard
                              key={product.id}
                              product={product}
                              cartItem={cartItem}
                              onAddToCart={onAddToCart}
                              onUpdateQuantity={onUpdateQuantity}
                              onOpenDetails={onOpenDetails}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div className="royal-no-results">
            <Crown size={48} className="no-results-icon" />
            <h3 className="no-results-title font-royal">No Royal Delicacies Found</h3>
            <p className="no-results-desc">
              We couldn't find any dishes matching "{searchQuery}". Try selecting "All Offerings" or clearing the search.
            </p>
            <button
              type="button"
              className="btn-gold"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
            >
              View Full Menu
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
