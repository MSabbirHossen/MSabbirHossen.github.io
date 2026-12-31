/**
 * The <S> mark for navy surfaces, in the heavier drawing made for widths under 48px.
 * Decorative: always pair it with the name. Drawn in brand/logo/build.mjs.
 */
export default function Logo({ className = '' }) {
  return (
    <svg viewBox="3 12 58 40" aria-hidden="true" className={className}>
      <path
        className="fill-accent-primary-light"
        d="M3 32L16 19V27L11 32L16 37V45ZM61 32L48 19V27L53 32L48 37V45Z"
      />
      <path
        className="fill-white"
        d="M44 12H26L20 18V30L26 36H36V44H20V52H38L44 46V34L38 28H28V20H44Z"
      />
    </svg>
  );
}
