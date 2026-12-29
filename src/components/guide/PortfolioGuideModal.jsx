import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiX } from 'react-icons/hi';

import { usePortfolioGuide } from '../../contexts/PortfolioGuideContext';
import { getGuideSteps } from '../../data/guideData';
import { whatsappLink } from '../../lib/links';
import { localize } from '../../lib/localize';
import { useTranslation } from '../../i18n';
import Button from '../common/Button';
import Typography from '../common/Typography';

const steps = getGuideSteps();

/** Site tour: one short stop at a time, with a link to the page it describes. */
export default function PortfolioGuideModal() {
  const { t, isRTL, language } = useTranslation();
  const {
    isOpen,
    currentStep,
    closeGuide,
    nextStep,
    prevStep,
    goToStep,
    finishGuide,
    navigateToDestination,
  } = usePortfolioGuide();
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);

  // Hold the page still and keep focus in the dialog while it is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousFocus = document.activeElement;

    root.style.overflow = 'hidden';
    dialogRef.current?.focus();

    return () => {
      root.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const step = localize(steps[currentStep] ?? steps[0], language);
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const format = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-US').format;

  const handleKeyDown = (event) => {
    const [forwardKey, backKey] = isRTL ? ['ArrowLeft', 'ArrowRight'] : ['ArrowRight', 'ArrowLeft'];

    if (event.key === 'Escape') {
      event.stopPropagation();
      closeGuide();
    } else if (event.key === forwardKey && !isLastStep) {
      event.preventDefault();
      nextStep();
    } else if (event.key === backKey && !isFirstStep) {
      event.preventDefault();
      prevStep();
    } else if (event.key === 'Tab') {
      const focusable = dialogRef.current.querySelectorAll('button, a[href]');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const { activeElement } = document;

      if (event.shiftKey && (activeElement === first || activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      onKeyDown={handleKeyDown}
    >
      <div
        className="absolute inset-0 bg-[rgb(8_9_30/0.7)]"
        onClick={closeGuide}
        aria-hidden="true"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-dialog-title"
        aria-describedby="guide-dialog-desc"
        tabIndex={-1}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-h-[92dvh] w-full max-w-xl flex-col gap-6 overflow-y-auto rounded-t-sm bg-surface p-6 outline-none sm:rounded-sm sm:p-9"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-lg text-muted" aria-live="polite">
            {t('pages.stepOf', { current: format(currentStep + 1), total: format(steps.length) })}
          </p>
          <button
            type="button"
            onClick={closeGuide}
            aria-label={t('common.close')}
            className="-me-2.5 grid h-11 w-11 shrink-0 cursor-pointer place-items-center text-primary"
          >
            <HiX className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-h-56 flex-col items-start gap-4">
          <Typography id="guide-dialog-title" variant="section" as="h2" className="text-primary">
            {step.title}
          </Typography>
          <p id="guide-dialog-desc" className="text-xl leading-normal text-muted">
            {step.description}
          </p>
          {step.to && (
            <button
              type="button"
              onClick={() => navigateToDestination(step.to)}
              className="text-link cursor-pointer text-xl font-bold text-primary"
            >
              {step.linkLabel}
            </button>
          )}
          {step.isContact && (
            <Button href={whatsappLink(t('pages.contactMessage'))} variant="cta" size="xl">
              <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
              {t('site.messageOnWhatsApp')}
            </Button>
          )}
        </div>

        <div className="flex">
          {steps.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => goToStep(index)}
              aria-current={index === currentStep ? 'step' : undefined}
              aria-label={t('pages.goToStep', {
                number: format(index + 1),
                name: localize(entry, language).badge,
              })}
              className="flex h-11 flex-1 cursor-pointer items-center px-0.5"
            >
              <span
                className={`h-1.5 w-full rounded-full ${
                  index <= currentStep ? 'bg-accent-primary' : 'bg-line'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          {isFirstStep ? (
            <span />
          ) : (
            <button
              type="button"
              onClick={prevStep}
              className="text-link cursor-pointer text-lg text-primary"
            >
              {t('guide.back')}
            </button>
          )}
          <Button
            size="lg"
            className="text-xl! font-bold"
            onClick={isLastStep ? finishGuide : nextStep}
          >
            {isLastStep ? t('common.close') : t('common.next')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
