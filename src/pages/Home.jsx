import { Helmet } from 'react-helmet-async';
import HomeHero from '../components/home/HomeHero';
import HomeWork from '../components/home/HomeWork';
import HomeBackground from '../components/home/HomeBackground';
import HomeContact from '../components/home/HomeContact';
import { useTranslation } from '../i18n';

export default function Home() {
  const { t } = useTranslation();
  const pageTitle = t('home.pageTitle');
  const pageDescription = t('home.pageDescription');
  const canonicalUrl = 'https://msabbirhossen.github.io/';
  const socialImage = 'https://msabbirhossen.github.io/og-image.png';

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Md. Sabbir Hossen Portfolio',
    url: canonicalUrl,
    description: pageDescription,
    author: {
      '@type': 'Person',
      name: 'Md. Sabbir Hossen',
      jobTitle: 'Junior MERN Stack Developer',
    },
  };

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Md. Sabbir Hossen',
    jobTitle: 'Junior MERN Stack Developer',
    url: canonicalUrl,
    sameAs: ['https://github.com/MSabbirHossen', 'https://www.linkedin.com/in/sabb1rhossen/'],
    knowsAbout: [
      'React',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Firebase',
      'Tailwind CSS',
    ],
    subjectOf: {
      '@type': 'DigitalDocument',
      name: 'llms.txt',
      url: `${canonicalUrl}llms.txt`,
      encodingFormat: 'text/plain',
      description:
        'Machine-readable developer summary and project index for AI agents, LLMs, and search engines.',
    },
  };

  return (
    <div className="flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-readable portfolio summary"
        />
        <link rel="llms-txt" type="text/plain" href="/llms.txt" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={socialImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={socialImage} />

        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>

      <HomeHero />
      <HomeWork />
      <HomeBackground />
      <HomeContact />
    </div>
  );
}
