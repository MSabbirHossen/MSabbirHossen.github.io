import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';

import { portfolioData, recruiterStack } from '../data';
import { featuredApps } from '../data/home';
import Button from '../components/common/Button';
import Typography from '../components/common/Typography';
import ContactBand from '../components/page/ContactBand';
import MentorStats from '../components/page/MentorStats';
import PageHeader from '../components/page/PageHeader';
import PageSection from '../components/page/PageSection';
import RuledRow from '../components/page/RuledRow';
import ProjectScreenshot from '../components/projects/ProjectScreenshot';
import { resumeHref, whatsappLink } from '../lib/links';
import { localize } from '../lib/localize';
import { useTranslation } from '../i18n';

export default function Recruiter() {
  const { t, language } = useTranslation();
  const { personalInfo, projects, experience, education, certifications } = portfolioData;

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/recruiter`;
  const pageTitle = t('recruiter.pageTitle', { name: personalInfo.name });
  const pageDescription = t('recruiter.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const mentor = localize(
    experience.find(({ id }) => id === 'community-mentorship'),
    language
  );
  const mainCertificate = certifications.find(({ issuer }) => issuer === 'Programming Hero');

  const recruiterProfileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: pageTitle,
    url: canonicalUrl,
    description: pageDescription,
    mainEntity: {
      '@type': 'Person',
      name: personalInfo.name,
      jobTitle: t('hero.title', {}, personalInfo.title),
      url: siteUrl,
      sameAs: [personalInfo.github, personalInfo.linkedin],
      knowsAbout: personalInfo.hero.focusItems,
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
        <script type="application/ld+json">{JSON.stringify(recruiterProfileSchema)}</script>
      </Helmet>

      <PageHeader title={t('site.name')} back={{ to: '/', label: t('common.backToHome') }}>
        <div className="flex max-w-[34em] flex-col gap-4 text-reading leading-normal text-on-navy">
          <p className="font-bold text-white">
            {t('hero.title')}
            <br />
            {t('hero.location')}. {t('recruiter.remoteWorldwide')}.
          </p>
          <p>{t('recruiter.candidateSummary')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
          <Button href={whatsappLink(t('pages.contactMessage'))} variant="cta" size="xl">
            <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
            {t('site.messageOnWhatsApp')}
          </Button>
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-xl"
          >
            {t('site.downloadCv')}
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-link text-xl">
            {t('recruiter.sendEmailBtn')}
          </a>
          {[
            { href: personalInfo.linkedin, label: 'LinkedIn' },
            { href: personalInfo.github, label: 'GitHub' },
          ].map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-xl"
            >
              {label}
            </a>
          ))}
        </div>
      </PageHeader>

      <PageSection id="rec-projects" title={t('navigation.projects')}>
        <ul className="flex flex-col gap-12">
          {featuredApps.map((entry) => {
            const app = localize(entry, language);
            const project = projects.find(({ id }) => id === app.projectId);
            return (
              <li key={project.id} className="grid gap-x-8 gap-y-5 md:grid-cols-[2fr_3fr]">
                <ProjectScreenshot
                  project={project}
                  alt={app.alt}
                  loading="lazy"
                  sizes="(min-width: 768px) 25vw, 90vw"
                  className="aspect-video w-full rounded-sm border border-line object-cover object-top"
                />
                <div className="flex min-w-0 flex-col gap-2 text-lg text-muted">
                  <Typography variant="item" as="h3" className="text-primary">
                    {app.title}
                  </Typography>
                  <p className="text-xl leading-normal text-primary">{app.summary}</p>
                  <p className="leading-relaxed">{app.build}</p>
                  <div className="flex flex-wrap gap-x-7 text-primary">
                    <Link to={`/projects/${project.id}`} className="text-link font-bold">
                      {t('site.readCaseStudy')}
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t('site.openNamed', { name: app.title })}
                      className="text-link"
                    >
                      {t('site.openApp')}
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <Link to="/projects" className="text-link self-start text-xl font-bold text-primary">
          {t('site.seeAllProjects')}
        </Link>
      </PageSection>

      <PageSection id="rec-stack" title={t('skills.title')} tint>
        <dl className="grid gap-x-12 border-b border-line md:grid-cols-2">
          {recruiterStack.map((item) => {
            const { name, note } = localize(item, language);
            return (
              <div key={name} className="border-t border-line py-5">
                <dt className="text-row leading-snug font-bold text-primary">
                  <bdi>{name}</bdi>
                </dt>
                <dd className="mt-0.5 text-lg text-muted">{note}</dd>
              </div>
            );
          })}
        </dl>
      </PageSection>

      <PageSection id="rec-experience" title={t('pages.volunteerWork')}>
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

      <PageSection id="rec-credentials" title={t('pages.degreeAndCertificate')} tint>
        <ul className="border-b border-line">
          {education.slice(0, 2).map((item) => {
            const { when, degree, institution } = localize(item, language);
            return (
              <RuledRow key={item.degree} aside={when} title={degree}>
                <p className="mt-0.5 leading-normal">{institution}</p>
              </RuledRow>
            );
          })}
          {mainCertificate && (
            <RuledRow
              aside={mainCertificate.date}
              title={<bdi lang="en">{mainCertificate.title}</bdi>}
            >
              <p className="mt-0.5 leading-normal">{mainCertificate.issuer}</p>
              <a
                href={mainCertificate.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link font-bold text-primary"
              >
                {t('common.verifyCredential')}
              </a>
            </RuledRow>
          )}
        </ul>
      </PageSection>

      <ContactBand title={t('recruiter.readyToDiscussTitle')} />
    </>
  );
}
