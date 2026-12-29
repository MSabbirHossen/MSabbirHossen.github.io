import { Fragment } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

import portrait from '../../assets/developer-avatar.jpg';
import Button from '../common/Button';
import Typography from '../common/Typography';
import { portfolioData } from '../../data';
import { scrollToSection } from '../../lib/navigation';
import { useTranslation } from '../../i18n';

export default function HomeHero() {
  const { t } = useTranslation();
  const resumeHref = `${import.meta.env.BASE_URL}${portfolioData.personalInfo.resumeUrl.replace(/^\//, '')}`;

  return (
    <section id="hero" className="on-navy grid md:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col items-start justify-center gap-7 py-[clamp(3rem,7vw,6.5rem)] pe-[clamp(1.25rem,4vw,3.5rem)] ps-[max(clamp(1.25rem,5vw,5rem),calc((100vw-90rem)/2+min(5vw,5rem)))]">
        <Typography variant="headline" as="h1">
          {t('site.headlineName')}
          <br />
          {/* Words stay whole: "full-stack" must not break at its hyphen. */}
          {t('site.headlineRole')
            .split(' ')
            .map((word, index) => (
              <Fragment key={word}>
                {index > 0 && ' '}
                <span className="whitespace-nowrap">{word}</span>
              </Fragment>
            ))}
        </Typography>
        <p className="max-w-[25em] text-reading leading-normal text-on-navy">
          {t('site.heroIntro')}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
          <Button
            as="a"
            href="#contact"
            variant="cta"
            size="xl"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('contact');
            }}
          >
            <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
            {t('site.messageOnWhatsApp')}
          </Button>
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-xl"
          >
            {t('site.downloadCv')}
          </a>
        </div>
      </div>

      <div className="relative min-h-[23.75rem] md:min-h-[40rem]">
        <img
          src={portrait}
          alt={t('site.portraitAlt')}
          width="560"
          height="720"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />
      </div>
    </section>
  );
}
