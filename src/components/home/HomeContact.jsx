import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

import Button from '../common/Button';
import ChoiceButton from '../common/ChoiceButton';
import Typography from '../common/Typography';
import { portfolioData } from '../../data';
import { hiringOptions } from '../../data/home';
import { useTranslation } from '../../i18n';

export default function HomeContact() {
  const { t } = useTranslation();
  const [choice, setChoice] = useState(hiringOptions[0]);
  const message = t(`site.hiring.${choice}Message`);

  return (
    <section id="contact" className="on-navy scroll-mt-16">
      <div className="wide-shell band flex flex-col items-start gap-8">
        <Typography variant="contact" as="h2">
          {t('site.contactTitle')}
        </Typography>

        <div role="group" aria-label={t('site.contactTitle')} className="flex flex-wrap gap-3">
          {hiringOptions.map((option) => (
            <ChoiceButton
              key={option}
              selected={choice === option}
              onClick={() => setChoice(option)}
            >
              {t(`site.hiring.${option}`)}
            </ChoiceButton>
          ))}
        </div>

        <p
          aria-live="polite"
          className="min-h-[3em] max-w-[30em] text-reading leading-normal text-on-navy"
        >
          {t('site.yourMessage', { message })}
        </p>

        <Button
          href={`${portfolioData.personalInfo.whatsappUrl}?text=${encodeURIComponent(message)}`}
          variant="cta"
          size="xl"
        >
          <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
          {t('site.sendOnWhatsApp')}
        </Button>
      </div>
    </section>
  );
}
