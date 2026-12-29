import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import PageHeader from '../components/page/PageHeader';
import { useTranslation } from '../i18n';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t('notFound.metaTitle')}</title>
        <meta name="description" content={t('notFound.metaDesc')} />
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <PageHeader title={t('notFound.heading')} intro={t('notFound.description')}>
        <div className="flex flex-wrap gap-x-8 text-xl font-bold">
          <Link to="/" className="text-link">
            {t('notFound.goHome')}
          </Link>
          <Link to="/projects" className="text-link">
            {t('site.seeAllProjects')}
          </Link>
        </div>
      </PageHeader>
    </>
  );
}
