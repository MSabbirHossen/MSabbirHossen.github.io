import { lazy, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import Header from '../components/layout/Header';
import Footer from '../components/footer/Footer';
import useGuidePanel from '../hooks/useGuidePanel';
import PortfolioGuideModal from '../components/guide/PortfolioGuideModal';
import { EASINGS } from '../lib/motion';
import { useTranslation } from '../i18n';

const GuidePanel = lazy(() => import('../components/guide/GuidePanel'));

export default function MainLayout() {
  const { t } = useTranslation();
  const guide = useGuidePanel();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col min-h-screen transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 rtl:focus:right-4 rtl:focus:left-auto focus:z-[100] focus:rounded-xl focus:bg-accent-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-light-bg dark:focus-visible:ring-offset-dark-bg"
      >
        {t('common.skipToContent', {}, 'Skip to main content')}
      </a>
      <Header onOpenGuide={guide.open} />
      <main id="main-content" tabIndex={-1} className="grow outline-none">
        {/* No entrance on first load: it would only delay the headline. */}
        <AnimatePresence initial={false}>
          <motion.div
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              ease: EASINGS.smooth,
            }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <PortfolioGuideModal />
      {guide.isOpen && (
        <Suspense fallback={null}>
          <GuidePanel onClose={guide.close} />
        </Suspense>
      )}
    </div>
  );
}
