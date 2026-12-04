import React from 'react';

export default function Input({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  helperText,
  icon: Icon,
  required = false,
  className = '',
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`w-full min-w-0 flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold tracking-wide text-dark/80 flex items-center justify-between text-left"
        >
          <span>
            {label} {required && <span className="text-brand-primary font-bold">*</span>}
          </span>
        </label>
      )}

      <div className="relative flex items-center w-full min-w-0">
        {Icon && (
          <div className="absolute left-3.5 text-dark-muted pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`
            w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-surface-white border border-border-subtle
            text-[15px] sm:text-sm text-dark placeholder:text-dark-muted/55
            py-2.5 px-3.5 transition-all duration-200
            ${Icon ? 'pl-10' : ''}
            focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15
            hover:border-dark-muted/40
            ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}
          `}
          {...props}
        />
      </div>

      {error ? (
        <p className="text-xs text-red-500 mt-0.5">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-dark-muted mt-0.5">{helperText}</p>
      ) : null}
    </div>
  );
}
