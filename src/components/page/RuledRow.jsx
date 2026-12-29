import Typography from '../common/Typography';

/** One entry in a ruled list: a short label at the start, title and detail beside it. */
export default function RuledRow({ aside, title, children }) {
  return (
    <li className="grid gap-x-8 gap-y-1 border-t border-line py-6 text-lg text-muted sm:grid-cols-[9rem_1fr]">
      <p className="leading-relaxed tabular-nums">{aside}</p>
      <div className="min-w-0">
        <Typography variant="row" as="h3" className="text-primary">
          {title}
        </Typography>
        {children}
      </div>
    </li>
  );
}
