import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiX } from 'react-icons/hi';

import ChoiceButton from '../common/ChoiceButton';
import { useTheme } from '../../contexts/ThemeContext';
import { MENU_LINKS } from '../../data/navigation';
import { useTranslation } from '../../i18n';

const THEMES = [
  { value: 'light', labelKey: 'navigation.themeLight' },
  { value: 'dark', labelKey: 'navigation.themeDark' },
  { value: 'system', labelKey: 'navigation.themeSystem' },
];

function ChoiceGroup({ label, children }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-3 lg:hidden">
      <p className="text-lg text-on-navy">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

/** Menu with every page. On phones and tablets it also holds the language and theme choices. */
export default function SiteMenu({ isOpen, onClose, onOpenGuide }) {
  const { t, language, setLanguage, supportedLanguages } = useTranslation();
  const { theme, setTheme } = useTheme();
  const dialogRef = useRef(null);

  // showModal traps focus, closes on Escape and returns focus to the button.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const itemClass =
    'flex min-h-14 w-full cursor-pointer items-center border-b border-navy-line/50 text-start text-2xl font-bold hover:text-cta';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-label={t('site.menu')}
      className="site-menu on-navy"
    >
      <div className="flex min-h-full flex-col gap-8 px-5 pb-8 pt-3 sm:px-8">
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">{t('site.menu')}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('navigation.navMenuClose')}
            className="-me-2.5 grid h-11 w-11 cursor-pointer place-items-center rounded-xs"
          >
            <HiX className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t('site.menu')}>
          <ul>
            {MENU_LINKS.map(({ to, labelKey }) => (
              <li key={to}>
                <Link to={to} onClick={onClose} className={itemClass}>
                  {t(labelKey)}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  dialogRef.current.close();
                  onOpenGuide();
                }}
                className={itemClass}
              >
                {t('site.askGuide')}
              </button>
            </li>
          </ul>
        </nav>

        <ChoiceGroup label={t('site.language')}>
          {Object.values(supportedLanguages).map(({ code, nativeName }) => (
            <ChoiceButton
              key={code}
              lang={code}
              selected={language === code}
              onClick={() => setLanguage(code)}
            >
              {nativeName}
            </ChoiceButton>
          ))}
        </ChoiceGroup>

        <ChoiceGroup label={t('site.theme')}>
          {THEMES.map(({ value, labelKey }) => (
            <ChoiceButton key={value} selected={theme === value} onClick={() => setTheme(value)}>
              {t(labelKey)}
            </ChoiceButton>
          ))}
        </ChoiceGroup>
      </div>
    </dialog>
  );
}
