import { forwardRef } from 'react';

/**
 * Reusable Card surface. `hover` adds a border change and is only for cards
 * that are links or controls.
 */
const Card = forwardRef(function Card(
  {
    children,
    className = '',
    hover = false,
    glass = false,
    gradient = false,
    padding = 'p-6',
    as: Tag = 'div',
    ...props
  },
  ref
) {
  const hasPositionClass = /\b(?:[a-z]+:)?(static|fixed|absolute|relative|sticky)\b/.test(
    className
  );
  const hasOverflowClass = /\b(?:[a-z]+:)?overflow-(auto|hidden|clip|visible|scroll)\b/.test(
    className
  );
  const positionBase = hasPositionClass ? '' : 'relative';
  const overflowBase = hasOverflowClass ? '' : 'overflow-hidden';
  const base = `${positionBase} rounded-2xl ${overflowBase}`.trim();
  const surface = glass ? 'glass' : 'surface border-default';
  const hoverStyle = hover ? 'surface-hover' : '';
  const gradientBorder = gradient ? 'gradient-border' : '';

  return (
    <Tag
      ref={ref}
      className={`${base} ${surface} ${hoverStyle} ${gradientBorder} ${padding} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
});

export default Card;
