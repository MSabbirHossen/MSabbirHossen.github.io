import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';

import Button from '../common/Button';
import { portfolioData } from '../../data';
import { GUIDE_TOPICS } from '../../data/guideTopics';
import { getProjectCopy } from '../../data/projectCopy';
import { useTranslation } from '../../i18n';
import { whatsappLink } from '../../lib/links';

const { projects, personalInfo } = portfolioData;
const mainProjects = projects
  .filter(({ featured }) => featured)
  .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999))
  .slice(0, 3);

const linkClass = 'text-link cursor-pointer text-xl text-primary';

function AnswerLink({ to, href, labelKey, onClose }) {
  const { t } = useTranslation();

  return to ? (
    <Link to={to} onClick={onClose} className={linkClass}>
      {t(labelKey)}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {t(labelKey)}
    </a>
  );
}

function CopyEmail() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} aria-live="polite" className={linkClass}>
      {copied ? t('common.copied') : t('ai.copyEmail')}
    </button>
  );
}

function ProjectAnswer({ projectId, onClose }) {
  const { t, language } = useTranslation();
  const project = projects.find(({ id }) => id === projectId);
  const copy = getProjectCopy(project, language);

  return (
    <>
      <p>{copy.summary}</p>
      <ul className="list-disc space-y-2 ps-5 text-xl">
        {copy.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        {project.liveUrl && (
          <Button href={project.liveUrl} className="min-h-14 px-6 text-xl!">
            {t('site.openApp')}
          </Button>
        )}
        <AnswerLink
          to={`/projects/${project.id}`}
          labelKey="site.readCaseStudy"
          onClose={onClose}
        />
      </div>
    </>
  );
}

function ProjectRows({ onPickProject }) {
  const { language } = useTranslation();

  return (
    <ul className="border-b border-line">
      {mainProjects.map((project) => {
        const { title, summary } = getProjectCopy(project, language);
        return (
          <li key={project.id} className="border-t border-line py-4">
            <button
              type="button"
              onClick={() => onPickProject(project.id, title)}
              className="text-link cursor-pointer text-row font-bold"
            >
              <bdi>{title}</bdi>
            </button>
            <p className="text-lg text-muted">{summary}</p>
          </li>
        );
      })}
    </ul>
  );
}

/** One prepared answer: a few sentences, then the place to go next. */
export default function GuideAnswer({ answer, onClose, onPickProject }) {
  const { t } = useTranslation();
  const { topic, projectId, question } = answer;

  if (topic === 'project') return <ProjectAnswer projectId={projectId} onClose={onClose} />;

  const isUnknown = topic === 'unknown';
  const { links = [], message = isUnknown, copyEmail } = GUIDE_TOPICS[topic] ?? {};

  return (
    <>
      <p>{t(`askGuide.topics.${topic}.a`)}</p>
      {topic === 'projects' && <ProjectRows onPickProject={onPickProject} />}
      {(message || links.length > 0) && (
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {message && (
            <Button
              href={whatsappLink(
                isUnknown ? t('askGuide.unknownMessage', { question }) : t('pages.contactMessage')
              )}
              variant="cta"
              className="min-h-14 gap-3 px-6 text-xl!"
            >
              <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
              {t(isUnknown ? 'askGuide.sendQuestion' : 'site.messageOnWhatsApp')}
            </Button>
          )}
          {copyEmail && <CopyEmail />}
          {links.map((link) => (
            <AnswerLink key={link.labelKey} {...link} onClose={onClose} />
          ))}
        </div>
      )}
    </>
  );
}
