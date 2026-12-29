import { Link } from 'react-router-dom';

import Typography from '../common/Typography';
import { backgroundRows } from '../../data/home';
import { localize } from '../../lib/localize';
import { useTranslation } from '../../i18n';

export default function HomeBackground() {
  const { t, language } = useTranslation();

  return (
    <section id="background" className="scroll-mt-16 bg-mist">
      <div className="wide-shell band grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_2fr]">
        <Typography variant="section" as="h2" className="text-primary">
          {t('site.background')}
        </Typography>

        <div className="flex min-w-0 flex-col gap-5">
          <ul className="border-b border-line">
            {backgroundRows.map((row) => {
              const { id, when, title, detail } = localize(row, language);
              return (
                <li
                  key={id}
                  className="grid gap-x-8 gap-y-1 border-t border-line py-6 text-lg text-muted sm:grid-cols-[9rem_1fr]"
                >
                  <p className="tabular-nums leading-relaxed">{when}</p>
                  <div>
                    <Typography variant="row" as="h3" className="text-primary">
                      {title}
                    </Typography>
                    <p className="mt-0.5 leading-normal">{detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link to="/experience" className="text-link self-start text-xl font-bold text-primary">
            {t('site.fullExperience')}
          </Link>
        </div>
      </div>
    </section>
  );
}
