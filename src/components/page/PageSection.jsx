import Typography from '../common/Typography';

/** Section with its title at the start edge and content beside it on wide screens. */
export default function PageSection({ id, title, tint = false, children }) {
  return (
    <section id={id} className={`scroll-mt-16 ${tint ? 'bg-mist' : ''}`}>
      <div className="wide-shell band grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_2fr]">
        <Typography variant="section" as="h2" className="text-primary">
          {title}
        </Typography>
        <div className="flex min-w-0 flex-col gap-6">{children}</div>
      </div>
    </section>
  );
}
