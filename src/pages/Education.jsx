import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaAward,
  FaBookOpen,
  FaBriefcase,
  FaCertificate,
  FaGraduationCap,
} from 'react-icons/fa';

import { portfolioData } from '../data';
import Typography from '../components/common/Typography';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import TagList from '../components/common/TagList';
import Reveal from '../components/animations/Reveal';
import { useTranslation } from '../i18n';

export default function EducationPage() {
  const { t, isRTL } = useTranslation();
  const { education, personalInfo } = portfolioData;

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/education`;
  const pageTitle = t('education.pageTitle', { name: personalInfo.name });
  const pageDescription = t('education.pageDescription');
  const socialImage = `${siteUrl}/og-image.svg`;

  const educationSchema = {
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
        <script type="application/ld+json">{JSON.stringify(educationSchema)}</script>
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Navigation & Header */}
        <div className="mb-10 sm:mb-12">
          <Reveal>
            <Button
              as={Link}
              to="/#education"
              state={{ scrollToSection: 'education' }}
              variant="ghost"
              size="sm"
              icon={FaArrowLeft}
              className={`mb-6 px-0 text-secondary hover:text-accent-primary ${
                isRTL ? '[&>svg]:rotate-180' : ''
              }`}
            >
              {t('education.backToEducation')}
            </Button>
          </Reveal>

          <div className="space-y-3">
            <Reveal delay={0.1}>
              <Typography
                variant="h1"
                className="text-balance text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary"
              >
                {t('education.pageHeading')}
              </Typography>
            </Reveal>

            <Reveal delay={0.15}>
              <Typography
                variant="body"
                className="max-w-3xl text-sm sm:text-base leading-relaxed text-secondary"
              >
                {t('education.pageIntro')}
              </Typography>
            </Reveal>
          </div>
        </div>

        {/* Academic Highlights Ribbon */}
        <Reveal delay={0.2}>
          <div className="mb-12 grid grid-cols-1 gap-5 border-y border-slate-300 dark:border-slate-800 py-5 sm:grid-cols-3">
            <div>
              <div className="min-w-0">
                <p className="text-base font-bold text-primary">{t('education.ribbonDegree')}</p>
                <p className="mt-1 text-sm text-muted">{t('education.ribbonInstitution')}</p>
              </div>
            </div>

            <div>
              <div className="min-w-0">
                <p className="text-base font-bold text-primary">{t('education.ribbonGpa')}</p>
                <p className="mt-1 text-sm text-muted">{t('education.ribbonGpaDesc')}</p>
              </div>
            </div>

            <div>
              <div className="min-w-0">
                <p className="text-base font-bold text-primary">
                  {t('education.ribbonLinguistics')}
                </p>
                <p className="mt-1 text-sm text-muted">{t('education.ribbonLinguisticsDesc')}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Complete Academic Timeline */}
        <div className="relative">
          {education.map((item, index) => {
            const isCurrent =
              item.status?.toLowerCase().includes('progress') ||
              item.period?.toLowerCase().includes('present');
            const hasGpa = item.desc?.includes('GPA 5.00');
            const isArabic = item.degree?.toLowerCase().includes('arabic');

            return (
              <div
                key={`${item.institution}-${index}`}
                className="relative grid grid-cols-[2.25rem_1fr] sm:grid-cols-[2.5rem_1fr] gap-4 sm:gap-6 mb-8 sm:mb-10 last:mb-4"
              >
                {/* Column 1: Centered Marker Node & Connecting Line */}
                <div className="flex flex-col items-center">
                  <div
                    className={`z-10 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border-2 bg-surface shadow-md ${
                      isCurrent
                        ? 'border-emerald-400 text-emerald-400 shadow-emerald-400/20'
                        : 'border-accent-primary text-accent-primary shadow-accent-primary/20'
                    }`}
                  >
                    {isArabic ? (
                      <FaBookOpen className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <FaGraduationCap
                        className={`h-4 w-4 ${isCurrent ? 'text-emerald-400' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  {index < education.length - 1 && (
                    <div
                      className="w-0.5 grow bg-slate-300 dark:bg-slate-700 my-2"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Column 2: Milestone Card */}
                <Reveal
                  className="min-w-0 pb-2"
                  y={18}
                  duration={0.45}
                  delay={index * 0.08}
                  amount={0.15}
                >
                  <Card className="group space-y-4 border-default p-5 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-default/40 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {t('education.inProgressBadge')}
                          </span>
                        ) : (
                          <span className="text-sm font-semibold text-accent-primary">
                            {item.period}
                          </span>
                        )}
                        {hasGpa && (
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent-secondary">
                            <FaAward className="h-3 w-3" />
                            GPA 5.00 / 5.00
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <Typography
                        variant="h3"
                        className="text-base sm:text-lg md:text-xl font-bold text-primary"
                      >
                        {item.degree}
                      </Typography>
                      <Typography
                        variant="body"
                        className="mt-1 text-xs sm:text-sm text-secondary font-medium"
                      >
                        {item.institution}
                      </Typography>
                    </div>

                    {item.desc && (
                      <Typography
                        variant="body"
                        className="text-xs sm:text-sm md:text-base leading-relaxed text-secondary"
                      >
                        {item.desc}
                      </Typography>
                    )}

                    {/* Contextual Badges */}
                    {item.topics && item.topics.length > 0 && <TagList items={item.topics} />}
                  </Card>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Cross-Link Navigation */}
        <Reveal delay={0.25}>
          <div className="mt-10 sm:mt-12 pt-8 border-t border-default/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Button
                as={Link}
                to="/experience"
                variant="outline"
                size="md"
                icon={FaBriefcase}
                className="w-full sm:w-auto"
              >
                {t('education.crossEngineering')}
              </Button>
              <Button
                as={Link}
                to="/certifications"
                variant="outline"
                size="md"
                icon={FaCertificate}
                className="w-full sm:w-auto"
              >
                {t('education.crossCertifications')}
              </Button>
            </div>

            <Button
              as={Link}
              to="/#projects"
              state={{ scrollToSection: 'projects' }}
              variant="primary"
              size="md"
              icon={FaArrowRight}
              iconPosition="right"
              className={`w-full sm:w-auto ${isRTL ? '[&>svg]:rotate-180' : ''}`}
            >
              {t('education.crossFeaturedProjects')}
            </Button>
          </div>
        </Reveal>
      </div>
    </>
  );
}
