import React from 'react';

export default function Card({
  children,
  className = '',
  variant = 'white',
  padding = 'default',
  border = true,
  ...props
}) {
  const variants = {
    white: 'bg-surface-white text-dark',
    soft: 'bg-surface-soft text-dark',
    cream: 'bg-cream text-dark',
    primarySubtle: 'bg-brand-primary-light/60 text-dark border-brand-primary/20',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    default: 'p-6 md:p-8',
    lg: 'p-8 md:p-10',
  };

  return (
    <div
      className={`
        rounded-2xl md:rounded-3xl
        ${variants[variant] || variants.white}
        ${paddings[padding] || paddings.default}
        ${border ? 'border border-border-subtle' : ''}
        shadow-warm-md hover:shadow-warm-lg transition-shadow duration-300
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
