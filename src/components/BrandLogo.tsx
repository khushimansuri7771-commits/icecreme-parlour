import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 36 : size === 'lg' ? 52 : 42;
  const titleClass =
    size === 'sm'
      ? '1.2rem'
      : size === 'lg'
        ? '1.75rem'
        : '1.4rem';

  const primaryText = variant === 'light' ? '#FFF9F5' : '#4A2C2A';
  const subText = variant === 'light' ? '#FFD6E0' : '#E83F6F';

  return (
    <a
      href="#home"
      aria-label="SNOW BITES Home"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.65rem',
        textDecoration: 'none',
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <circle cx="32" cy="32" r="30" fill="#FFF0F4" stroke="#FFD6E0" strokeWidth="2.5" />
        {/* Waffle Cone */}
        <path
          d="M22 33L32 54L42 33H22Z"
          fill="#FFE89E"
          stroke="#4A2C2A"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 39H38.5M28 45H36"
          stroke="#C8933A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Pastel Pink Scoop */}
        <circle
          cx="32"
          cy="25"
          r="12"
          fill="#FFD6E0"
          stroke="#4A2C2A"
          strokeWidth="2.4"
        />
        {/* Strawberry Drip */}
        <path
          d="M21.5 26.5C23 30 25.8 31 28 29C30.2 27 33 30 35.2 28C37.4 26 40 29 42.5 26.5"
          stroke="#E83F6F"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Cherry */}
        <circle cx="32" cy="11.5" r="3.6" fill="#E83F6F" stroke="#4A2C2A" strokeWidth="2" />
        {/* Sprinkles */}
        <circle cx="27" cy="20.5" r="1.3" fill="#4A2C2A" />
        <circle cx="36.5" cy="19.5" r="1.3" fill="#E83F6F" />
        <circle cx="31.5" cy="24.5" r="1.3" fill="#FFE89E" />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          className="font-display"
          style={{
            fontSize: titleClass,
            fontWeight: 700,
            color: primaryText,
            letterSpacing: '0.03em',
          }}
        >
          SNOW <span style={{ color: subText }}>BITES</span>
        </span>
        <span
          style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: variant === 'light' ? 'rgba(255,249,245,0.78)' : '#6E4542',
            marginTop: '3px',
          }}
        >
          Ujjain • Creamery
        </span>
      </div>
    </a>
  );
};
