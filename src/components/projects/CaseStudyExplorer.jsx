import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

import Card from '../common/Card';
import Button from '../common/Button';
import ProjectStatusBadge from './ProjectStatusBadge';
import { localize } from '../../lib/localize';
import { handleTabListKeyDown } from '../../lib/tabs';
import { EASINGS } from '../../lib/motion';
import { useTranslation } from '../../i18n';

const VIEWS = ['overview', 'architecture', 'challenge'];

/**
 * Homepage explorer for the flagship projects: pick a project on the left,
 * then read it like a case study (overview, architecture, hardest problem).
 */
export default function CaseStudyExplorer({ projects }) {
  const { t, language, isRTL } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [view, setView] = useState('overview');

  if (!projects.length) return null;

  const items = projects.map((project) => localize(project, language));
  const project = items[activeIndex];
  const viewIndex = VIEWS.indexOf(view);

  const viewLabels = {
    overview: t('interactive.caseStudy.overview', {}, 'Overview'),
    architecture: t('interactive.caseStudy.architecture', {}, 'Architecture'),
    challenge: t('interactive.caseStudy.challenge', {}, 'Hardest problem'),
  };

  const selectProject = (index) => {
    setActiveIndex(index);
    setView('overview');
  };

  const renderView = () => {
    if (view === 'architecture') {
      return (
        <ul className="space-y-3">
          {(project.architecture ?? []).slice(0, 4).map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-secondary">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }

    if (view === 'challenge') {
      return (
        <p className="text-base leading-relaxed text-secondary sm:text-lg">
          {project.challenges?.[0]}
        </p>
      );
    }

    return (
      <div className="space-y-5">
        <p className="text-base leading-relaxed text-secondary sm:text-lg">
          {project.summary ?? project.overview}
        </p>
        {project.recruiterHighlights?.length > 0 && (
          <ul className="space-y-2.5">
            {project.recruiterHighlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-primary">
                <FaCheckCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-success"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[18rem_1fr]">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={t('interactive.caseStudy.projectsAria', {}, 'Flagship projects')}
        className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
        onKeyDown={(event) =>
          handleTabListKeyDown(event, {
            activeIndex,
            count: items.length,
            isRTL,
            onSelect: selectProject,
          })
        }
      >
        {items.map((item, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`case-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="case-study-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectProject(index)}
              className={`min-w-60 cursor-pointer rounded-2xl border p-4 text-start transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary lg:min-w-0 ${
                selected
                  ? 'border-accent-primary/60 bg-surface shadow-lg shadow-accent-primary/10'
                  : 'border-default bg-surface/60 hover:border-accent-primary/40'
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-display text-lg font-semibold text-primary">
                  {item.title}
                </span>
              </span>
              <span className="mt-1 block text-sm text-muted">{item.category}</span>
            </button>
          );
        })}
      </div>

      <Card
        id="case-study-panel"
        role="tabpanel"
        aria-labelledby={`case-tab-${project.id}`}
        hover={false}
        padding=""
        className="overflow-hidden border-default"
      >
        {project.previewImage && (
          <Link
            to={`/projects/${project.id}`}
            aria-label={`${t('interactive.caseStudy.readFull', {}, 'Read the full case study')}: ${project.title}`}
            className="block aspect-[11/5] overflow-hidden border-b border-default bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-primary"
          >
            <img
              key={project.id}
              src={`${import.meta.env.BASE_URL}${project.previewImage}.webp`}
              srcSet={`${import.meta.env.BASE_URL}${project.previewImage}-800.webp 800w, ${import.meta.env.BASE_URL}${project.previewImage}.webp 1600w`}
              sizes="(min-width: 1024px) 800px, 100vw"
              width="1600"
              height="727"
              alt=""
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </Link>
        )}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-bold text-primary sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {[project.role, project.year].filter(Boolean).join(' · ')}
              </p>
            </div>
            <ProjectStatusBadge status={projects[activeIndex].status} />
          </div>

          <div
            role="tablist"
            aria-label={t('interactive.caseStudy.viewsAria', {}, 'Case study sections')}
            className="mt-6 flex gap-6 border-b border-default/60"
            onKeyDown={(event) =>
              handleTabListKeyDown(event, {
                activeIndex: viewIndex,
                count: VIEWS.length,
                isRTL,
                onSelect: (index) => setView(VIEWS[index]),
              })
            }
          >
            {VIEWS.map((id) => {
              const selected = id === view;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setView(id)}
                  className={`-mb-px min-h-11 cursor-pointer border-b-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:text-base ${
                    selected
                      ? 'border-accent-primary text-primary'
                      : 'border-transparent text-muted hover:text-primary'
                  }`}
                >
                  {viewLabels[id]}
                </button>
              );
            })}
          </div>

          <div className="min-h-44 pt-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${project.id}-${view}-${language}`}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASINGS.smooth }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {(project.technologies ?? []).slice(0, 7).map((tech) => (
              <span
                key={tech.name}
                className="rounded-full border border-default bg-surface/80 px-3 py-1 font-mono text-xs text-secondary"
              >
                {tech.name}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              as={Link}
              to={`/projects/${project.id}`}
              variant="primary"
              size="md"
              icon={FaArrowRight}
              iconPosition={isRTL ? 'left' : 'right'}
              className="shadow-lg shadow-accent-primary/20"
            >
              {t('interactive.caseStudy.readFull', {}, 'Read the full case study')}
            </Button>
            {project.liveUrl && (
              <Button
                variant="outline"
                size="md"
                href={project.liveUrl}
                icon={FaExternalLinkAlt}
                className="border-default hover:border-accent-primary/50"
              >
                {t('interactive.caseStudy.live', {}, 'Live app')}
              </Button>
            )}
            {project.githubUrl && (
              <Button
                variant="outline"
                size="md"
                href={project.githubUrl}
                icon={FaGithub}
                className="border-default hover:border-accent-primary/50"
              >
                {t('interactive.caseStudy.source', {}, 'Source')}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
