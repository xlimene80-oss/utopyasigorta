import React from 'react';

export default function BesGrowthGraphic() {
  return (
    <svg
      width="400"
      height="200"
      viewBox="0 0 400 200"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="BES birikim büyüme grafiği"
    >
      <defs>
        <linearGradient id="growthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00A8B5" />
          <stop offset="60%" stopColor="#0B1F41" />
          <stop offset="100%" stopColor="#FF5A36" />
        </linearGradient>
      </defs>

      <path
        d="M0,150 C100,115 200,130 300,90 400,60 L400,200 L0,200 Z"
        fill="url(#growthGrad)"
        opacity="0.18"
      />

      <path
        d="M40,148 Q135,120 220,108 T370,62"
        stroke="url(#growthGrad)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      <circle cx="40" cy="148" r="6" fill="#00A8B5" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="155" cy="118" r="6" fill="#0B1F41" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="265" cy="96" r="6" fill="#00A8B5" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="370" cy="62" r="7" fill="#FF5A36" stroke="#FFFFFF" strokeWidth="2" />

      <text x="40" y="172" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#475569" textAnchor="middle">
        Başlangıç
      </text>
      <text x="155" y="142" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#475569" textAnchor="middle">
        Katkı + %20
      </text>
      <text x="265" y="120" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#475569" textAnchor="middle">
        Fon Büyüme
      </text>
      <text x="360" y="46" fontFamily="sans-serif" fontSize="11" fontWeight="700" fill="#0B1F41" textAnchor="end">
        Hedef Birikim
      </text>
    </svg>
  );
}
