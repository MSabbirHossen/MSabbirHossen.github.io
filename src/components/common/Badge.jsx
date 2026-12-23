export default function Badge({
  children,
  variant = 'neutral',
  presentation = 'pill',
  icon: Icon,
  className = '',
  ...props
}) {
  const baseStyle =
    'inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.02em] transition-colors';

  const variants = {
    primary: 'bg-accent-primary/10 text-accent-primary',
    secondary: 'bg-accent-secondary/10 text-accent-secondary',
    neutral: 'text-muted',
    success: 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
    warning: 'border border-amber-500/25 bg-amber-500/10 text-amber-400',
    info: 'border border-sky-500/25 bg-sky-500/10 text-sky-400',
  };

  const presentations = {
    text: '',
    pill: 'rounded-md px-2 py-0.5',
    dot: 'rounded-full px-2.5 py-0.5',
  };

  return (
    <span
      className={`${baseStyle} ${variant === 'neutral' ? presentations.text : presentations[presentation] || presentations.pill} ${variants[variant] || variants.neutral} ${className}`}
      {...props}
    >
      {presentation === 'dot' && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      )}
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
    </span>
  );
}
