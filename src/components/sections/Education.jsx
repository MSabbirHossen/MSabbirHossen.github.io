import { Link } from 'react-router-dom';
import { FaGraduationCap, FaArrowRight, FaUniversity, FaBookOpen } from 'react-icons/fa';
import { portfolioData } from '../../data';
import Typography from '../common/Typography';
import Card from '../common/Card';
import TagList from '../common/TagList';
import Button from '../common/Button';
import SectionWrapper from '../common/SectionWrapper';
import { useTranslation } from '../../i18n';

export default function Education({ limit = 2 }) {
  const { t, isRTL } = useTranslation();
  const { education } = portfolioData;
  const displayedEducation = limit ? education.slice(0, limit) : education;

  return (
    <SectionWrapper
      id="education"
      title={t('education.title')}
      description={t('education.description')}
      className="mx-auto max-w-5xl px-4 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {displayedEducation.map((edu, index) => {
          const isCurrent =
            edu.status?.toLowerCase().includes('progress') ||
            edu.period?.toLowerCase().includes('present');
          const isArabic = edu.degree?.toLowerCase().includes('arabic');
          const Icon = isArabic ? FaBookOpen : FaGraduationCap;

          return (
            <div key={`${edu.degree}-${index}`}>
              <Card className="flex h-full flex-col justify-between overflow-hidden border-default p-6 sm:p-7">
                <div>
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          isCurrent
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                            : 'border-accent-primary/20 bg-accent-primary/10 text-accent-primary'
                        }`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <Typography
                          variant="h3"
                          className="text-lg font-bold text-primary sm:text-xl"
                        >
                          {edu.degree}
                        </Typography>
                        <Typography
                          variant="subtitle"
                          className="mt-0.5 flex items-center gap-1.5 text-xs text-secondary font-medium"
                        >
                          <FaUniversity className="h-3 w-3 shrink-0 text-accent-secondary" />
                          <span>{edu.institution}</span>
                        </Typography>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {edu.desc && (
                      <Typography
                        variant="body"
                        className="text-xs sm:text-sm leading-relaxed text-secondary"
                      >
                        {edu.desc}
                      </Typography>
                    )}
                  </div>
                </div>

                <div>
                  {edu.topics && edu.topics.length > 0 && (
                    <TagList items={edu.topics} className="mt-5" />
                  )}

                  <p
                    className={`mt-4 text-sm font-medium ${isCurrent ? 'text-accent-success' : 'text-secondary'}`}
                  >
                    {isCurrent ? `${t('education.inProgressBadge')} · ${edu.period}` : edu.period}
                  </p>
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Full Academic Timeline CTA Button */}
      {education.length > displayedEducation.length && (
        <div className="mt-10 flex justify-center">
          <Button
            as={Link}
            to="/education"
            variant="outline"
            size="md"
            icon={FaArrowRight}
            iconPosition="right"
            className={`group border-default shadow-sm hover:border-accent-primary hover:text-accent-primary ${
              isRTL ? '[&>svg]:rotate-180' : ''
            }`}
          >
            {t('education.exploreCompleteTimeline', { count: education.length })}
          </Button>
        </div>
      )}
    </SectionWrapper>
  );
}
