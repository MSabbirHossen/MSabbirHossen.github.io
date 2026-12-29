import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import PageHeader from '../page/PageHeader';
import { useTranslation } from '../../i18n';

export default function ProjectNotFound() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t('projectDetails.notFoundTitle')}</title>
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <PageHeader
        title={t('projectDetails.notFoundTitle')}
        intro={t('projectDetails.notFoundDesc')}
      >
        <Link to="/projects" className="text-link text-xl font-bold">
          {t('site.seeAllProjects')}
        </Link>
      </PageHeader>
    </>
  );
}
