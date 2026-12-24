import React from 'react';
import { IceCreamCone, Sparkles, Layers, Smile } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/snowBitesData';

const ICONS = [IceCreamCone, Sparkles, Layers, Smile];

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      style={{
        backgroundColor: '#FFF9F5',
        paddingTop: '5rem',
        paddingBottom: '5rem',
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
              display: 'inline-block',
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
            THE SNOW BITES PROMISE
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 2.85rem)',
              color: '#4A2C2A',
              margin: '0 0 0.75rem',
            }}
          >
            Why Choose Us
          </h2>
          <p style={{ color: '#6E4542', margin: 0, fontSize: '1.02rem' }}>
            Every detail—from our creamy texture to our cheerful service—is
            designed to make you smile.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="reveal"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '26px',
                  padding: '2rem 1.5rem',
                  border: '2px solid #FFD6E0',
                  boxShadow: 'var(--shadow-card)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  transitionDelay: `${idx * 70}ms`,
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
                    width: '58px',
                    height: '58px',
                    borderRadius: '18px',
                    backgroundColor: item.accent,
                    border: '2px solid #4A2C2A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                  }}
                >
                  <Icon size={26} color={item.iconBg} />
                </div>

                <h3
                  className="font-display"
                  style={{
                    fontSize: '1.28rem',
                    color: '#4A2C2A',
                    margin: '0 0 0.6rem',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.94rem',
                    color: '#6E4542',
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
