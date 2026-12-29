import { Link } from 'react-router-dom';
import { FOOTER_LINKS } from '../../data/navigation';
import { useTranslation } from '../../i18n';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="on-navy relative -mt-px">
      <nav
        aria-label={t('site.footerNav')}
        className="wide-shell flex flex-wrap gap-x-8 gap-y-1 pb-8 pt-5 text-lg text-on-navy"
      >
        {FOOTER_LINKS.map(({ to, href, label, labelKey }) =>
          to ? (
            <Link key={to} to={to} className="text-link">
              {t(labelKey)}
            </Link>
          ) : (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {label}
            </a>
          )
        )}
      </nav>
    </footer>
  );
}
