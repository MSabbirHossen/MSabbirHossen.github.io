import { Helmet } from 'react-helmet-async';

import { portfolioData } from '../data';
import ContactBand from '../components/page/ContactBand';
import PageHeader from '../components/page/PageHeader';
import PageLinks from '../components/page/PageLinks';
import RuledRow from '../components/page/RuledRow';
import { useTranslation } from '../i18n';

export default function CertificationsPage() {
  const { t } = useTranslation();
  const { certifications, personalInfo } = portfolioData;

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/certifications`;
  const pageTitle = t('certifications.pageTitle', { name: personalInfo.name });
  const pageDescription = t('certifications.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const certificationsSchema = {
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
        <script type="application/ld+json">{JSON.stringify(certificationsSchema)}</script>
      </Helmet>

      <PageHeader
        title={t('certifications.pageHeading')}
        intro={t('certifications.pageIntro')}
        back={{ to: '/', state: { scrollToSection: 'background' }, label: t('common.backToHome') }}
      />

      <div className="wide-shell band flex flex-col gap-10">
        <ul className="border-b border-line">
          {certifications.map((cert) => (
            <RuledRow key={cert.title} aside={cert.date} title={<bdi lang="en">{cert.title}</bdi>}>
              <p className="mt-0.5 leading-normal">
                <bdi lang="en">{cert.issuer}</bdi>
              </p>
              {cert.id && (
                <p className="text-base wrap-anywhere">
                  {t('certifications.idLabel')} <bdi>{cert.id}</bdi>
                </p>
              )}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('common.verifyCredential')}: ${cert.title}`}
                className="text-link mt-1 font-bold text-primary"
              >
                {t('common.verifyCredential')}
              </a>
            </RuledRow>
          ))}
        </ul>
        <PageLinks
          links={[
            { to: '/education', label: t('navigation.education') },
            { to: '/experience', label: t('site.experienceAndSkills') },
          ]}
        />
      </div>

      <ContactBand />
    </>
  );
}
