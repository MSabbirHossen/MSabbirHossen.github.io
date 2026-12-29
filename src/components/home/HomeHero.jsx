import { Fragment } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

import Button from '../common/Button';
import Typography from '../common/Typography';
import HeroPortrait from './HeroPortrait';
import { portfolioData } from '../../data';
import { scrollToSection } from '../../lib/navigation';
import { useTranslation } from '../../i18n';

export default function HomeHero() {
  const { t } = useTranslation();
  const resumeHref = `${import.meta.env.BASE_URL}${portfolioData.personalInfo.resumeUrl.replace(/^\//, '')}`;

  return (
    <section id="hero" className="on-navy">
      <div className="wide-shell grid grid-cols-1 items-center gap-x-[clamp(2rem,5vw,5rem)] gap-y-12 py-[clamp(3rem,6vw,5.5rem)] md:grid-cols-[1fr_1.3fr] rtl:md:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col items-start gap-7">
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
              className="max-[359px]:px-4! max-[359px]:text-xl!"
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

        <HeroPortrait />
      </div>
    </section>
  );
}
