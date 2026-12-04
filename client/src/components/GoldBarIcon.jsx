import React from 'react';

/**
 * Külçe Altın / Değerli Maden İkonu (BES - Bireysel Emeklilik için)
 * Domuz kumbara (PiggyBank) yerine kurumsal finansal birikim simgesi olarak kullanılır.
 */
export default function GoldBarIcon({ className = 'w-5 h-5', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Top gold bullion bar */}
      <path d="M8.5 5.5h7l1.5 4.5H7l1.5-4.5z" />
      <path d="M9.8 7.6h4.4" />
      {/* Bottom left gold bullion bar */}
      <path d="M3.5 14h6.2l1.3 4.5H2.2L3.5 14z" />
      {/* Bottom right gold bullion bar */}
      <path d="M14.3 14h6.2l1.3 4.5H13l1.3-4.5z" />
      {/* Subtle sparkle */}
      <path d="M12 2v1.2M4.5 9.5l.8.8M19.5 9.5l-.8.8" />
    </svg>
  );
}
