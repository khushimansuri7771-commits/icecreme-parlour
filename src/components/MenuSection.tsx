import React, { useState } from 'react';
import { Plus, Minus, Sparkles } from 'lucide-react';
import {
  MENU_CATEGORIES,
  PRODUCTS,
  type MenuCategory,
  type ProductItem,
} from '../data/snowBitesData';

interface MenuSectionProps {
  onAddToCart: (item: ProductItem) => void;
  onRemoveFromCart: (itemId: string) => void;
  cartQuantities: Record<string, number>;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onRemoveFromCart,
  cartQuantities,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>(
    'All'
  );

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      style={{
        backgroundColor: '#FFF9F5',
        paddingTop: '5rem',
        paddingBottom: '5.5rem',
      }}
    >
      <div className="section-container">
        {/* Heading */}
        <div
          className="reveal"
          style={{
            textAlign: 'center',
            maxWidth: '680px',
            margin: '0 auto 2.5rem',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#FFD6E0',
              color: '#4A2C2A',
              padding: '0.35rem 0.95rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.82rem',
              marginBottom: '0.85rem',
            }}
          >
            <Sparkles size={14} color="#E83F6F" />
            OUR MENU
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 2.9rem)',
              color: '#4A2C2A',
              margin: '0 0 0.75rem',
            }}
          >
            Scoops, Shakes &amp; Sweet Creations
          </h2>
          <p style={{ color: '#6E4542', margin: 0, fontSize: '1.02rem' }}>
            Explore all six Snow Bites categories. Demo items &amp; INR prices are
            easy to customize anytime.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.65rem',
            marginBottom: '3rem',
          }}
        >
          {(['All', ...MENU_CATEGORIES] as const).map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                style={{
                  padding: '0.6rem 1.2rem',
                  borderRadius: '999px',
                  border: isActive ? '2px solid #4A2C2A' : '2px solid #FFD6E0',
                  backgroundColor: isActive ? '#FFE89E' : '#FFFFFF',
                  color: '#4A2C2A',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  boxShadow: isActive
                    ? '0 8px 18px -8px rgba(74, 44, 42, 0.3)'
                    : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {filteredProducts.map((item) => {
            const qty = cartQuantities[item.id] || 0;
            return (
              <article
                key={item.id}
                className="animate-pop-in"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '24px',
                  border: '1.5px solid #FFD6E0',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-card)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.28s ease, box-shadow 0.28s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                    backgroundColor: '#FFF0F4',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                  {item.badge && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        backgroundColor: '#FFE89E',
                        color: '#4A2C2A',
                        border: '1.5px solid #4A2C2A',
                        fontSize: '0.73rem',
                        fontWeight: 700,
                        padding: '0.25rem 0.7rem',
                        borderRadius: '999px',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#E83F6F',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {item.category}
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: '1.2rem',
                      color: '#4A2C2A',
                      margin: '0 0 0.45rem',
                    }}
                  >
                    {item.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: '#6E4542',
                      margin: '0 0 0.9rem',
                      flexGrow: 1,
                    }}
                  >
                    {item.description}
                  </p>

                  {item.tags && item.tags.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.4rem',
                        marginBottom: '1rem',
                      }}
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            backgroundColor: '#FFF0F4',
                            color: '#6E4542',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '999px',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid #FFF0F4',
                    }}
                  >
                    <div>
                      <span
                        className="font-display"
                        style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#4A2C2A',
                        }}
                      >
                        ₹{item.price}
                      </span>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          color: '#6E4542',
                          marginLeft: '0.3rem',
                        }}
                      >
                        (Demo)
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          backgroundColor: '#E83F6F',
                          color: '#FFFFFF',
                          border: 'none',
                          borderRadius: '999px',
                          padding: '0.52rem 1.05rem',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          transition: 'transform 0.2s ease, background-color 0.2s ease',
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor = '#C92A58')
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor = '#E83F6F')
                        }
                      >
                        <Plus size={15} />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.55rem',
                          backgroundColor: '#FFF0F4',
                          border: '1.5px solid #E83F6F',
                          borderRadius: '999px',
                          padding: '0.25rem 0.45rem',
                        }}
                      >
                        <button
                          type="button"
                          aria-label={`Remove one ${item.name}`}
                          onClick={() => onRemoveFromCart(item.id)}
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#FFFFFF',
                            color: '#4A2C2A',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Minus size={14} />
                        </button>
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            color: '#4A2C2A',
                            minWidth: '18px',
                            textAlign: 'center',
                          }}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Add one more ${item.name}`}
                          onClick={() => onAddToCart(item)}
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#E83F6F',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
