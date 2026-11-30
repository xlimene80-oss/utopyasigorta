import React from 'react';

export default function Section({
  children,
  id,
  className = '',
  containerClassName = '',
  background = 'transparent',
}) {
  const backgrounds = {
    transparent: '',
    cream: 'bg-cream',
    soft: 'bg-surface-soft border-y border-border-subtle/70',
    white: 'bg-surface-white border-y border-border-subtle/70',
  };

  return (
    <section
      id={id}
      className={`py-12 md:py-20 lg:py-24 relative overflow-hidden ${backgrounds[background] || ''} ${className}`}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
