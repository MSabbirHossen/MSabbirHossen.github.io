import { Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';

import Typography from '../common/Typography';

/** Navy band that opens every page after the homepage. */
export default function PageHeader({ title, intro, back, children }) {
  return (
    <header className="on-navy">
      <div className="wide-shell flex flex-col items-start gap-6 pb-[clamp(3rem,6vw,5.5rem)] pt-[clamp(1.25rem,3vw,2.5rem)]">
        {back && (
          <Link
            to={back.to}
            state={back.state}
            className="inline-flex min-h-11 items-center gap-2 text-lg text-on-navy hover:text-white"
          >
            <HiArrowLeft className="rtl-flip h-5 w-5" aria-hidden="true" />
            {back.label}
          </Link>
        )}
        <Typography variant="contact" as="h1">
          {title}
        </Typography>
        {intro && <p className="max-w-[32em] text-reading leading-normal text-on-navy">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
