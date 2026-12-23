import Card from '../common/Card';
import Typography from '../common/Typography';
import { useTranslation } from '../../i18n';

export default function LanguagesCard({ languages }) {
  const { t } = useTranslation();

  const getLocalizedLevel = (level) => {
    const l = level.toLowerCase();
    if (l.includes('native')) return t('about.nativeLevel', {}, level);
    if (l.includes('professional') || l.includes('working'))
      return t('about.professionalLevel', {}, level);
    if (l.includes('elementary') || l.includes('basic'))
      return t('about.elementaryLevel', {}, level);
    return level;
  };

  const getLocalizedLangName = (name) => {
    const n = name.toLowerCase();
    if (n.includes('bengali') || n.includes('bangla')) return 'বাংলা (Bengali)';
    if (n.includes('arabic')) return 'العربية (Arabic)';
    if (n.includes('english')) return 'English';
    return name;
  };

  return (
    <div className="mt-10">
      <Typography variant="subtitle" className="mb-5 text-primary">
        {t('about.languagesTitle', {}, 'Languages')}
      </Typography>

      <Card>
        <dl className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {languages.map((lang) => (
            <div key={lang.name} className="flex items-baseline justify-between gap-3">
              <dt className="font-medium text-primary">{getLocalizedLangName(lang.name)}</dt>
              <dd className="text-sm text-muted">{getLocalizedLevel(lang.level)}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
