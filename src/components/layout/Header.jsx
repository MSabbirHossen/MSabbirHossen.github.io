import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { HiMenu } from 'react-icons/hi';

import Button from '../common/Button';
import Logo from '../common/Logo';
import LanguageToggle from './LanguageToggle';
import SiteMenu from './SiteMenu';
import ThemeToggle from './ThemeToggle';
import { HEADER_LINKS } from '../../data/navigation';
import { getMovedSectionPath, navigateToSection, scrollToSection } from '../../lib/navigation';
import { useTranslation } from '../../i18n';

const navLinkClass =
  'inline-flex min-h-11 items-center text-lg whitespace-nowrap text-on-navy underline-offset-8 transition-colors hover:text-white aria-[current=page]:text-white aria-[current=page]:underline aria-[current=page]:decoration-2';

export default function Header({ onOpenGuide }) {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Section links arrive as a hash (/#contact) or as router state. Scroll once,
  // then clean the URL so a refresh starts at the top.
  useEffect(() => {
    const isHome = location.pathname === '/';
    const target = location.hash.slice(1) || (isHome ? location.state?.scrollToSection : undefined);
    if (!target) return;

    const movedTo = isHome ? getMovedSectionPath(target) : null;
    if (movedTo) {
      navigate(movedTo, { replace: true });
      return;
    }

    scrollToSection(target, location.hash ? 'instant' : 'smooth');
    navigate(
      { pathname: location.pathname, search: location.search },
      { replace: true, state: null }
    );
  }, [location, navigate]);

  const goTo = (sectionId) => (event) =>
    navigateToSection({ event, sectionId, location, navigate });

  return (
    <header className="on-navy sticky top-0 z-50 shadow-[0_1px_0_var(--color-navy)]">
      <div className="wide-shell flex items-center gap-1 py-3 sm:gap-3">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0 })}
          className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-lg font-bold min-[22.5rem]:text-xl sm:gap-2.5"
        >
          {/* Below 390px the name and the button need all the room. */}
          <Logo className="hidden h-5 w-auto shrink-0 min-[24.375rem]:block sm:h-6" />
          {t('site.name')}
        </Link>

        <nav className="ms-9 hidden gap-7 md:flex" aria-label={t('navigation.primaryNav')}>
          {HEADER_LINKS.map(({ section, to, labelKey }) =>
            to ? (
              <NavLink key={to} to={to} className={navLinkClass}>
                {t(labelKey)}
              </NavLink>
            ) : (
              <a
                key={section}
                href={`/#${section}`}
                onClick={goTo(section)}
                className={navLinkClass}
              >
                {t(labelKey)}
              </a>
            )
          )}
        </nav>

        <span className="grow" />

        <div className="hidden items-center gap-1 lg:flex">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <Button
          as="a"
          href="/#contact"
          variant="cta"
          onClick={goTo('contact')}
          className="min-h-11 px-3 text-lg! sm:px-5"
        >
          {t('site.messageMe')}
        </Button>

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label={t('navigation.navMenuOpen')}
          aria-haspopup="dialog"
          className="-me-2.5 grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xs text-white"
        >
          <HiMenu className="h-7 w-7" aria-hidden="true" />
        </button>
      </div>

      <SiteMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenGuide={onOpenGuide}
      />
    </header>
  );
}
