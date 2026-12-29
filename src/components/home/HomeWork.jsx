import { Link } from 'react-router-dom';

import FeaturedApp from './FeaturedApp';
import Typography from '../common/Typography';
import { portfolioData } from '../../data';
import { featuredApps } from '../../data/home';
import { localize } from '../../lib/localize';
import { useTranslation } from '../../i18n';

export default function HomeWork() {
  const { t, language } = useTranslation();

  return (
    <section
      id="projects"
      className="wide-shell band flex scroll-mt-16 flex-col gap-[clamp(2.5rem,5vw,4rem)]"
    >
      <Typography variant="section" as="h2" className="text-primary">
        {t('site.workTitle')}
      </Typography>

      <div className="grid gap-x-[clamp(1.5rem,3.5vw,3rem)] gap-y-[clamp(3.5rem,6vw,5.5rem)] md:grid-cols-2">
        {featuredApps.map((app, index) => (
          <FeaturedApp
            key={app.projectId}
            app={localize(app, language)}
            project={portfolioData.projects.find(({ id }) => id === app.projectId)}
            wide={index === 0}
          />
        ))}
      </div>

      <Link to="/projects" className="text-link self-start text-xl font-bold text-primary">
        {t('site.seeAllProjects')}
      </Link>
    </section>
  );
}
