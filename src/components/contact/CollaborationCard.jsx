import { portfolioData } from '../../data';
import TagList from '../common/TagList';
import Typography from '../common/Typography';
import { FaHandshake } from 'react-icons/fa';
import { useTranslation } from '../../i18n';

const CollaborationCard = () => {
  const { t } = useTranslation();
  const { preferredCollaboration } = portfolioData;

  return (
    <div className="rounded-xl border border-default bg-surface/60 p-3.5">
      <Typography
        variant="subtitle"
        className="flex items-center gap-2 text-sm font-semibold text-primary mb-2"
      >
        <FaHandshake className="h-4 w-4 text-accent-secondary" />
        {t('contact.preferredCollabTitle')}
      </Typography>
      <TagList items={preferredCollaboration} />
    </div>
  );
};

export default CollaborationCard;
