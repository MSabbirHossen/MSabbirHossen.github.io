import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';

import { portfolioData } from '../../data';
import { localize } from '../../lib/localize';
import { navigateToSection } from '../../lib/navigation';
import { EASINGS } from '../../lib/motion';
import { useTheme } from '../../contexts/ThemeContext';
import { useTranslation } from '../../i18n';

/**
 * Search button plus a "/" keyboard palette for jumping to sections, projects,
 * pages and quick actions (CV, WhatsApp, theme, language). Render one instance
 * with `enableShortcut` so the shortcut is registered once.
 */
export default function CommandPalette({ className = '', enableShortcut = false }) {
  const { t, language, setLanguage, supportedLanguages } = useTranslation();
  const { resolvedTheme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);

  const { personalInfo, projects } = portfolioData;
  const resumeHref = `${import.meta.env.BASE_URL}${personalInfo.resumeUrl.replace(/^\//, '')}`;

  useEffect(() => {
    if (!enableShortcut) return undefined;
    // "/" opens search (⌘K / Ctrl+K already opens the AI Portfolio Guide).
    const onKeyDown = (event) => {
      const target = event.target;
      const isTyping =
        target instanceof window.HTMLElement &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || isTyping) return;
      event.preventDefault();
      setQuery('');
      setActiveIndex(0);
      setOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableShortcut]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const trigger = triggerRef.current;
    window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  const commands = useMemo(() => {
    const group = {
      section: t('interactive.palette.groupSection', {}, 'Section'),
      project: t('interactive.palette.groupProject', {}, 'Project'),
      page: t('interactive.palette.groupPage', {}, 'Page'),
      action: t('interactive.palette.groupAction', {}, 'Action'),
    };
    const goSection = (sectionId) => () => navigateToSection({ sectionId, location, navigate });

    const sections = ['projects', 'about', 'experience', 'skills', 'education', 'contact'].map(
      (id) => ({
        id: `s-${id}`,
        group: group.section,
        label: t(`navigation.${id}`),
        run: goSection(id),
      })
    );

    const projectItems = [...projects]
      .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999))
      .map((project) => {
        const local = localize(project, language);
        return {
          id: `p-${project.id}`,
          group: group.project,
          label: local.title,
          hint: local.category,
          run: () => navigate(`/projects/${project.id}`),
        };
      });

    const pages = [
      ['/recruiter', 'navigation.recruiterQuickScan'],
      ['/projects', 'navigation.allProjects'],
      ['/developer', 'navigation.developerHub'],
      ['/certifications', 'navigation.allCertifications'],
    ].map(([to, key]) => ({
      id: `g-${to}`,
      group: group.page,
      label: t(key),
      run: () => navigate(to),
    }));

    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    const actions = [
      {
        id: 'a-cv',
        group: group.action,
        label: t('interactive.palette.downloadCv', {}, 'Download CV'),
        run: () => window.open(resumeHref, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'a-wa',
        group: group.action,
        label: t('interactive.palette.whatsapp', {}, 'Message on WhatsApp'),
        run: () => window.open(personalInfo.whatsappUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'a-theme',
        group: group.action,
        label:
          nextTheme === 'light'
            ? t('interactive.palette.lightTheme', {}, 'Switch to light theme')
            : t('interactive.palette.darkTheme', {}, 'Switch to dark theme'),
        run: () => setTheme(nextTheme),
      },
      ...Object.values(supportedLanguages ?? {})
        .filter((lang) => lang.code !== language)
        .map((lang) => ({
          id: `a-lang-${lang.code}`,
          group: group.action,
          label: `${t('interactive.palette.language', {}, 'Language')}: ${lang.nativeName}`,
          run: () => setLanguage(lang.code),
        })),
    ];

    return [...projectItems, ...sections, ...pages, ...actions];
  }, [
    t,
    language,
    location,
    navigate,
    projects,
    personalInfo.whatsappUrl,
    resumeHref,
    resolvedTheme,
    setTheme,
    setLanguage,
    supportedLanguages,
  ]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ''} ${command.group}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const closePalette = () => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
  };

  const runCommand = (command) => {
    closePalette();
    command.run();
  };

  const onPaletteKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      runCommand(results[activeIndex]);
    }
  };

  useEffect(() => {
    document.getElementById(`palette-option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={t('interactive.palette.open', {}, 'Search the portfolio')}
        className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-default px-3 text-sm font-medium text-secondary transition-colors hover:border-accent-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${className}`}
      >
        <FaSearch className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden xl:inline">{t('interactive.palette.button', {}, 'Search')}</span>
        <kbd className="hidden rounded-md border border-default px-1.5 font-mono text-[0.7rem] text-muted xl:inline">
          /
        </kbd>
      </button>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/60 px-4 pt-[12vh] backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closePalette();
              }}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={t('interactive.palette.open', {}, 'Search the portfolio')}
                onKeyDown={onPaletteKeyDown}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASINGS.smooth }}
                className="w-full max-w-xl overflow-hidden rounded-2xl border border-default bg-light-surface shadow-2xl dark:bg-dark-card"
              >
                <div className="flex items-center gap-3 border-b border-default px-4">
                  <FaSearch className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setActiveIndex(0);
                    }}
                    role="combobox"
                    aria-expanded="true"
                    aria-controls="palette-results"
                    aria-activedescendant={
                      results[activeIndex] ? `palette-option-${activeIndex}` : undefined
                    }
                    aria-label={t('interactive.palette.open', {}, 'Search the portfolio')}
                    placeholder={t(
                      'interactive.palette.placeholder',
                      {},
                      'Jump to a project, section or action'
                    )}
                    className="min-h-14 w-full bg-transparent text-base text-primary placeholder:text-muted focus:outline-none"
                  />
                  <kbd className="rounded-md border border-default px-1.5 font-mono text-[0.7rem] text-muted">
                    Esc
                  </kbd>
                </div>

                <ul
                  id="palette-results"
                  role="listbox"
                  className="max-h-[50vh] overflow-y-auto p-2"
                >
                  {results.map((command, index) => (
                    <li
                      key={command.id}
                      id={`palette-option-${index}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => runCommand(command)}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 ${
                        index === activeIndex ? 'bg-accent-primary/10' : ''
                      }`}
                    >
                      <span className="w-16 shrink-0 font-mono text-[0.7rem] uppercase text-accent-secondary">
                        {command.group}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-primary">
                          {command.label}
                        </span>
                        {command.hint && (
                          <span className="block truncate text-xs text-muted">{command.hint}</span>
                        )}
                      </span>
                    </li>
                  ))}
                  {results.length === 0 && (
                    <li className="px-3 py-6 text-center text-sm text-muted">
                      {t('interactive.palette.empty', {}, 'Nothing matches. Try “React” or “CV”.')}
                    </li>
                  )}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
