import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  icon: Icon,
  iconPosition = 'left',
  type = 'button',
  disabled = false,
  onClick,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-brand-primary text-white hover:bg-brand-primary-hover shadow-warm-sm hover:shadow-warm-md focus:ring-brand-primary/40',
    accent:
      'bg-brand-accent text-white hover:bg-brand-accent-hover shadow-warm-sm hover:shadow-warm-md focus:ring-brand-accent/40',
    outline:
      'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary-light/50 focus:ring-brand-primary/30',
    subtle:
      'border border-border-subtle bg-surface-white text-dark hover:bg-surface-soft shadow-warm-sm focus:ring-brand-primary/20',
    ghost:
      'text-dark hover:bg-surface-soft hover:text-brand-primary focus:ring-brand-primary/20',
    link:
      'bg-transparent text-brand-primary hover:text-brand-primary-hover underline-offset-4 hover:underline p-0 shadow-none',
    glass:
      'bg-white/10 backdrop-blur-sm border border-white/25 text-white hover:bg-white/20 focus:ring-white/40',
  };

  // Every size meets the 44x44px touch-target guideline (Apple HIG / WCAG 2.5.5)
  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 min-h-[44px] rounded-xl gap-1.5',
    md: 'text-sm px-5 sm:px-6 py-3 min-h-[44px] rounded-xl gap-2 font-semibold',
    lg: 'text-base px-6 sm:px-8 py-4 min-h-[52px] rounded-2xl gap-2.5 font-semibold',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${variant === 'link' ? 'text-xs font-semibold gap-1.5' : sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span className="min-w-0 text-center">{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  );
}
