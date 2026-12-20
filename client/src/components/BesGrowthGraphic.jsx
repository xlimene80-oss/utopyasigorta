import React from 'react';

export default function BesGrowthGraphic() {
  return (
    <svg width="400" height="200" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="growthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00A8B5" />
          <stop offset="50%" stopColor="#FF5A36" />
          <stop offset="100%" stopColor="#FF6B4A" />
        </linearGradient>
      </defs>

      {/* Background track */}
      <path
        d="M0,150 C100,100 200,180 300,120 400,150 L400,200 L0,200 Z"
        fill="url(#growthGrad)"
      />

      {/* Growth markers */}
      <circle cx="50" cy="140" r="8" fill="#FFFFFF" />
      <circle cx="150" cy="130" r="8" fill="#FFFFFF" />
      <circle cx="250" cy="160" r="8" fill="#FFFFFF" />
      <circle cx="350" cy="145" r="8" fill="#FFFFFF" />

      {/* Labels */}
      <text x="40" y="155" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="end">Başlangıç</text>
      <text x="140" y="135" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="middle">Ağıl</text>
      <text x="240" y="165" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="middle">Artı</text>
      <text x="340" y="150" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="end">Bitiş</text>

      {/* Growth line */}
      <path
        d="M50,140 Q150,130 T250,160 Q350,145 T400,150"
        stroke="#FFFFFF"
        stroke-width="3"
        fill="none"
      />
    </svg>
  );
}