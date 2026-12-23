import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowDown, FaDownload, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

import Typography from '../common/Typography';
import Button from '../common/Button';
import TagList from '../common/TagList';
import HeroActions from './HeroActions';
import { heroContainerVariants, heroItemVariants } from './heroVariants';
import { useTranslation } from '../../i18n';

const HeroContent = ({ personalInfo, onContact, onProjects }) => {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const { name, title, secondaryTitle, mission, github, linkedin, resumeUrl, shortLocation } =
    personalInfo;

  const resumeHref = `${import.meta.env.BASE_URL}${resumeUrl.replace(/^\//, '')}`;

  return (
    <motion.div
      className="space-y-6 text-center lg:text-left rtl:lg:text-right"
      variants={heroContainerVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
    >
      {/* Top Badges: Availability Status & Location */}
      <motion.div
        variants={heroItemVariants}
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm lg:justify-start"
      >
        <span className="inline-flex items-center gap-2 font-medium text-accent-success">
          <span className="h-2 w-2 rounded-full bg-accent-success" aria-hidden="true" />
          {t('hero.availability', {}, 'Available for new opportunities')}
        </span>

        <span className="inline-flex items-center gap-1.5 text-secondary">
          <FaMapMarkerAlt className="h-3 w-3 text-accent-secondary" aria-hidden="true" />
          <span>{t('hero.location', {}, shortLocation)}</span>
        </span>
      </motion.div>

      {/* Name and Professional Title */}
      <motion.div variants={heroItemVariants} className="space-y-2">
        <Typography variant="h1" className="max-w-3xl text-balance">
          {name}
        </Typography>

        <div className="space-y-1">
          <Typography
            variant="h2"
            className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
          >
            {t('hero.title', {}, title)}
          </Typography>
          <Typography variant="subtitle" className="text-base font-medium text-muted sm:text-lg">
            {t('hero.secondaryTitle', {}, secondaryTitle)}
          </Typography>
        </div>
      </motion.div>

      {/* Concise Recruiter-Focused Introduction */}
      <motion.div variants={heroItemVariants}>
        <Typography
          variant="body"
          className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg"
        >
          {t('hero.mission', {}, mission)}
        </Typography>
      </motion.div>

      {/* Core stack */}
      <motion.div variants={heroItemVariants}>
        <TagList
          items={['React 19', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas', 'Tailwind CSS']}
          aria-label={t('hero.stackLabel', {}, 'Stack:')}
          className="justify-center lg:justify-start"
        />
      </motion.div>

      {/* Recruiter CTA Hierarchy: View Projects (Primary) -> Download CV (Secondary) -> Contact Me (Tertiary) */}
      <motion.div
        variants={heroItemVariants}
        className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start"
      >
        {/* Primary CTA */}
        <Button variant="primary" size="md" onClick={onProjects} icon={FaArrowDown}>
          {t('hero.viewProjects', {}, 'View Projects')}
        </Button>

        {/* Secondary CTA */}
        <Button
          variant="outline"
          size="md"
          href={resumeHref}
          download="Md_Sabbir_Hossen_Resume.pdf"
          icon={FaDownload}
          className="border-default hover:border-accent-primary/50"
        >
          {t('hero.downloadCv', {}, 'Download CV')}
        </Button>

        {/* Tertiary CTA */}
        <Button
          variant="outline"
          size="md"
          onClick={onContact}
          icon={FaEnvelope}
          className="border-default hover:border-accent-secondary/50 text-secondary hover:text-accent-secondary"
        >
          {t('hero.contactMe', {}, 'Contact Me')}
        </Button>

        {/* Social Quick Links */}
        <HeroActions github={github} linkedin={linkedin} />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
