import { Helmet } from 'react-helmet-async';

import { portfolioData } from '../data';
import ContactBand from '../components/page/ContactBand';
import PageHeader from '../components/page/PageHeader';
import PageLinks from '../components/page/PageLinks';
import RuledRow from '../components/page/RuledRow';
import { localize } from '../lib/localize';
import { useTranslation } from '../i18n';

export default function EducationPage() {
  const { t, language } = useTranslation();
  const { education, personalInfo } = portfolioData;

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/education`;
  const pageTitle = t('education.pageTitle', { name: personalInfo.name });
  const pageDescription = t('education.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const educationSchema = {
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
        <script type="application/ld+json">{JSON.stringify(educationSchema)}</script>
      </Helmet>

      <PageHeader
        title={t('education.pageHeading')}
        intro={t('education.pageIntro')}
        back={{ to: '/', state: { scrollToSection: 'background' }, label: t('common.backToHome') }}
      />

      <div className="wide-shell band flex flex-col gap-10">
        <ul className="border-b border-line">
          {education.map((item) => {
            const { when, degree, institution, desc } = localize(item, language);
            return (
              <RuledRow key={item.degree} aside={when} title={degree}>
                <p className="mt-0.5 leading-normal">{institution}</p>
                <p className="mt-3 max-w-[42em] leading-relaxed">{desc}</p>
              </RuledRow>
            );
          })}
        </ul>
        <PageLinks
          links={[
            { to: '/certifications', label: t('site.certificates') },
            { to: '/experience', label: t('site.experienceAndSkills') },
          ]}
        />
      </div>

      <ContactBand />
    </>
  );
}
