import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaWhatsapp } from 'react-icons/fa';

import { portfolioData } from '../data';
import { channels } from '../data/channels';
import { hiringOptions } from '../data/home';
import Button from '../components/common/Button';
import ChoiceButton from '../components/common/ChoiceButton';
import PageHeader from '../components/page/PageHeader';
import PageSection from '../components/page/PageSection';
import { whatsappLink } from '../lib/links';
import { useTranslation } from '../i18n';

export default function DeveloperPage() {
  const { t } = useTranslation();
  const { personalInfo } = portfolioData;
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const siteUrl = personalInfo.website.replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/developer`;
  const pageTitle = t('developer.pageTitle', { name: personalInfo.name });
  const pageDescription = t('developer.pageDescription');
  const socialImage = `${siteUrl}/og-image.png`;

  const copyHandle = async (handle) => {
    await navigator.clipboard.writeText(handle);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="profile" />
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
        title={t('developer.sendFeedbackTitle')}
        intro={t('pages.contactIntro')}
        back={{ to: '/', label: t('common.backToHome') }}
      >
        <div role="group" aria-label={t('site.contactTitle')} className="flex flex-wrap gap-3 pt-2">
          {hiringOptions.map((option) => {
            const starter = t(`site.hiring.${option}Message`);
            return (
              <ChoiceButton
                key={option}
                selected={message === starter}
                onClick={() => setMessage(starter)}
              >
                {t(`site.hiring.${option}`)}
              </ChoiceButton>
            );
          })}
        </div>
        <textarea
          rows={4}
          dir="auto"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-label={t('developer.messagePlaceholder')}
          placeholder={t('developer.messagePlaceholder')}
          className="w-full max-w-[42rem] rounded-xs border-2 border-navy-line bg-white px-4 py-3 text-xl leading-normal text-cta-ink placeholder:text-[#50536b]"
        />
        <Button href={whatsappLink(message)} variant="cta" size="xl">
          <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
          {t('site.sendOnWhatsApp')}
        </Button>
      </PageHeader>

      <PageSection title={t('pages.otherWays')}>
        <ul className="border-b border-line">
          {channels.map(({ name, handle, href, canCopy }) => (
            <li
              key={name}
              className="flex flex-wrap items-center gap-x-8 border-t border-line py-4 text-xl"
            >
              <a
                href={href}
                {...(canCopy ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                className="text-link min-w-36 font-bold text-primary"
              >
                {name}
              </a>
              <bdi className="min-w-0 text-lg text-muted wrap-anywhere">{handle}</bdi>
              {canCopy && (
                <button
                  type="button"
                  aria-live="polite"
                  onClick={() => copyHandle(handle)}
                  className="text-link cursor-pointer text-lg text-primary sm:ms-auto"
                >
                  {copied ? t('common.copied') : t('ai.copyEmail')}
                </button>
              )}
            </li>
          ))}
        </ul>
      </PageSection>
    </>
  );
}
