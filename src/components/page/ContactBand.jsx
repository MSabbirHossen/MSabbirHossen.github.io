import { FaWhatsapp } from 'react-icons/fa';

import Button from '../common/Button';
import Typography from '../common/Typography';
import { useTranslation } from '../../i18n';
import { resumeHref, whatsappLink } from '../../lib/links';

/** Closing navy band: one yellow WhatsApp button, with the CV beside it. */
export default function ContactBand({ title, message }) {
  const { t } = useTranslation();

  return (
    <section id="contact" className="on-navy scroll-mt-16">
      <div className="wide-shell band flex flex-col items-start gap-8">
        <Typography variant="section" as="h2">
          {title ?? t('pages.contactTitle')}
        </Typography>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Button href={whatsappLink(message ?? t('pages.contactMessage'))} variant="cta" size="xl">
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
    </section>
  );
}
