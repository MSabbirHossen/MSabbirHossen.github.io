import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';

import { portfolioData } from '../data';
import { getProjectCopy } from '../data/projectCopy';
import Button from '../components/common/Button';
import Typography from '../components/common/Typography';
import ContactBand from '../components/page/ContactBand';
import Disclosure from '../components/page/Disclosure';
import PageHeader from '../components/page/PageHeader';
import PageSection from '../components/page/PageSection';
import ProjectNotFound from '../components/project-details/ProjectNotFound';
import ProjectScreenshot from '../components/projects/ProjectScreenshot';
import { useTranslation } from '../i18n';
import { getProjectMeta } from '../lib/projectMeta';

/** "Label: detail" notes get a bold label; other notes stay as written. */
function NoteText({ text, splitLabel }) {
  const colon = splitLabel ? text.indexOf(': ') : -1;
  if (colon < 1 || colon > 60) return text;

  return (
    <>
      <strong className="text-primary">{text.slice(0, colon)}.</strong> {text.slice(colon + 2)}
    </>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const { t, language } = useTranslation();

  const allProjects = portfolioData.projects;
  const project = allProjects.find((item) => item.id === slug);

  if (!project) {
    return <ProjectNotFound />;
  }

  const nextProject = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];
  const copy = getProjectCopy(project, language);
  const nextTitle = getProjectCopy(nextProject, language).title;
  const formatNumber = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-US').format;

  const weeks = parseInt(project.duration, 10);
  const facts = [
    { label: t('pages.builtBy'), value: t('pages.justMe'), show: project.role?.startsWith('Solo') },
    { label: t('pages.year'), value: project.year, show: Boolean(project.year) },
    {
      label: t('pages.buildTime'),
      value: t('pages.weeks', { count: formatNumber(weeks) }),
      show: weeks > 0,
    },
  ].filter(({ show }) => show);

  const notes = [
    { key: 'allFeatures', items: project.features ?? project.keyFeatures },
    { key: 'architecture', items: project.architecture },
    { key: 'problems', items: project.challenges },
    { key: 'lessons', items: project.lessonsLearned },
    { key: 'endpoints', items: project.apiEndpoints },
    { key: 'future', items: project.futureImprovements },
  ].filter(({ items }) => items?.length > 0);

  const siteUrl = portfolioData.personalInfo.website.replace(/\/$/, '');
  const {
    title: pageTitle,
    description: metaDescription,
    url: canonicalUrl,
    image: socialImage,
  } = getProjectMeta(project, portfolioData.personalInfo.website);

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    applicationCategory: 'WebApplication',
    operatingSystem: 'All',
    description: metaDescription,
    url: canonicalUrl,
    author: {
      '@type': 'Person',
      name: 'Md. Sabbir Hossen',
      jobTitle: 'Junior MERN Stack Developer',
      url: siteUrl,
    },
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    ...(project.liveUrl ? { installUrl: project.liveUrl } : {}),
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={socialImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={socialImage} />
        <script type="application/ld+json">{JSON.stringify(projectSchema)}</script>
      </Helmet>

      <PageHeader
        title={copy.title}
        intro={copy.summary}
        back={{ to: '/projects', label: t('site.allProjects') }}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {project.liveUrl && (
            <Button href={project.liveUrl} variant="light" size="xl">
              {t('site.openApp')}
            </Button>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-xl"
            >
              {t('pages.seeCode')}
            </a>
          )}
        </div>
      </PageHeader>

      {/* The screenshot hangs from the navy header onto the page. */}
      <div className="relative -mt-px bg-linear-to-b from-navy from-35% to-transparent to-35%">
        <div className="wide-shell">
          <ProjectScreenshot
            project={project}
            alt={copy.alt ?? t('pages.screenshotAlt', { name: copy.title })}
            sizes="(min-width: 1440px) 1280px, 90vw"
            className="aspect-video w-full rounded-sm border border-line object-cover object-top"
          />
          <dl className="flex flex-wrap gap-x-16 gap-y-4 pt-8 text-lg">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="text-row font-bold text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {copy.points.length > 0 && (
        <PageSection title={t('pages.whatItDoes')}>
          <ul className="border-b border-line">
            {copy.points.map((point) => (
              <li
                key={point}
                className="border-t border-line py-6 text-row leading-snug text-primary"
              >
                {point}
              </li>
            ))}
          </ul>
        </PageSection>
      )}

      <PageSection id="architecture" title={t('site.howBuilt')} tint>
        {copy.build && (
          <p className="max-w-[34em] text-reading leading-normal text-primary">{copy.build}</p>
        )}
        <div className="border-t border-line pt-6 text-lg">
          <h3 className="font-bold text-primary">{t('pages.tools')}</h3>
          <p dir="ltr" className="mt-1 max-w-[42em] text-muted rtl:text-end">
            {(project.technologies ?? []).map((tool) => tool.name ?? tool).join(', ')}
          </p>
        </div>
      </PageSection>

      <PageSection title={t('pages.moreDetail')}>
        <p className="text-xl text-muted">{t('pages.technicalNotes')}</p>
        <div>
          <Disclosure title={t('pages.fullDescription')}>
            <p lang="en" dir="ltr" className="leading-relaxed">
              {project.overview}
            </p>
          </Disclosure>
          {notes.map(({ key, items }) => (
            <Disclosure key={key} title={t(`pages.${key}`, { count: formatNumber(items.length) })}>
              <ul lang="en" dir="ltr" className="flex flex-col gap-4 leading-relaxed">
                {items.map((item) => (
                  <li key={item} className="wrap-anywhere">
                    <NoteText text={item} splitLabel={key !== 'endpoints'} />
                  </li>
                ))}
              </ul>
            </Disclosure>
          ))}
        </div>
      </PageSection>

      <Link
        to={`/projects/${nextProject.id}`}
        className="group block bg-mist"
        aria-label={`${t('pages.nextProject')}: ${nextTitle}`}
      >
        <div className="wide-shell flex items-center justify-between gap-8 py-[clamp(2.5rem,5vw,4rem)]">
          <div>
            <p className="text-lg text-muted">{t('pages.nextProject')}</p>
            <Typography
              variant="section"
              as="p"
              className="text-primary underline-offset-8 group-hover:underline"
            >
              {nextTitle}
            </Typography>
          </div>
          <HiArrowRight className="rtl-flip h-10 w-10 shrink-0 text-primary" aria-hidden="true" />
        </div>
      </Link>

      <ContactBand
        title={t('pages.projectContact', { name: copy.title })}
        message={t('pages.projectMessage', { name: copy.title })}
      />
    </>
  );
}
