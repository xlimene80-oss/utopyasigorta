import React from 'react';

/**
 * Allianz Türkiye Güncel Acente Marka Kuralları Vektörel SVG Logosu
 * - Eski mavi kutu KULLANILMAZ; tamamen şeffaf zemin üzerinde #003781 ana mavi.
 * - "Allianz" yazı tipi + dairesel 3 sütunlu kartal amblemi + "Yetkili Acentesi" ibaresi.
 * - Çevresinde en az 1 ikon genişliğinde (p-2 / clear-space) koruma boşluğu bırakılır.
 */
export default function AllianzLogo({
  showAgencyLabel = true,
  compact = false,
  className = '',
}) {
  return (
    <div
      className={`inline-flex flex-col items-start justify-center select-none ${
        compact ? 'px-2 py-1.5' : 'px-3 py-2 sm:px-4 sm:py-2.5'
      } ${className}`}
      aria-label="Allianz Yetkili Acentesi"
    >
      <div className="inline-flex items-center gap-2 sm:gap-2.5">
        {/* Allianz Wordmark + Circular 3-Bar Eagle Emblem (#003781 on transparent bg) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 184 44"
          className={compact ? 'h-6 sm:h-7 w-auto' : 'h-7 sm:h-8 md:h-9 w-auto'}
          role="img"
          aria-label="Allianz"
        >
          {/* Wordmark: Allianz */}
          <text
            x="0"
            y="31"
            fill="#003781"
            fontFamily="'Plus Jakarta Sans', 'Segoe UI', Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize="31"
            letterSpacing="-0.8"
          >
            Allianz
          </text>

          {/* Allianz Circular Eagle / Three Pillars Emblem */}
          <g transform="translate(136, 2)" fill="#003781">
            {/* Outer ring */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20 0C8.954 0 0 8.954 0 20s8.954 20 20 20 20-8.954 20-20S31.046 0 20 0zm0 3.6c9.057 0 16.4 7.343 16.4 16.4S29.057 36.4 20 36.4 3.6 29.057 3.6 20 10.943 3.6 20 3.6z"
            />
            {/* Center tall pillar with eagle beak top */}
            <path d="M17.7 8.4h4.2c1.1 0 1.8.65 1.8 1.65v1.35h-1.4v18.8h-4.6V8.4z" />
            {/* Left pillar with wing top */}
            <path d="M11.2 12.2h3.4c.95 0 1.55.6 1.55 1.55v16.45h-4.4V14.7h-.55v-2.5z" />
            {/* Right pillar with wing top */}
            <path d="M25.4 12.2h3.4v2.5h-.55v15.5h-4.4V13.75c0-.95.6-1.55 1.55-1.55z" />
          </g>
        </svg>
      </div>

      {showAgencyLabel && (
        <span
          className={`font-semibold tracking-wide text-[#003781] leading-none mt-1 ${
            compact ? 'text-[10px]' : 'text-[11px] sm:text-xs'
          }`}
        >
          Yetkili Acentesi
        </span>
      )}
    </div>
  );
}
