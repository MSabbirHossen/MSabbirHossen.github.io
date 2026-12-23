import { FaCheckCircle } from 'react-icons/fa';
import Card from '../common/Card';
import Typography from '../common/Typography';
import { categoryMeta } from './categoryIcons';
import { useTranslation } from '../../i18n';

export default function SkillCategoryCard({
  category,
  isFullWidth = false,
  selectedSkill,
  onSelectSkill,
}) {
  const { t } = useTranslation();
  const meta = categoryMeta[category.category] || {
    icon: null,
    subIcon: null,
    subtitle: category.description || t('skills.coreCompetency', {}, 'Core Competency'),
  };

  const Icon = meta.icon;
  const SubIcon = meta.subIcon;

  return (
    <div className={`h-full ${isFullWidth ? 'md:col-span-2' : ''}`}>
      <Card className="flex h-full flex-col justify-between overflow-hidden border-default p-6 sm:p-7">
        <div>
          {/* Header of Category */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3.5 min-w-0">
              {Icon && (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-primary/20 bg-accent-primary/10 text-accent-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              )}

              <div className="min-w-0">
                <Typography
                  variant="h3"
                  className="text-lg font-bold text-primary sm:text-xl truncate"
                >
                  {category.category}
                </Typography>
                {meta.subtitle && (
                  <Typography
                    variant="subtitle"
                    className="flex items-center gap-1.5 text-xs text-muted truncate mt-0.5"
                  >
                    {SubIcon && <SubIcon className="h-3 w-3 shrink-0 text-accent-secondary" />}
                    <span>{meta.subtitle}</span>
                  </Typography>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Skill Chips */}
          {category.items && category.items.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {category.items.map((item) => {
                const SkillIcon = item.icon;
                const isSelected = selectedSkill?.name === item.name;
                const hasSelectedOther = selectedSkill && !isSelected;
                const projectCount = item.projectSlugs?.length ?? 0;
                const brandColor = item.color || '#6366F1';

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onSelectSkill(item)}
                    aria-pressed={isSelected}
                    title={`${item.name} — ${
                      projectCount > 0
                        ? `used in ${projectCount} project${projectCount > 1 ? 's' : ''}`
                        : 'click to view details'
                    }`}
                    className={`group/chip relative inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                      isSelected
                        ? 'border-accent-primary bg-accent-primary/20 text-accent-primary ring-2 ring-accent-primary/40 font-bold shadow-sm'
                        : hasSelectedOther
                          ? 'border-default/60 bg-surface/50 text-muted hover:border-accent-primary/40 hover:text-primary'
                          : 'border-default bg-surface/80 text-secondary hover:border-accent-primary/40 hover:text-primary hover:bg-surface'
                    }`}
                  >
                    {SkillIcon ? (
                      <SkillIcon
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: isSelected ? 'inherit' : brandColor }}
                        aria-hidden="true"
                      />
                    ) : (
                      <FaCheckCircle className="h-3 w-3 text-accent-secondary" />
                    )}

                    <span>{item.name}</span>

                    {/* Small count pill for demonstrated skills */}
                    {projectCount > 0 && (
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-accent-primary' : 'text-muted'
                        }`}
                      >
                        {projectCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
