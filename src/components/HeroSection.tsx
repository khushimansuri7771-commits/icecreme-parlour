import React from 'react';
import { ArrowRight, MapPin, ShoppingBag, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/snowBitesData';
import {
  FloatingScoopIllustration,
  FloatingSwirlIllustration,
} from './FloatingScoops';

interface HeroSectionProps {
  onOpenCart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCart }) => {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 12% 20%, #FFD6E0 0%, rgba(255, 214, 224, 0) 44%), radial-gradient(circle at 88% 15%, #FFE89E 0%, rgba(255, 232, 158, 0) 42%), #FFF9F5',
        paddingTop: '3rem',
        paddingBottom: '4.5rem',
      }}
    >
      {/* Subtle floating decorative illustrations */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '1.25rem',
          opacity: 0.65,
          pointerEvents: 'none',
        }}
        className="animate-float-slow hero-deco"
      >
        <FloatingScoopIllustration />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          right: '4%',
          opacity: 0.85,
          pointerEvents: 'none',
        }}
        className="animate-float-reverse hero-deco"
      >
        <FloatingSwirlIllustration />
      </div>

      <div
        className="section-container hero-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2.75rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left Copy */}
        <div className="animate-fade-up">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid #FFD6E0',
              borderRadius: '999px',
              padding: '0.45rem 1rem',
              marginBottom: '1.35rem',
              boxShadow: '0 6px 18px -8px rgba(74, 44, 42, 0.15)',
            }}
          >
            <MapPin size={15} color="#E83F6F" />
            <span
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#4A2C2A',
              }}
            >
              Handcrafted Happiness in Ujjain, MP
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.35rem)',
              fontWeight: 700,
              lineHeight: 1.07,
              color: '#4A2C2A',
              margin: '0 0 1.25rem',
            }}
          >
            A Little Scoop of{' '}
            <span
              style={{
                color: '#E83F6F',
                position: 'relative',
                display: 'inline-block',
              }}
            >
              Happiness!
              <svg
                viewBox="0 0 220 14"
                fill="none"
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: '-6px',
                  width: '100%',
                  height: '12px',
                }}
                aria-hidden="true"
              >
                <path
                  d="M3 9C55 2 145 2 217 9"
                  stroke="#FFE89E"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.22rem)',
              color: '#6E4542',
              maxWidth: '540px',
              margin: '0 0 2rem',
              fontWeight: 500,
            }}
          >
            Discover your favourite flavours and make every moment sweeter.
            Velvety scoops, loaded sundaes, thick shakes, and warm desserts made
            to delight every sweet tooth.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            <a href="#menu" className="btn-primary">
              <span>Explore Our Menu</span>
              <ArrowRight size={18} />
            </a>

            <button type="button" onClick={onOpenCart} className="btn-secondary">
              <ShoppingBag size={18} />
              <span>Visit Our Cart</span>
            </button>
          </div>

          {/* Highlights Strip */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.5rem',
              marginTop: '2.5rem',
              paddingTop: '1.75rem',
              borderTop: '1.5px dashed rgba(74, 44, 42, 0.16)',
            }}
          >
            {[
              { label: '6 Dessert Categories', sub: 'Scoops, Sundaes & Shakes' },
              { label: 'Freshly Prepared', sub: 'Crisp Cones & Warm Brownies' },
              { label: 'Ujjain’s Sweet Spot', sub: 'Family-Friendly Parlour' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="font-display"
                  style={{
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    color: '#4A2C2A',
                  }}
                >
                  {stat.label}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#6E4542' }}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Hero Photography */}
        <div
          className="animate-fade-up"
          style={{
            position: 'relative',
            animationDelay: '0.15s',
          }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '34px',
              padding: '12px',
              backgroundColor: '#FFFFFF',
              border: '3px solid #4A2C2A',
              boxShadow: '14px 14px 0px #FFD6E0',
            }}
          >
            <div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                aspectRatio: '4 / 3.6',
                backgroundColor: '#FFF0F4',
              }}
            >
              <img
                src={HERO_IMAGE}
                alt="Colourful artisan ice cream scoops and waffle cones at Snow Bites"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }}
              />
            </div>

            {/* Floating Pill Badge */}
            <div
              className="animate-pulse-soft"
              style={{
                position: 'absolute',
                bottom: '-18px',
                left: '22px',
                backgroundColor: '#FFE89E',
                color: '#4A2C2A',
                border: '2.5px solid #4A2C2A',
                borderRadius: '20px',
                padding: '0.75rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                boxShadow: '0 10px 24px -10px rgba(74, 44, 42, 0.35)',
              }}
            >
              <Sparkles size={20} color="#E83F6F" />
              <div>
                <div
                  className="font-display"
                  style={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.1 }}
                >
                  Freshly Scooped Daily
                </div>
                <div style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                  Starting at ₹110 (Demo)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .hero-grid {
            grid-template-columns: 1.05fr 0.95fr !important;
            gap: 3.5rem !important;
          }
        }
        @media (max-width: 1380px) {
          .hero-deco {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};
