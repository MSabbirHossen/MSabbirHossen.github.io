import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaArrowDown, FaDownload, FaExternalLinkAlt } from 'react-icons/fa';

import heroWebp from '../../assets/hero.webp';
import heroImage from '../../assets/hero.png';
import Card from '../common/Card';
import Button from '../common/Button';
import { visitorPaths } from '../../data/personal/visitorPaths';
import { localize } from '../../lib/localize';
import { handleTabListKeyDown } from '../../lib/tabs';
import { scrollToSection } from '../../lib/navigation';
import { EASINGS } from '../../lib/motion';
import { useTranslation } from '../../i18n';
import { heroImageVariants } from './heroVariants';

const STORAGE_KEY = 'portfolio-visitor-path';

const readStoredPath = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return visitorPaths.some((path) => path.id === stored) ? stored : visitorPaths[0].id;
  } catch {
    return visitorPaths[0].id;
  }
};

/**
 * Hero "I'm here as" switch: one summary card that tailors itself to the
 * visitor (recruiter, engineer, community). The choice is remembered.
 */
export default function VisitorPanel({ personalInfo }) {
  const { t, language, isRTL } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(readStoredPath);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, activeId);
    } catch {
      // Storage can be unavailable (private mode); the switch still works.
    }
  }, [activeId]);

  const paths = visitorPaths.map((path) => localize(path, language));
  const activeIndex = paths.findIndex((path) => path.id === activeId);
  const active = paths[activeIndex];
  const resumeHref = `${import.meta.env.BASE_URL}${personalInfo.resumeUrl.replace(/^\//, '')}`;

  const renderAction = (action, index) => {
    const variant = index === 0 ? 'primary' : 'outline';
    const className =
      index === 0
        ? 'shadow-lg shadow-accent-primary/20'
        : 'border-default hover:border-accent-primary/50';

    if (action.type === 'resume') {
      return (
        <Button
          key={action.label}
          variant={variant}
          size="md"
          href={resumeHref}
          download="Md_Sabbir_Hossen_Resume.pdf"
          icon={FaDownload}
          className={className}
        >
          {action.label}
        </Button>
      );
    }

    if (action.type === 'link') {
      return (
        <Button
          key={action.label}
          variant={variant}
          size="md"
          href={action.href}
          icon={FaExternalLinkAlt}
          className={className}
        >
          {action.label}
        </Button>
      );
    }

    return (
      <Button
        key={action.label}
        variant={variant}
        size="md"
        onClick={() => scrollToSection(action.target)}
        icon={FaArrowDown}
        className={className}
      >
        {action.label}
      </Button>
    );
  };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      variants={heroImageVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
    >
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent-secondary lg:text-start">
        {t('interactive.visitor.prompt', {}, "I'm here as")}
      </p>

      <div
        role="tablist"
        aria-label={t('interactive.visitor.tablistAria', {}, 'Choose what you are here for')}
        className="mb-4 flex flex-wrap justify-center gap-2 lg:justify-start"
        onKeyDown={(event) =>
          handleTabListKeyDown(event, {
            activeIndex,
            count: paths.length,
            isRTL,
            onSelect: (index) => setActiveId(paths[index].id),
          })
        }
      >
        {paths.map((path) => {
          const selected = path.id === activeId;
          return (
            <button
              key={path.id}
              type="button"
              role="tab"
              id={`visitor-tab-${path.id}`}
              aria-selected={selected}
              aria-controls="visitor-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(path.id)}
              className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                selected
                  ? 'border-accent-primary-dark bg-accent-primary-dark text-white'
                  : 'border-default text-secondary hover:border-accent-primary/50 hover:text-primary'
              }`}
            >
              {path.label}
            </button>
          );
        })}
      </div>

      <Card
        spotlight
        id="visitor-panel"
        role="tabpanel"
        aria-labelledby={`visitor-tab-${active.id}`}
        className="relative overflow-hidden border-default p-6 shadow-xl shadow-black/10 sm:p-7"
      >
        <div className="flex items-center gap-4">
          <picture className="shrink-0">
            <source srcSet={heroWebp} type="image/webp" />
            <img
              src={heroImage}
              alt={personalInfo.name}
              decoding="async"
              fetchPriority="high"
              width="56"
              height="56"
              className="h-14 w-14 rounded-2xl border border-default object-cover"
            />
          </picture>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-secondary">
              {active.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-primary">
              {active.title}
            </h2>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${active.id}-${language}`}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASINGS.smooth }}
          >
            <dl className="mt-5 divide-y divide-default/60 border-t border-default/60">
              {active.rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[7rem_1fr] gap-3 py-3">
                  <dt className="text-sm font-semibold text-muted">{row.label}</dt>
                  <dd className="text-sm leading-relaxed text-primary sm:text-[0.95rem]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap gap-3">{active.actions.map(renderAction)}</div>
          </motion.div>
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
