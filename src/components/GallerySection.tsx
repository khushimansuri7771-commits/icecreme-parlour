import React, { useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/snowBitesData';

export const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      style={{
        backgroundColor: '#FFF0F4',
        paddingTop: '5rem',
        paddingBottom: '5.5rem',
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
              backgroundColor: '#FFFFFF',
              color: '#4A2C2A',
              border: '1.5px solid #FFD6E0',
              padding: '0.35rem 0.95rem',
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.82rem',
              marginBottom: '0.85rem',
            }}
          >
            <Camera size={14} color="#E83F6F" />
            SWEET GALLERY
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 2.85rem)',
              color: '#4A2C2A',
              margin: '0 0 0.75rem',
            }}
          >
            Scoops, Cones &amp; Sundae Moments
          </h2>
          <p style={{ color: '#6E4542', margin: 0, fontSize: '1.02rem' }}>
            A peek into our colourful ice cream cones, decadent shakes, and
            signature dessert presentations.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className={`gallery-card ${item.span === 'wide' ? 'gallery-wide' : ''}`}
              aria-label={`View ${item.title}`}
              style={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '2.5px solid #FFFFFF',
                boxShadow: 'var(--shadow-card)',
                padding: 0,
                backgroundColor: '#FFD6E0',
                aspectRatio: item.span === 'wide' ? '16 / 10' : '4 / 3',
                textAlign: 'left',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }}
              />
              <div className="gallery-overlay">
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#FFE89E',
                  }}
                >
                  {item.category}
                </span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginTop: '0.2rem',
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      color: '#FFFFFF',
                    }}
                  >
                    {item.title}
                  </span>
                  <ZoomIn size={18} color="#FFFFFF" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(74, 44, 42, 0.82)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            className="animate-pop-in"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFF9F5',
              borderRadius: '26px',
              padding: '0.85rem',
              maxWidth: '760px',
              width: '100%',
              border: '3px solid #FFD6E0',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#FFFFFF',
                color: '#4A2C2A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                zIndex: 2,
              }}
            >
              <X size={20} />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              style={{
                width: '100%',
                maxHeight: '72vh',
                objectFit: 'cover',
                borderRadius: '18px',
              }}
            />
            <div style={{ padding: '0.85rem 0.5rem 0.35rem' }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#E83F6F',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {selected.category}
              </span>
              <h3
                className="font-display"
                style={{ margin: '0.2rem 0 0', color: '#4A2C2A', fontSize: '1.3rem' }}
              >
                {selected.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.25rem;
        }
        @media (min-width: 900px) {
          .gallery-grid {
            grid-template-columns: repeat(4, 1fr);
          }
          .gallery-wide {
            grid-column: span 2;
          }
        }
        .gallery-card img {
          transition: transform 0.5s ease;
        }
        .gallery-card:hover img {
          transform: scale(1.07);
        }
        .gallery-overlay {
          position: absolute;
          inset: auto 0 0 0;
          padding: 2.2rem 1.15rem 1rem;
          background: linear-gradient(to top, rgba(74, 44, 42, 0.88), rgba(74, 44, 42, 0));
          transition: opacity 0.3s ease;
        }
      `}</style>
    </section>
  );
};
