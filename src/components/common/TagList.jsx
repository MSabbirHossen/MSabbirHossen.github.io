/**
 * A quiet, wrapping list of names (technologies, topics, skills) set as text.
 * Items may be strings or objects with a `name`.
 */
export default function TagList({ items, className = '', ...props }) {
  if (!items?.length) return null;

  return (
    <ul className={`flex flex-wrap gap-y-1 text-sm text-muted ${className}`} {...props}>
      {items.map((item, index) => {
        const name = item.name ?? item;
        return (
          <li key={name}>
            {name}
            {index < items.length - 1 && (
              <span className="mx-2 opacity-60" aria-hidden="true">
                ·
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
