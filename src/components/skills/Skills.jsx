import { useId, useState } from 'react';
import { Link } from 'react-router-dom';

import OptionButton from '../page/OptionButton';
import PageSection from '../page/PageSection';
import { portfolioData } from '../../data';
import { getProjectCopy } from '../../data/projectCopy';
import { useTranslation } from '../../i18n';

function SkillGroup({ group, selected, onSelect }) {
  const { t, language } = useTranslation();
  const panelId = useId();
  const active = group.items.find(({ name }) => name === selected);
  const projects = portfolioData.projects.filter(({ id }) => active?.projectSlugs?.includes(id));

  return (
    <li className="border-t border-line py-6">
      <h3 className="text-row leading-snug font-bold text-primary">
        {t(`pages.skillGroups.${group.shortCategory.toLowerCase()}`)}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {group.items.map(({ name }) => (
          <OptionButton
            key={name}
            lang="en"
            selected={name === selected}
            aria-controls={panelId}
            onClick={() => onSelect(name === selected ? null : name)}
          >
            {name}
          </OptionButton>
        ))}
      </div>
      <div id={panelId} aria-live="polite">
        {active && (
          <div className="mt-4 rounded-sm bg-mist px-6 py-5 text-lg text-primary">
            {projects.length > 0 ? (
              <>
                <p>{t('pages.usedIn', { name: active.name })}</p>
                <div className="mt-1 flex flex-wrap gap-x-6">
                  {projects.map((project) => (
                    <Link
                      key={project.id}
                      to={`/projects/${project.id}`}
                      className="text-link font-bold"
                    >
                      {getProjectCopy(project, language).title}
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <p>{t('skills.activeLearningDesc', { name: active.name })}</p>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

/** Skills by area. Picking one lists the projects that use it. */
export default function Skills() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);

  return (
    <PageSection id="skills" title={t('skills.title')}>
      <p className="text-xl text-muted">{t('pages.pickSkill')}</p>
      <ul className="border-b border-line">
        {portfolioData.skills.map((group) => (
          <SkillGroup
            key={group.category}
            group={group}
            selected={selected}
            onSelect={setSelected}
          />
        ))}
      </ul>
    </PageSection>
  );
}
