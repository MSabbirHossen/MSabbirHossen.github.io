import { useTranslation } from '../../i18n';
import { portfolioData } from '../../data';

const mentorRole = portfolioData.experience.find(({ id }) => id === 'community-mentorship');

/** Headline numbers of the scholarship community. */
export default function MentorStats() {
  const { t, language } = useTranslation();
  const format = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-US').format;

  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
      {mentorRole.metrics.map(({ value, prefix, suffix, labelKey }) => (
        <div key={labelKey} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-lg leading-snug text-muted">{t(labelKey)}</dt>
          <dd dir="ltr" className="text-[2.5rem] leading-none font-bold text-primary rtl:text-end">
            {prefix}
            {format(value)}
            {suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
