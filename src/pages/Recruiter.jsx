import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaWhatsapp,
} from 'react-icons/fa';

import { portfolioData, recruiterStack } from '../data';
import { localize } from '../lib/localize';
import Typography from '../components/common/Typography';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Reveal from '../components/animations/Reveal';
import { useTranslation } from '../i18n';

export default function Recruiter() {
  const { t, isRTL, language } = useTranslation();
  const formatNumber = (value) =>
    new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-US').format(value);
  const { personalInfo, projects, experience, education, certifications } = portfolioData;

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/recruiter`;
  const pageTitle = t('recruiter.pageTitle', { name: personalInfo.name });
  const pageDescription = t('recruiter.pageDescription');
  const socialImage = `${siteUrl}/og-image.svg`;

  // Top 3 Flagship Projects in approved ranking
  const topProjects = ['report-bd', 'eta-digital-education-platform', 'life-os']
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean)
    .map((project) => localize(project, language));

  const topProjectIds = topProjects.map((p) => p.id);

  // Experience that adds new evidence: skip entries already shown as flagship projects.
  const additionalExperience = experience
    .filter((role) => !topProjectIds.includes(role.projectSlug))
    .slice(0, 3)
    .map((role) => localize(role, language));

  // Keep the English status for logic; show the localized copy.
  const shownEducation = education.slice(0, 2).map((edu) => ({
    ...localize(edu, language),
    inProgress: edu.status?.includes('Progress'),
  }));

  const jumpLinks = [
    { href: '#rec-projects', label: t('navigation.projects') },
    { href: '#rec-stack', label: t('navigation.skills') },
    { href: '#rec-experience', label: t('navigation.experience') },
    { href: '#rec-credentials', label: t('navigation.certifications') },
  ];

  const proofMetrics = [
    { value: formatNumber(projects.length), label: t('recruiter.metricShipped'), to: '/projects' },
    { value: 'BS CS', label: t('recruiter.metricDegree'), to: '/education' },
    {
      value: `${formatNumber(8000)}+`,
      label: t('recruiter.metricMembers'),
      href: '#rec-experience',
    },
    {
      value: formatNumber(certifications.length),
      label: t('recruiter.metricCertificates'),
      to: '/certifications',
    },
  ];

  const demonstratedStack = recruiterStack.map((item) => localize(item, language));

  // The mobile contact bar sits at the bottom of the viewport; lift the
  // floating buttons and page end above it while this page is mounted.
  useEffect(() => {
    document.documentElement.classList.add('has-mobile-cta');
    return () => document.documentElement.classList.remove('has-mobile-cta');
  }, []);

  const primaryCert = certifications.find(
    (c) => c.issuer === 'Programming Hero' || c.type?.includes('Professional')
  );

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

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Navigation & Header Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-default/40 pb-6">
          <Button
            as={Link}
            to="/"
            variant="ghost"
            size="sm"
            icon={FaArrowLeft}
            className={`px-0 hover:text-accent-primary ${isRTL ? '[&>svg]:rotate-180' : ''}`}
          >
            {t('recruiter.backToPortfolio')}
          </Button>

          <nav aria-label={t('recruiter.jumpNavLabel')} className="hidden sm:block">
            <ul className="flex flex-wrap items-center gap-1 text-sm">
              {jumpLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-lg px-3 text-secondary transition-colors hover:bg-accent-primary/5 hover:text-accent-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* 1. Candidate Identity & Immediate Value Block */}
        <Reveal fade={false}>
          <Card
            hover={false}
            className="border-accent-primary/40 p-6 sm:p-8 bg-surface/90 shadow-xl shadow-accent-primary/5"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    {t('recruiter.availableFullTime')}
                  </span>
                </div>

                <div>
                  <Typography
                    variant="h1"
                    className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight"
                  >
                    {personalInfo.name}
                  </Typography>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-accent-primary">
                    {t('recruiter.titleLine')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-sm text-secondary">
                  <span className="flex items-center gap-1.5">
                    <FaMapMarkerAlt className="text-accent-secondary" aria-hidden="true" />
                    <span>{t('hero.location', {}, personalInfo.shortLocation)}</span>
                  </span>
                  <span>{t('recruiter.remoteWorldwide')}</span>
                </div>

                <Typography
                  variant="body"
                  className="text-sm sm:text-base leading-relaxed text-secondary pt-2"
                >
                  {t('recruiter.candidateSummary')}
                </Typography>
              </div>

              {/* Direct Fast Actions: WhatsApp leads, CV supports, the rest stays quiet */}
              <div className="flex shrink-0 flex-col gap-2.5 border-t border-default/40 pt-4 md:w-60 md:border-t-0 md:pt-0">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  {t('recruiter.directContactHeading')}
                </p>

                {personalInfo.whatsappUrl && (
                  <Button
                    href={personalInfo.whatsappUrl}
                    variant="primary"
                    size="md"
                    icon={FaWhatsapp}
                    className="w-full justify-center"
                  >
                    {t('recruiter.whatsappChat')}
                  </Button>
                )}

                <Button
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="md"
                  icon={FaDownload}
                  className="w-full justify-center"
                >
                  {t('recruiter.downloadCvPdf')}
                </Button>

                <div className="flex items-center justify-between gap-1 border-t border-default/30 pt-2">
                  <Button
                    href={`mailto:${personalInfo.email}`}
                    variant="ghost"
                    size="sm"
                    icon={FaEnvelope}
                    className="min-h-11 px-2"
                  >
                    {t('recruiter.emailSabbir')}
                  </Button>
                  <div className="flex items-center">
                    {personalInfo.github && (
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-secondary transition-colors hover:text-primary"
                        aria-label={t('github.visitProfile', {}, 'Visit GitHub Profile')}
                      >
                        <FaGithub className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )}
                    {personalInfo.linkedin && (
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-secondary transition-colors hover:text-accent-primary"
                        aria-label="LinkedIn"
                      >
                        <FaLinkedin className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* 2. Executive Recruiter Proof Points */}
        <Reveal fade={false} delay={0.1}>
          {/* Each figure links to the proof behind it */}
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {proofMetrics.map((metric) => (
              <Card
                key={metric.label}
                as={metric.to ? Link : 'a'}
                {...(metric.to ? { to: metric.to } : { href: metric.href })}
                className="block p-4 text-center border-default"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-primary">{metric.value}</p>
                <p className="mt-0.5 text-xs text-muted">{metric.label}</p>
              </Card>
            ))}
          </div>
        </Reveal>

        {/* 3. Top 3 Flagship Projects (Primary Engineering Evidence) */}
        <section id="rec-projects" className="mt-12 scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-default/40 pb-4">
            <div>
              <Typography variant="h2" className="text-2xl font-bold text-primary">
                {t('recruiter.topProjectsTitle', { count: formatNumber(topProjects.length) })}
              </Typography>
              <p className="text-xs sm:text-sm text-secondary mt-0.5">
                {t('recruiter.topProjectsDesc')}
              </p>
            </div>

            <Button as={Link} to="/projects" variant="outline" size="sm" className="text-xs">
              {t('recruiter.browseAllBtn', { count: projects.length })}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {topProjects.map((project, idx) => {
              const image = project.screenshots?.[0];
              const imageSrc = image
                ? image.startsWith('http')
                  ? image
                  : `${import.meta.env.BASE_URL}${image.replace(/^\//, '')}`
                : null;
              const highlights = (project.recruiterHighlights || project.keyFeatures || []).slice(
                0,
                2
              );

              return (
                <Reveal fade={false} key={project.id} delay={idx * 0.08}>
                  <Card hover={false} className="border-default p-6 sm:p-7">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                      {/* Project Image */}
                      {imageSrc && (
                        <div className="lg:col-span-5 overflow-hidden rounded-xl border border-default surface">
                          <img
                            src={imageSrc}
                            alt=""
                            aria-hidden="true"
                            className="aspect-video w-full object-cover"
                          />
                        </div>
                      )}

                      {/* Project Details */}
                      <div
                        className={`space-y-3.5 ${imageSrc ? 'lg:col-span-7' : 'lg:col-span-12'}`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-primary/10 text-xs font-bold text-accent-primary">
                              #{idx + 1}
                            </span>
                            <Badge variant="primary" className="text-xs">
                              {project.category}
                            </Badge>
                          </div>

                          {project.status && (
                            <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              {project.status}
                            </span>
                          )}
                        </div>

                        <div>
                          <Link
                            to={`/projects/${project.id}`}
                            className="text-xl font-bold text-primary hover:text-accent-primary transition-colors"
                          >
                            {project.title}
                          </Link>
                          <p dir="auto" className="mt-1 text-sm leading-relaxed text-secondary">
                            {project.summary || project.overview}
                          </p>
                        </div>

                        {/* Engineering Highlights */}
                        {highlights.length > 0 && (
                          <div className="space-y-1.5 border-t border-default/40 pt-2.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-accent-secondary">
                              {t('recruiter.keyArchitecturalContribution')}
                            </p>
                            <ul className="space-y-1 text-sm text-secondary">
                              {highlights.map((item, hIdx) => (
                                <li key={hIdx} className="flex items-start gap-2">
                                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                                  <span dir="auto">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Tech Pills & Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-default/40 pt-3">
                          <div className="flex flex-wrap gap-1.5">
                            {(project.technologies || []).slice(0, 5).map((tech) => (
                              <span
                                key={tech.name || tech}
                                className="rounded-md border border-default/70 bg-surface/70 px-2 py-0.5 text-xs font-medium text-secondary"
                              >
                                {tech.name || tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <Button
                                href={project.liveUrl}
                                variant="outline"
                                size="sm"
                                icon={FaExternalLinkAlt}
                                iconPosition="right"
                                className="text-xs py-1 px-2.5"
                              >
                                {t('recruiter.demoBtn')}
                              </Button>
                            )}
                            {project.githubUrl && (
                              <Button
                                href={project.githubUrl}
                                variant="ghost"
                                size="sm"
                                icon={FaGithub}
                                className="text-xs py-1 px-2.5"
                              >
                                {t('recruiter.codeBtn')}
                              </Button>
                            )}
                            <Button
                              as={Link}
                              to={`/projects/${project.id}`}
                              variant="outline"
                              size="sm"
                              className="text-xs py-1 px-3"
                            >
                              {t('recruiter.caseStudyBtn')}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 4. Core Demonstrated Skills Matrix: one compact list, not eight tiles */}
        <section id="rec-stack" className="mt-12 scroll-mt-28 space-y-4">
          <div className="border-b border-default/40 pb-3">
            <Typography variant="h2" className="text-2xl font-bold text-primary">
              {t('recruiter.demonstratedStackTitle')}
            </Typography>
            <p className="text-xs sm:text-sm text-secondary mt-0.5">
              {t('recruiter.demonstratedStackDesc')}
            </p>
          </div>

          <Card hover={false} padding="p-5 sm:p-6" className="border-default">
            <dl className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {demonstratedStack.map((item) => (
                <div key={item.name} className="flex flex-col gap-0.5">
                  <dt className="text-sm font-bold text-primary">{item.name}</dt>
                  <dd dir="auto" className="text-sm text-muted">
                    {item.note}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </section>

        {/* 5. Selected Experience & Leadership: only entries that add new evidence */}
        <section id="rec-experience" className="mt-12 scroll-mt-28 space-y-4">
          <div className="border-b border-default/40 pb-3">
            <Typography variant="h2" className="text-2xl font-bold text-primary">
              {t('recruiter.practicalExperienceTitle')}
            </Typography>
            <p className="text-xs sm:text-sm text-secondary mt-0.5">
              {t('recruiter.practicalExperienceDesc')}
            </p>
          </div>

          <div className="space-y-4">
            {additionalExperience.map((role) => (
              <Card
                hover={false}
                key={role.id || role.company}
                className="p-5 sm:p-6 border-default"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-default/30 pb-3">
                  <div>
                    <h3 dir="auto" className="text-base sm:text-lg font-bold text-primary">
                      {role.role}
                    </h3>
                    <p dir="auto" className="text-xs text-secondary font-medium">
                      {role.company}
                    </p>
                  </div>
                  <Badge variant="primary" className="text-xs">
                    {role.period}
                  </Badge>
                </div>

                {role.metrics && role.metrics.length > 0 && (
                  <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {role.metrics.map((metric) => (
                      <div key={metric.labelKey} className="flex flex-col-reverse">
                        <dt className="text-xs text-muted">{t(metric.labelKey)}</dt>
                        <dd className="text-2xl font-extrabold text-primary">
                          {metric.prefix}
                          {formatNumber(metric.value)}
                          {metric.suffix}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <p dir="auto" className="mt-3 max-w-3xl text-sm leading-relaxed text-secondary">
                  {role.desc}
                </p>

                {role.outcomes && role.outcomes.length > 0 && (
                  <ul className="mt-3 max-w-3xl space-y-1.5 text-sm text-secondary">
                    {role.outcomes.slice(0, 2).map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                        <span dir="auto">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* 6. Academic Background & Primary Credential */}
        <div
          id="rec-credentials"
          className="mt-12 grid scroll-mt-28 grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* Education */}
          <div className="space-y-4">
            <div className="border-b border-default/40 pb-3">
              <Typography variant="h3" className="text-xl font-bold text-primary">
                {t('recruiter.academicTitle')}
              </Typography>
              <p className="text-xs text-muted mt-0.5">{t('recruiter.academicSubtitle')}</p>
            </div>

            <div className="space-y-3">
              {shownEducation.map((edu) => (
                <Card hover={false} key={edu.degree} className="p-4 border-default">
                  <div className="flex items-center justify-between gap-2">
                    <span dir="auto" className="text-sm font-bold text-primary">
                      {edu.degree}
                    </span>
                    <Badge
                      variant={edu.inProgress ? 'secondary' : 'neutral'}
                      className="shrink-0 whitespace-nowrap text-xs"
                    >
                      {edu.status || edu.period}
                    </Badge>
                  </div>
                  <p dir="auto" className="text-xs text-accent-secondary font-medium mt-1">
                    {edu.institution}
                  </p>
                  <p dir="auto" className="text-xs text-muted mt-1 line-clamp-2">
                    {edu.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Primary Certification (hidden entirely if the data has none) */}
          {primaryCert && (
            <div className="space-y-4">
              <div className="border-b border-default/40 pb-3">
                <Typography variant="h3" className="text-xl font-bold text-primary">
                  {t('recruiter.credentialTitle')}
                </Typography>
                <p className="text-xs text-muted mt-0.5">{t('recruiter.credentialSubtitle')}</p>
              </div>

              <Card hover={false} className="p-5 border-default space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 dir="auto" className="text-sm font-bold text-primary">
                      {primaryCert.title}
                    </h4>
                    <p className="text-xs text-accent-secondary font-medium mt-0.5">
                      {t('certifications.issuedBy', { issuer: primaryCert.issuer })} (
                      {primaryCert.date})
                    </p>
                    {primaryCert.id && (
                      <p className="mt-1 font-mono text-xs text-muted">
                        {t('certifications.idLabel')} {primaryCert.id}
                      </p>
                    )}
                  </div>
                  <Badge variant="primary" className="text-xs">
                    {t('recruiter.certifiedBadge')}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {primaryCert.skills?.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-default bg-surface/70 px-2 py-0.5 text-xs text-secondary"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-default/30">
                  {primaryCert.link && (
                    <Button
                      href={primaryCert.link}
                      variant="outline"
                      size="sm"
                      icon={FaExternalLinkAlt}
                      iconPosition="right"
                      className="text-xs py-1 px-2.5"
                    >
                      {t('recruiter.verifyPdfBtn')}
                    </Button>
                  )}
                  <Link
                    to="/certifications"
                    className="text-sm text-secondary underline-offset-4 transition-colors hover:text-accent-primary hover:underline"
                  >
                    {t('certifications.exploreAllCertifications', {
                      count: certifications.length,
                    })}
                  </Link>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* 7. Fast-Action Recruiter Footer */}
        <Reveal fade={false} delay={0.2}>
          <div className="mt-14 rounded-2xl border border-accent-primary/40 bg-surface/90 p-6 sm:p-8 text-center space-y-4 shadow-xl shadow-accent-primary/5">
            <Typography variant="h2" className="text-xl sm:text-2xl font-bold text-primary">
              {t('recruiter.readyToDiscussTitle')}
            </Typography>

            <p className="mx-auto max-w-xl text-xs sm:text-sm text-secondary leading-relaxed">
              {t('recruiter.readyToDiscussDesc')}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {personalInfo.whatsappUrl && (
                <Button
                  href={personalInfo.whatsappUrl}
                  variant="primary"
                  size="lg"
                  icon={FaWhatsapp}
                >
                  {t('recruiter.whatsappChat')}
                </Button>
              )}
              <Button
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                icon={FaDownload}
              >
                {t('recruiter.downloadCvPdf')}
              </Button>
              <Button
                href={`mailto:${personalInfo.email}`}
                variant="ghost"
                size="lg"
                icon={FaEnvelope}
              >
                {t('recruiter.sendEmailBtn')}
              </Button>
            </div>

            <Link
              to="/"
              className="inline-block pt-1 text-sm text-muted underline-offset-4 transition-colors hover:text-accent-primary hover:underline"
            >
              {t('recruiter.exploreFullPortfolioBtn')}
            </Link>
          </div>
        </Reveal>

        {/* Mobile contact bar: the success action stays in the thumb zone.
            Sticky (not fixed) because the page wrapper animates with a transform,
            which would pin position:fixed to the wrapper instead of the viewport. */}
        <div className="sticky bottom-0 z-30 -mx-4 mt-10 border-t border-default glass px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:-mx-6 sm:px-6 md:hidden">
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            {personalInfo.whatsappUrl && (
              <Button
                href={personalInfo.whatsappUrl}
                variant="primary"
                size="md"
                icon={FaWhatsapp}
                className="min-w-0 flex-1 justify-center whitespace-nowrap px-3"
              >
                {t('recruiter.whatsappChat')}
              </Button>
            )}
            <Button
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              icon={FaDownload}
              className="shrink-0 justify-center whitespace-nowrap px-3"
            >
              {t('hero.downloadCv')}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
