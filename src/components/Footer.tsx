import React from 'react';
import { BrandLogo } from './BrandLogo';
import { DEMO_CONTACT } from '../data/snowBitesData';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: '#4A2C2A',
        color: '#FFF9F5',
        paddingTop: '4rem',
        paddingBottom: '2rem',
      }}
    >
      <div className="section-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid rgba(255, 214, 224, 0.2)',
          }}
        >
          <div>
            <BrandLogo variant="light" size="md" />
            <p
              style={{
                color: 'rgba(255, 249, 245, 0.8)',
                fontSize: '0.92rem',
                marginTop: '1rem',
                maxWidth: '280px',
              }}
            >
              A Little Scoop of Happiness! Serving handcrafted ice creams,
              sundaes, milkshakes, and desserts in Ujjain, Madhya Pradesh.
            </p>
          </div>

          <div>
            <h3
              className="font-display"
              style={{ fontSize: '1.1rem', color: '#FFE89E', margin: '0 0 1rem' }}
            >
              Explore
            </h3>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
              }}
            >
              {[
                { label: 'Home', href: '#home' },
                { label: 'Best Sellers', href: '#best-sellers' },
                { label: 'Our Menu', href: '#menu' },
                { label: 'About Snow Bites', href: '#about' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      color: 'rgba(255, 249, 245, 0.85)',
                      textDecoration: 'none',
                      fontSize: '0.92rem',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="font-display"
              style={{ fontSize: '1.1rem', color: '#FFE89E', margin: '0 0 1rem' }}
            >
              Demo Contact
            </h3>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                fontSize: '0.9rem',
                color: 'rgba(255, 249, 245, 0.85)',
              }}
            >
              <div>{DEMO_CONTACT.address}</div>
              <div>{DEMO_CONTACT.phone}</div>
              <div>{DEMO_CONTACT.emailDisplay}</div>
              <div style={{ color: '#FFD6E0', fontSize: '0.84rem', marginTop: '0.25rem' }}>
                {DEMO_CONTACT.hours}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.84rem',
            color: 'rgba(255, 249, 245, 0.72)',
          }}
        >
          <span>© {new Date().getFullYear()} SNOW BITES — Ujjain, Madhya Pradesh.</span>
          <span>Demo Website Presentation • Products, prices &amp; contact details are placeholders.</span>
        </div>
      </div>
    </footer>
  );
};
