export default function Typography({ variant = 'body', as, children, className = '', ...props }) {
  const styles = {
    // Homepage levels carry no colour, so they also work on navy bands.
    headline: 'display-type text-headline text-balance',
    contact: 'display-type text-contact text-balance',
    section: 'display-type text-section text-balance',
    item: 'text-item font-bold leading-tight',
    row: 'text-row font-bold leading-snug',
    h1: 'text-primary text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl',
    h2: 'font-display text-primary text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl',
    h3: 'text-primary text-xl font-semibold sm:text-2xl',
    h4: 'text-primary text-lg font-semibold sm:text-xl',
    h5: 'text-primary text-base font-semibold sm:text-lg',
    h6: 'text-secondary text-sm font-semibold uppercase tracking-[0.2em] sm:text-base',
    body: 'text-secondary text-base leading-relaxed',
    subtitle: 'text-secondary text-base font-medium sm:text-lg md:text-xl',
    caption: 'text-muted text-xs font-medium tracking-[0.02em]',
    eyebrow: 'text-xs font-semibold uppercase tracking-[0.35em] text-accent-secondary',
    lead: 'text-secondary text-lg leading-relaxed sm:text-xl',
  };

  // A size passed by the caller replaces the subtitle's responsive sizes.
  const hasOwnSize = /(^|\s)text-(xs|sm|base|lg|xl|\dxl)\b/.test(className);
  if (hasOwnSize) styles.subtitle = 'text-secondary font-medium';

  const semanticTag = as || (variant in styles ? variant : 'p');
  const Tag = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(semanticTag) ? semanticTag : 'p';
  return (
    <Tag className={`${styles[variant] || styles.body} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
