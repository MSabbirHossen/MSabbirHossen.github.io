import { forwardRef } from 'react';

/**
 * Reusable Button component with variant, size, icon, and loading support.
 * Fully custom Tailwind — no external UI library.
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    type = 'button',
    disabled = false,
    loading = false,
    icon: Icon,
    iconPosition = 'left',
    as: Component = 'button',
    href,
    ariaLabel,
    ...props
  },
  ref
) {
  const baseStyle =
    'inline-flex items-center justify-center gap-2 rounded-xs font-semibold transition-colors duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-accent-primary-dark text-white hover:bg-navy active:bg-navy dark:hover:bg-accent-primary',
    secondary: 'bg-accent-secondary-ink text-white hover:bg-accent-primary-dark',
    outline:
      'border border-default bg-transparent text-secondary hover:border-accent-primary/50 hover:bg-accent-primary/5 hover:text-accent-primary active:bg-accent-primary/10',
    ghost:
      'bg-transparent text-secondary hover:bg-accent-primary/5 hover:text-accent-primary active:bg-accent-primary/10',
    // Reserved for "message me" actions; nothing else on the site is yellow.
    cta: 'bg-cta text-cta-ink font-bold whitespace-nowrap hover:bg-cta-hover active:scale-[0.98]',
    // Main action on a navy band when it is not about messaging.
    light: 'bg-white text-navy font-bold hover:bg-on-navy active:scale-[0.98]',
    danger: 'bg-red-700 hover:bg-red-800 active:bg-red-900 text-white',
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 min-h-[36px]',
    md: 'text-sm px-5 py-2.5 min-h-[42px]',
    lg: 'text-base px-7 py-3 min-h-[48px]',
    xl: 'gap-3 text-[1.375rem] leading-tight px-7 min-h-[64px]',
    icon: 'p-2.5 min-h-[40px] min-w-[40px]',
  };

  const Tag = href ? 'a' : Component;
  const isExternalLink = href ? /^https?:\/\//.test(href) : false;
  const tagProps = href
    ? {
        href: disabled || loading ? undefined : href,
        target: isExternalLink ? '_blank' : undefined,
        rel: isExternalLink ? 'noopener noreferrer' : undefined,
        'aria-disabled': disabled || loading,
        tabIndex: disabled || loading ? -1 : undefined,
      }
    : { type };

  const accessibleLabel = ariaLabel || (typeof children === 'string' ? children : undefined);
  const computedAriaLabel = !children ? accessibleLabel : undefined;
  const handleClick = (event) => {
    if (disabled || loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
  };

  return (
    <Tag
      ref={ref}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={handleClick}
      disabled={Tag === 'button' ? disabled || loading : undefined}
      aria-busy={loading || undefined}
      aria-label={computedAriaLabel}
      {...tagProps}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {Icon && iconPosition === 'left' && !loading && <Icon className="w-4 h-4" />}
      {children}
      {loading && <span className="sr-only">Loading</span>}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
    </Tag>
  );
});

export default Button;
