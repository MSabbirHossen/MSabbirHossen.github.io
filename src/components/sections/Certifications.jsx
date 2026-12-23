import { Link } from 'react-router-dom';
import { FaCertificate, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { portfolioData } from '../../data';
import Typography from '../common/Typography';
import Card from '../common/Card';
import TagList from '../common/TagList';
import Button from '../common/Button';
import SectionWrapper from '../common/SectionWrapper';
import { useTranslation } from '../../i18n';

export default function Certifications({ limit = 2 }) {
  const { t, isRTL } = useTranslation();
  const { certifications } = portfolioData;
  const displayedCertifications = limit ? certifications.slice(0, limit) : certifications;

  return (
    <SectionWrapper
      id="certifications"
      title={t('certifications.title')}
      description={t('certifications.description')}
      className="mx-auto max-w-5xl px-4 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {displayedCertifications.map((cert, index) => {
          const isFullStack = cert.type?.toLowerCase().includes('professional');

          return (
            <div key={cert.id || `${cert.title}-${index}`}>
              <Card className="flex h-full flex-col justify-between overflow-hidden border-default p-6 sm:p-7">
                <div>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          isFullStack
                            ? 'border-accent-primary/30 bg-accent-primary/15 text-accent-primary'
                            : 'border-accent-secondary/25 bg-accent-secondary/10 text-accent-secondary'
                        }`}
                      >
                        <FaCertificate className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <Typography
                          variant="h3"
                          className="text-base font-bold text-primary sm:text-lg leading-snug"
                        >
                          {cert.title}
                        </Typography>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                          <span>{cert.date}</span>
                          {cert.id && (
                            <>
                              <span>•</span>
                              <span
                                className="inline-block max-w-[200px] truncate align-bottom font-mono text-xs text-muted sm:max-w-[260px]"
                                title={cert.id}
                              >
                                {t('certifications.idLabel')} {cert.id}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {cert.skills && cert.skills.length > 0 && (
                    <TagList items={cert.skills} className="mt-5" />
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-default/40 pt-3.5">
                  <Typography variant="body" className="text-xs font-medium text-secondary">
                    {t('certifications.issuedBy', { issuer: cert.issuer })}
                  </Typography>

                  {cert.link && (
                    <Button
                      href={cert.link}
                      variant="primary"
                      size="sm"
                      icon={FaExternalLinkAlt}
                      iconPosition="right"
                      className="text-xs py-1.5 px-3"
                    >
                      {t('common.verifyCredential')}
                    </Button>
                  )}
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      {/* All Certifications CTA Button */}
      {certifications.length > displayedCertifications.length && (
        <div className="mt-10 flex justify-center">
          <Button
            as={Link}
            to="/certifications"
            variant="outline"
            size="md"
            icon={FaArrowRight}
            iconPosition="right"
            className={`group border-default shadow-sm hover:border-accent-primary hover:text-accent-primary ${
              isRTL ? '[&>svg]:rotate-180' : ''
            }`}
          >
            {t('certifications.exploreAllCertifications', { count: certifications.length })}
          </Button>
        </div>
      )}
    </SectionWrapper>
  );
}
