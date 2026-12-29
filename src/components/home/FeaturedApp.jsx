import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiChevronDown } from 'react-icons/hi';

import ProjectScreenshot from '../projects/ProjectScreenshot';
import Typography from '../common/Typography';
import { useTranslation } from '../../i18n';

export default function FeaturedApp({ app, project, wide = false }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const newTab = { href: project.liveUrl, target: '_blank', rel: 'noopener noreferrer' };

  return (
    <article className={`flex min-w-0 flex-col gap-6 ${wide ? 'md:col-span-2' : ''}`}>
      <a
        {...newTab}
        aria-label={t('site.openNamed', { name: app.title })}
        className="group block overflow-hidden rounded-sm border border-line"
      >
        <ProjectScreenshot
          project={project}
          alt={app.alt}
          loading="lazy"
          sizes={wide ? '(min-width: 1440px) 1280px, 90vw' : '(min-width: 768px) 45vw, 90vw'}
          className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </a>

      <div className="flex flex-col gap-2">
        <Typography variant="item" as="h3" className="text-primary">
          {app.title}
        </Typography>
        <p className="max-w-[34em] text-xl leading-normal text-muted">{app.summary}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-lg">
        <a {...newTab} className="text-link font-bold text-primary">
          {t('site.openApp')}
        </a>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-muted hover:text-primary"
        >
          {t('site.howBuilt')}
          <HiChevronDown
            aria-hidden="true"
            className={`h-5 w-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      <div
        id={panelId}
        hidden={!isOpen}
        className="rounded-sm bg-mist px-6 py-5 text-lg text-primary"
      >
        <p className="leading-normal">{app.build}</p>
        <Link to={`/projects/${project.id}`} className="text-link mt-1 font-bold">
          {t('site.readCaseStudy')}
        </Link>
      </div>
    </article>
  );
}
