import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaBriefcase,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
  FaRocket,
} from 'react-icons/fa';

import { portfolioData } from '../data';
import Typography from '../components/common/Typography';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import TagList from '../components/common/TagList';
import Skills from '../components/skills/Skills';
import Reveal from '../components/animations/Reveal';
import { useTranslation } from '../i18n';

export default function ExperiencePage() {
  const { t, isRTL } = useTranslation();
  const { experience, education, personalInfo } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/experience`;
  const pageTitle = t('experience.pageTitle', { name: personalInfo.name });
  const pageDescription = t('experience.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const filterOptions = useMemo(() => {
    const categories = Array.from(new Set(experience.map((item) => item.category).filter(Boolean)));
    return ['All', ...categories];
  }, [experience]);

  const filteredTimeline = useMemo(() => {
    if (activeFilter === 'All') return experience;
    return experience.filter((item) => item.category === activeFilter);
  }, [experience, activeFilter]);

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

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-10">
          <Reveal>
            <Button
              as={Link}
              to="/"
              state={{ scrollToSection: 'background' }}
              variant="ghost"
              size="sm"
              icon={FaArrowLeft}
              className={`mb-8 px-0 ${isRTL ? '[&>svg]:rotate-180' : ''}`}
            >
              {t('common.backToHome')}
            </Button>
          </Reveal>

          <div className="space-y-2">
            <Reveal delay={0.05}>
              <Typography variant="h1" className="text-balance text-3xl sm:text-4xl md:text-5xl">
                {t('experience.pageHeading')}
              </Typography>
            </Reveal>
          </div>
        </div>

        {/* Timeline Metrics Ribbon */}
        <Reveal delay={0.2}>
          <div className="mb-12 grid grid-cols-1 gap-5 border-y border-slate-300 dark:border-slate-800 py-5 sm:grid-cols-3">
            <div>
              <div>
                <p className="text-base font-bold text-primary">
                  {experience.filter((item) => item.projectSlug).length}
                </p>
                <p className="mt-1 text-sm text-muted">{t('experience.shippedMilestones')}</p>
              </div>
            </div>

            <div>
              <div>
                <p className="text-base font-bold text-primary">{t('experience.techStackLabel')}</p>
                <p className="mt-1 text-sm text-muted">{t('experience.techStackSub')}</p>
              </div>
            </div>

            <div>
              <div>
                <p className="text-base font-bold text-primary">{t('experience.deployedLabel')}</p>
                <p className="mt-1 text-sm text-muted">{t('experience.deployedSub')}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal delay={0.25}>
          <div className="mb-10 flex flex-wrap gap-2.5">
            {filterOptions.map((option) => (
              <Button
                key={option}
                variant={activeFilter === option ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveFilter(option)}
                aria-pressed={activeFilter === option}
              >
                {option === 'All' ? t('common.all') : option}
              </Button>
            ))}
          </div>
        </Reveal>

        {/* The Chain of Time Timeline */}
        <div className="relative">
          {/* Continuous Vertical Glowing Line */}
          <div
            className={`absolute top-0 h-full w-0.5 bg-slate-300 dark:bg-slate-700 ${
              isRTL ? 'right-4 md:right-6' : 'left-4 md:left-6'
            }`}
          />

          {/* Project & Experience Nodes */}
          {filteredTimeline.map((item, index) => (
            <Reveal
              key={`${item.id || item.company}-${index}`}
              className="relative mb-12 flex items-start gap-6 last:mb-12"
              y={20}
              duration={0.45}
              delay={index * 0.06}
              amount={0.15}
            >
              {/* Timeline Chain Node */}
              <div
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-accent-primary bg-surface ${
                  isRTL ? 'md:right-2 md:translate-x-1/2' : 'md:left-2 md:-translate-x-1/2'
                }`}
                aria-hidden="true"
              >
                {index === 0 ? (
                  <FaRocket className="h-4 w-4 text-accent-primary" />
                ) : (
                  <FaBriefcase className="h-3.5 w-3.5 text-accent-secondary" />
                )}
              </div>

              {/* Milestone Card */}
              <div className="w-full">
                <Card className="group space-y-5 border-default">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-accent-primary">
                        {item.period}
                      </span>
                      {item.category && <Badge variant="neutral">{item.category}</Badge>}
                    </div>
                  </div>

                  <div>
                    <Typography variant="h3" className="text-primary font-bold">
                      {item.role}
                    </Typography>
                    <Typography variant="body" className="text-secondary font-medium mt-1">
                      {item.company}
                    </Typography>
                  </div>

                  <Typography
                    variant="body"
                    className="text-muted text-sm sm:text-base leading-relaxed"
                  >
                    {item.desc}
                  </Typography>

                  {/* Measurable Outcomes */}
                  {item.outcomes && (
                    <div className="space-y-2 pt-1">
                      <p className="text-sm font-semibold text-primary">
                        {t('experience.keyOutcomes')}
                      </p>
                      <ul className="space-y-2">
                        {item.outcomes.map((outcome) => (
                          <li key={outcome} className="flex gap-2.5 text-sm text-muted">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technology Tags */}
                  {item.technologies?.length > 0 && (
                    <TagList items={item.technologies} className="pt-1" />
                  )}

                  {/* Action Link Row */}
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-default/50">
                    {item.projectSlug && (
                      <Button
                        as={Link}
                        to={`/projects/${item.projectSlug}`}
                        variant="primary"
                        size="sm"
                      >
                        {t('common.caseStudy')}
                      </Button>
                    )}

                    {item.liveUrl && (
                      <Button
                        href={item.liveUrl}
                        variant="outline"
                        size="sm"
                        icon={FaExternalLinkAlt}
                        iconPosition="right"
                      >
                        {t('common.liveDemo')}
                      </Button>
                    )}

                    {item.githubUrl && (
                      <Button href={item.githubUrl} variant="ghost" size="sm" icon={FaGithub}>
                        {t('common.sourceCode')}
                      </Button>
                    )}
                  </div>
                </Card>
              </div>
            </Reveal>
          ))}

          {/* Foundational Milestone Node (Origin of the Chain) */}
          <Reveal
            className="relative flex items-start gap-6"
            y={20}
            duration={0.45}
            delay={0.2}
            amount={0.15}
          >
            <div
              className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-emerald-400 bg-surface ${
                isRTL ? 'md:right-2 md:translate-x-1/2' : 'md:left-2 md:-translate-x-1/2'
              }`}
              aria-hidden="true"
            >
              <FaGraduationCap className="h-4 w-4 text-emerald-400" />
            </div>

            <div className="w-full">
              <Card className="space-y-4 border-dashed border-accent-secondary/30 bg-surface/50">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="neutral">{t('experience.foundationsBadge')}</Badge>
                  <span className="text-xs text-muted">{t('experience.foundationsSub')}</span>
                </div>

                <Typography variant="h3" className="text-primary font-bold">
                  {t('experience.csStudiesTitle')}
                </Typography>

                <Typography variant="body" className="text-secondary font-medium">
                  {education[0]?.institution || 'Islamic University of Madinah'} ·{' '}
                  {education[0]?.degree || 'Bachelor in Computer Science'}
                </Typography>

                <Typography variant="body" className="text-muted text-sm leading-relaxed">
                  {t('experience.foundationsDesc')}
                </Typography>
              </Card>
            </div>
          </Reveal>
        </div>

        <Skills />
      </div>
    </>
  );
}
