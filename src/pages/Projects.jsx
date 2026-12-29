import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';

import { portfolioData } from '../data';
import { getProjectCopy } from '../data/projectCopy';
import Typography from '../components/common/Typography';
import ContactBand from '../components/page/ContactBand';
import OptionButton from '../components/page/OptionButton';
import PageHeader from '../components/page/PageHeader';
import ProjectTile from '../components/projects/ProjectTile';
import { useTranslation } from '../i18n';

const ALL = 'All';
// React is in every project, so it would filter nothing.
const TOOL_FILTERS = [ALL, 'TypeScript', 'MongoDB', 'Firebase'];

const toolNames = (project) => (project.technologies ?? []).map((tool) => tool.name ?? tool);

export default function ProjectsPage() {
  const { t, language } = useTranslation();
  const { projects, personalInfo } = portfolioData;
  const [activeTool, setActiveTool] = useState(ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const formatNumber = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-US').format;

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/projects`;
  const pageTitle = t('projects.pageTitle', { name: personalInfo.name });
  const pageDescription = t('projects.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const shownProjects = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return [...projects]
      .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999))
      .filter((project) => {
        const tools = toolNames(project);
        if (activeTool !== ALL && !tools.some((name) => name.includes(activeTool))) return false;

        const copy = getProjectCopy(project, language);
        return [project.title, project.category, project.overview, copy.summary, ...tools]
          .join(' ')
          .toLowerCase()
          .includes(query);
      });
  }, [projects, activeTool, searchQuery, language]);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: pageTitle,
    description: pageDescription,
    url: canonicalUrl,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: p.title,
        url: `${canonicalUrl}/${p.id}`,
      })),
    },
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={socialImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={socialImage} />
        <script type="application/ld+json">{JSON.stringify(collectionSchema)}</script>
      </Helmet>

      <PageHeader
        title={t('site.allProjects')}
        intro={t('pages.projectsIntro', { count: formatNumber(projects.length) })}
        back={{ to: '/', state: { scrollToSection: 'projects' }, label: t('common.backToHome') }}
      />

      <div className="wide-shell flex flex-col gap-[clamp(2.5rem,5vw,4rem)] py-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label={t('projects.searchPlaceholder')}
            placeholder={t('projects.searchPlaceholder')}
            className="min-h-13 w-full rounded-xs border border-line bg-surface px-4 text-lg text-primary placeholder:text-muted sm:max-w-sm"
          />
          <div role="group" aria-label={t('pages.filterByTool')} className="flex flex-wrap gap-2">
            {TOOL_FILTERS.map((tool) => (
              <OptionButton
                key={tool}
                selected={activeTool === tool}
                onClick={() => setActiveTool(tool)}
              >
                {tool === ALL ? t('common.all') : tool}
              </OptionButton>
            ))}
          </div>
        </div>

        <p role="status" className="sr-only">
          {t('projects.showingCount', { count: shownProjects.length, total: projects.length })}
        </p>

        {shownProjects.length > 0 ? (
          <div className="grid gap-x-[clamp(1.5rem,3.5vw,3rem)] gap-y-[clamp(3rem,5vw,4.5rem)] md:grid-cols-2">
            {shownProjects.map((project, index) => (
              <ProjectTile key={project.id} project={project} eager={index < 2} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3">
            <Typography variant="item" as="h2" className="text-primary">
              {t('pages.noMatch')}
            </Typography>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTool(ALL);
              }}
              className="text-link cursor-pointer text-xl font-bold text-primary"
            >
              {t('projects.clearFilters')}
            </button>
          </div>
        )}
      </div>

      <ContactBand />
    </>
  );
}
