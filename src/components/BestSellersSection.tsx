import React from 'react';
import { Flame, Plus, Check } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/snowBitesData';

interface BestSellersSectionProps {
  onAddToCart: (item: ProductItem) => void;
  cartQuantities: Record<string, number>;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  onAddToCart,
  cartQuantities,
}) => {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6);

  return (
    <section
      id="best-sellers"
      style={{
        backgroundColor: '#FFF0F4',
        paddingTop: '4.5rem',
        paddingBottom: '5rem',
        position: 'relative',
      }}
    >
      <div className="section-container">
        <div
          className="reveal"
          style={{
            textAlign: 'center',
            maxWidth: '640px',
            margin: '0 auto 3rem',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: '#FFE89E',
              color: '#4A2C2A',
              padding: '0.35rem 0.95rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.82rem',
              border: '1.5px solid #4A2C2A',
              marginBottom: '0.85rem',
            }}
          >
            <Flame size={14} color="#E83F6F" />
            MOST LOVED IN UJJAIN
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 2.85rem)',
              color: '#4A2C2A',
              margin: '0 0 0.75rem',
            }}
          >
            Our Best Sellers
          </h2>
          <p style={{ color: '#6E4542', margin: 0, fontSize: '1.02rem' }}>
            Crowd-favourite scoops, sundaes, and shakes crafted to brighten your
            day.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {bestSellers.map((item, idx) => {
            const qty = cartQuantities[item.id] || 0;
            return (
              <article
                key={item.id}
                className="reveal"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '26px',
                  border: '2px solid #FFD6E0',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-card)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  transitionDelay: `${idx * 60}ms`,
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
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
                      transition: 'transform 0.45s ease',
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = 'scale(1.06)')
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = 'scale(1)')
                    }
                  />
                  {item.badge && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        backgroundColor: '#E83F6F',
                        color: '#FFFFFF',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.3rem 0.75rem',
                        borderRadius: '999px',
                        boxShadow: '0 4px 12px rgba(232,63,111,0.35)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#E83F6F',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {item.category}
                  </div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: '1.25rem',
                      color: '#4A2C2A',
                      margin: '0 0 0.5rem',
                    }}
                  >
                    {item.name}
                  </h3>
                  <p
                    style={{
                      color: '#6E4542',
                      fontSize: '0.92rem',
                      margin: '0 0 1.25rem',
                      flexGrow: 1,
                    }}
                  >
                    {item.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '0.9rem',
                      borderTop: '1px solid #FFF0F4',
                    }}
                  >
                    <div>
                      <span
                        className="font-display"
                        style={{
                          fontSize: '1.3rem',
                          fontWeight: 700,
                          color: '#4A2C2A',
                        }}
                      >
                        ₹{item.price}
                      </span>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          color: '#6E4542',
                          marginLeft: '0.35rem',
                        }}
                      >
                        Demo
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        backgroundColor: qty > 0 ? '#4A2C2A' : '#FFD6E0',
                        color: qty > 0 ? '#FFFFFF' : '#4A2C2A',
                        border: 'none',
                        borderRadius: '999px',
                        padding: '0.55rem 1.05rem',
                        fontWeight: 700,
                        fontSize: '0.86rem',
                        transition: 'transform 0.2s ease, background-color 0.2s ease',
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = 'scale(1.04)')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.transform = 'scale(1)')
                      }
                    >
                      {qty > 0 ? (
                        <>
                          <Check size={15} />
                          <span>Added ({qty})</span>
                        </>
                      ) : (
                        <>
                          <Plus size={15} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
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
