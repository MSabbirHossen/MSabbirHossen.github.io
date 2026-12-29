import { Link } from 'react-router-dom';

/** Row of underlined links to related pages. */
export default function PageLinks({ links }) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-1 text-xl font-bold text-primary">
      {links.map(({ to, label }) => (
        <Link key={to} to={to} className="text-link">
          {label}
        </Link>
      ))}
    </div>
  );
}
