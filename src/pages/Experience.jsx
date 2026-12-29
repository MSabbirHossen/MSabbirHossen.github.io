import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import { portfolioData } from '../data';
import { getProjectCopy } from '../data/projectCopy';
import ContactBand from '../components/page/ContactBand';
import MentorStats from '../components/page/MentorStats';
import PageHeader from '../components/page/PageHeader';
import PageLinks from '../components/page/PageLinks';
import PageSection from '../components/page/PageSection';
import RuledRow from '../components/page/RuledRow';
import Typography from '../components/common/Typography';
import Skills from '../components/skills/Skills';
import { localize } from '../lib/localize';
import { useTranslation } from '../i18n';

export default function ExperiencePage() {
  const { t, language } = useTranslation();
  const { experience, projects, personalInfo } = portfolioData;
  const mentor = localize(
    experience.find(({ id }) => id === 'community-mentorship'),
    language
  );

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/experience`;
  const pageTitle = t('experience.pageTitle', { name: personalInfo.name });
  const pageDescription = t('experience.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const experienceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: pageTitle,
    description: pageDescription,
    url: canonicalUrl,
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
        <script type="application/ld+json">{JSON.stringify(experienceSchema)}</script>
      </Helmet>

      <PageHeader
        title={t('experience.pageHeading')}
        back={{ to: '/', state: { scrollToSection: 'background' }, label: t('common.backToHome') }}
      />

      <PageSection title={t('pages.volunteerWork')}>
        <div>
          <Typography variant="item" as="h3" className="text-primary">
            {mentor.role}
          </Typography>
          <p className="mt-1 text-xl text-muted">{mentor.company.split(' · ')[0]}</p>
        </div>
        <p className="max-w-[34em] text-reading leading-normal text-primary">
          {t('pages.mentorText')}
        </p>
        <MentorStats />
      </PageSection>

      <PageSection title={t('navigation.projects')} tint>
        <ul className="border-b border-line">
          {projects.map((project) => {
            const { title, summary } = getProjectCopy(project, language);
            return (
              <RuledRow
                key={project.id}
                aside={project.year}
                title={
                  <Link
                    to={`/projects/${project.id}`}
                    className="underline decoration-2 underline-offset-6 hover:decoration-4"
                  >
                    {title}
                  </Link>
                }
              >
                <p className="mt-0.5 leading-normal">{summary}</p>
              </RuledRow>
            );
          })}
        </ul>
      </PageSection>

      <Skills />

      <div className="wide-shell pb-[clamp(3rem,6vw,5rem)]">
        <PageLinks
          links={[
            { to: '/education', label: t('navigation.education') },
            { to: '/certifications', label: t('site.certificates') },
          ]}
        />
      </div>

      <ContactBand />
    </>
  );
}
