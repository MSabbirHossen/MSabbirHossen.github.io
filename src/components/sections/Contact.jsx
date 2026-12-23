import ContactForm from '../contact/ContactForm';
import ContactInfo from '../contact/ContactInfo';
import SectionWrapper from '../common/SectionWrapper';
import { useTranslation } from '../../i18n';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="contact" title={t('contact.title')}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-2 items-stretch">
          <div className="h-full">
            <ContactForm />
          </div>

          <div className="h-full">
            <ContactInfo />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
