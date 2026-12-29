import { Link } from 'react-router-dom';

import ProjectScreenshot from './ProjectScreenshot';
import Typography from '../common/Typography';
import { getProjectCopy } from '../../data/projectCopy';
import { useTranslation } from '../../i18n';

/** One app in the project list: screenshot, name, one sentence, two links. */
export default function ProjectTile({ project, eager = false }) {
  const { t, language } = useTranslation();
  const { title, summary, alt } = getProjectCopy(project, language);
  const caseStudy = `/projects/${project.id}`;

  return (
    <article className="flex min-w-0 flex-col gap-5">
      <Link
        to={caseStudy}
        aria-label={`${title}: ${t('site.readCaseStudy')}`}
        className="group block overflow-hidden rounded-sm border border-line"
      >
        <ProjectScreenshot
          project={project}
          alt={alt ?? t('pages.screenshotAlt', { name: title })}
          loading={eager ? 'eager' : 'lazy'}
          sizes="(min-width: 768px) 45vw, 90vw"
          className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-col gap-2">
        <Typography variant="item" as="h2" className="text-primary">
          {title}
        </Typography>
        <p className="max-w-[30em] text-xl leading-normal text-muted">{summary}</p>
      </div>

      <div className="flex flex-wrap gap-x-7 gap-y-1 text-lg text-primary">
        <Link to={caseStudy} className="text-link font-bold">
          {t('site.readCaseStudy')}
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('site.openNamed', { name: title })}
            className="text-link"
          >
            {t('site.openApp')}
          </a>
        )}
      </div>
    </article>
  );
}
