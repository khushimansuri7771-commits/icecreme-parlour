import React from 'react';

export const FloatingScoopIllustration: React.FC<{
  className?: string;
  style?: React.CSSProperties;
}> = ({ className = '', style }) => (
  <svg
    width="76"
    height="96"
    viewBox="0 0 76 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <path
      d="M22 44L38 86L54 44H22Z"
      fill="#FFE89E"
      stroke="#4A2C2A"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M27 54H49M31 66H45"
      stroke="#D4A048"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle
      cx="38"
      cy="32"
      r="19"
      fill="#FFD6E0"
      stroke="#4A2C2A"
      strokeWidth="2.5"
    />
    <path
      d="M21 35C24 40 28 41 32 38C36 35 40 40 44 37C48 34 52 38 55 34"
      stroke="#E83F6F"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <circle cx="38" cy="11" r="5" fill="#E83F6F" stroke="#4A2C2A" strokeWidth="2.2" />
    <rect x="29" y="23" width="5" height="2.4" rx="1.2" transform="rotate(-20 29 23)" fill="#4A2C2A" />
    <rect x="43" y="22" width="5" height="2.4" rx="1.2" transform="rotate(24 43 22)" fill="#FFE89E" />
  </svg>
);

export const FloatingSwirlIllustration: React.FC<{
  className?: string;
  style?: React.CSSProperties;
}> = ({ className = '', style }) => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="24" fill="#FFE89E" opacity="0.85" />
    <path
      d="M22 36C22 28 27 20 32 16C37 20 42 28 42 36C42 42 37.5 46 32 46C26.5 46 22 42 22 36Z"
      fill="#FFF9F5"
      stroke="#4A2C2A"
      strokeWidth="2.2"
    />
    <path
      d="M26 32C29 35 35 35 38 32"
      stroke="#E83F6F"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);
