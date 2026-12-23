import Card from '../common/Card';

export default function StatsCards({ stats }) {
  if (!stats) return null;

  const topLang = stats.topLanguages?.[0]?.name || 'JavaScript';

  const cards = [
    {
      key: 'repos',
      label: 'Public Repositories',
      value: stats.publicRepos ?? 64,
    },
    {
      key: 'topLang',
      label: 'Most Used Language',
      displayValue: topLang,
    },
    {
      key: 'stars',
      label: 'Stars',
      value: stats.totalStars ?? 5,
    },
  ];

  return (
    <Card>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.key}>
            <dt className="text-sm text-muted">{card.label}</dt>
            <dd className="mt-1 text-xl font-semibold text-primary">
              {card.displayValue ?? card.value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
