import React from 'react';

export default function HeroIllustration() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] lg:w-[450px] -z-10 opacity-70">
      <svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A36" />
            <stop offset="100%" stopColor="#FF6B4A" />
          </linearGradient>
          <linearGradient id="heroGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00A8B5" />
            <stop offset="100%" stopColor="#008FA0" />
          </linearGradient>
        </defs>

        {/* Main shape - stylized wave/hero form */}
        <path
          d="M0,200 C150,100 350,250 500,200 L500,300 L0,300 Z"
          fill="url(#heroGrad)"
        />

        {/* Accent circle */}
        <circle cx="100" cy="150" r="60" fill="url(#heroGrad2)" />

        {/* Decorative elements */}
        <circle cx="400" cy="80" r="30" fill="#FF5A36" opacity="0.4" />
        <circle cx="450" cy="200" r="20" fill="#00A8B5" opacity="0.3" />
        <circle cx="150" cy="250" r="25" fill="#FF5A36" opacity="0.3" />

        {/* Signature accent */}
        <path
          d="M0,260 C80,220 180,280 250,260 C320,240 400,300 500,260 L500,300 L0,300 Z"
          fill="#FF5A36"
          opacity="0.15"
        />
      </svg>
    </div>
  );
}