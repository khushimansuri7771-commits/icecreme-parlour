import React from 'react';
import { Heart, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/snowBitesData';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      style={{
        backgroundColor: '#FFF0F4',
        paddingTop: '5rem',
        paddingBottom: '5.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="section-container about-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3rem',
          alignItems: 'center',
        }}
      >
        {/* Image Frame */}
        <div className="reveal" style={{ position: 'relative' }}>
          <div
            style={{
              borderRadius: '32px',
              padding: '12px',
              backgroundColor: '#FFFFFF',
              border: '3px solid #4A2C2A',
              boxShadow: '-12px 12px 0px #FFE89E',
            }}
          >
            <div
              style={{
                borderRadius: '22px',
                overflow: 'hidden',
                aspectRatio: '4 / 3.4',
                backgroundColor: '#FFD6E0',
              }}
            >
              <img
                src={ABOUT_IMAGE}
                alt="Freshly served Snow Bites ice cream dessert"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              top: '-16px',
              right: '16px',
              backgroundColor: '#E83F6F',
              color: '#FFFFFF',
              borderRadius: '18px',
              padding: '0.65rem 1.05rem',
              fontWeight: 700,
              fontSize: '0.85rem',
              border: '2px solid #4A2C2A',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 8px 20px -6px rgba(232,63,111,0.4)',
            }}
          >
            <Heart size={15} fill="#FFFFFF" />
            <span>Crafted with Love</span>
          </div>
        </div>

        {/* Story Copy */}
        <div className="reveal">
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
              marginBottom: '1rem',
            }}
          >
            <Sparkles size={14} color="#E83F6F" />
            ABOUT SNOW BITES
          </span>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 2.75rem)',
              color: '#4A2C2A',
              margin: '0 0 1.15rem',
              lineHeight: 1.15,
            }}
          >
            Serving Sweet Memories in the Heart of{' '}
            <span style={{ color: '#E83F6F' }}>Ujjain</span>
          </h2>

          <p
            style={{
              color: '#6E4542',
              fontSize: '1.03rem',
              margin: '0 0 1.1rem',
            }}
          >
            Born from a simple love for joyful desserts, <strong>SNOW BITES</strong>{' '}
            brings together rich dairy creaminess, playful flavours, and warm
            hospitality for families, friends, and dessert lovers across Ujjain,
            Madhya Pradesh.
          </p>

          <p
            style={{
              color: '#6E4542',
              fontSize: '1.03rem',
              margin: '0 0 1.75rem',
            }}
          >
            Whether it’s an evening stroll after college, a weekend family treat,
            or a late-night chocolate craving, every scoop, sundae, and thick
            milkshake is prepared to turn ordinary moments into lasting sweet
            memories.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '1rem',
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '18px',
                padding: '1rem 1.15rem',
                border: '1.5px solid #FFD6E0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 700,
                  color: '#4A2C2A',
                  marginBottom: '0.25rem',
                }}
              >
                <MapPin size={16} color="#E83F6F" />
                <span>Rooted in Ujjain</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#6E4542' }}>
                Proudly serving Madhya Pradesh’s cultural city with joyful treats.
              </p>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '18px',
                padding: '1rem 1.15rem',
                border: '1.5px solid #FFD6E0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 700,
                  color: '#4A2C2A',
                  marginBottom: '0.25rem',
                }}
              >
                <Heart size={16} color="#E83F6F" />
                <span>Made for Sharing</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#6E4542' }}>
                A cheerful space for birthdays, catch-ups, and everyday smiles.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 920px) {
          .about-grid {
            grid-template-columns: 0.95fr 1.05fr !important;
            gap: 4rem !important;
          }
        }
      `}</style>
    </section>
  );
};
