import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

import { portfolioData } from '../data';
import { MENU_LINKS } from '../data/navigation';
import Button from '../components/common/Button';
import ContactBand from '../components/page/ContactBand';
import Disclosure from '../components/page/Disclosure';
import PageHeader from '../components/page/PageHeader';
import PageSection from '../components/page/PageSection';
import { usePortfolioGuide } from '../contexts/PortfolioGuideContext';
import { useTranslation } from '../i18n';

const PLACES = [{ to: '/', labelKey: 'navigation.home', id: 'home' }].concat(
  MENU_LINKS.map((link) => ({ ...link, id: link.to.slice(1) }))
);
const QUESTIONS = ['hiring', 'code', 'certs', 'message', 'theme', 'guide'];

const openAssistant = () =>
  window.dispatchEvent(
    new window.KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })
  );

export default function GuidePage() {
  const { t } = useTranslation();
  const { personalInfo } = portfolioData;
  const { openGuide } = usePortfolioGuide();

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/guide`;
  const pageTitle = t('guide.pageTitle', { name: personalInfo.name });
  const pageDescription = t('guide.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const shortcuts = [
    { label: t('pages.keys.open'), keys: 'Ctrl + K / ⌘ + K' },
    { label: t('pages.keys.close'), keys: 'Esc' },
    { label: t('pages.keys.steps'), keys: t('pages.keys.arrows') },
  ];

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={socialImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={socialImage} />
      </Helmet>

      <PageHeader
        title={t('pages.guideTitle')}
        intro={t('pages.guideIntro')}
        back={{ to: '/', label: t('common.backToHome') }}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Button variant="light" size="xl" onClick={() => openGuide(0)}>
            {t('guide.startTour')}
          </Button>
          <button
            type="button"
            onClick={openAssistant}
            className="text-link cursor-pointer text-xl"
          >
            {t('site.askGuide')}
          </button>
        </div>
      </PageHeader>

      <PageSection title={t('pages.whereThings')}>
        <ul className="border-b border-line text-lg text-muted">
          {PLACES.map(({ to, labelKey, id }) => (
            <li key={to} className="border-t border-line py-4">
              <Link to={to} className="text-link text-row font-bold text-primary">
                {t(labelKey)}
              </Link>
              <p>{t(`pages.places.${id}`)}</p>
            </li>
          ))}
          <li className="border-t border-line py-4">
            <a
              href={personalInfo.llmsTxtUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-row font-bold text-primary"
            >
              llms.txt
            </a>
            <p>{t('pages.places.llms')}</p>
          </li>
        </ul>
      </PageSection>

      <PageSection id="faq" title={t('pages.questions')} tint>
        <div>
          {QUESTIONS.map((question) => (
            <Disclosure key={question} title={t(`pages.faq.${question}Q`)}>
              <p className="leading-relaxed">{t(`pages.faq.${question}A`)}</p>
            </Disclosure>
          ))}
        </div>
      </PageSection>

      <PageSection title={t('pages.shortcuts')}>
        <dl className="border-b border-line text-xl">
          {shortcuts.map(({ label, keys }) => (
            <div
              key={label}
              className="flex flex-wrap justify-between gap-x-8 border-t border-line py-5"
            >
              <dt className="text-primary">{label}</dt>
              <dd className="font-bold text-primary">
                <bdi>{keys}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <ContactBand />
    </>
  );
}
